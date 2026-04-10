'use server';

import { 
  searchProducts, 
  getProductDetails, 
  ScrapedProduct 
} from '@/lib/api/scraper';
import { generateAIVerdict } from '@/lib/api/llm';
import { predictPrice } from '@/lib/api/prediction';
import { createClient } from '@/lib/supabase/server';

/**
 * Intelligent Selection: Pick the result that best matches the query string 
 * among the top results to avoid comparing a Phone with a Case.
 */
const findBestMatch = (list: ScrapedProduct[], q: string): ScrapedProduct | null => {
  if (!list || list.length === 0) return null;
  const qTerms = q.toLowerCase().split(' ');
  return list.sort((a, b) => {
    const score = (title: string) => {
      const t = title.toLowerCase();
      return qTerms.reduce((acc, term) => acc + (t.includes(term) ? 1 : 0), 0);
    };
    return score(b.title) - score(a.title);
  })[0] || list[0];
};

/**
 * Executes a live search across platforms and returns results + AI analysis.
 */
export async function performProductSearch(query: string, horizon: number = 30) {
  try {
    const { amazon, flipkart } = await searchProducts(query);
    
    const bestA = findBestMatch(amazon, query);
    const bestF = findBestMatch(flipkart, query);

    if (!bestA && !bestF) {
      return { success: false, error: 'No products found matching your query.' };
    }

    // Parallel fetch for deep details and predictions
    const [detailsA, detailsF] = await Promise.all([
      bestA ? getProductDetails(bestA.id, 'Amazon') : Promise.resolve({ history: [] }),
      bestF ? getProductDetails(bestF.id, 'Flipkart') : Promise.resolve({ history: [] }),
    ]);

    // Generate AI Insights & Predictions
    const basePrice = Math.min(bestA?.price || Infinity, bestF?.price || Infinity);
    const baseMrp = Math.max(bestA?.originalPrice || 0, bestF?.originalPrice || 0);

    const [aiAnalysis, forecast] = await Promise.all([
      generateAIVerdict(bestA, bestF),
      predictPrice([...(detailsA?.history || []), ...(detailsF?.history || [])], basePrice, baseMrp, horizon)
    ]);

    // Merge history for charting
    const combinedHistory = [
      ...(detailsA?.history || []),
      ...(detailsF?.history || [])
    ].sort((a, b) => new Date(a.recorded_at).getTime() - new Date(b.recorded_at).getTime());

    return {
      success: true,
      query,
      results: { 
        amazon: bestA ? { ...bestA, ...detailsA } : null, 
        flipkart: bestF ? { ...bestF, ...detailsF } : null 
      },
      analysis: { 
        ...aiAnalysis, 
        forecast,
        priceHistory: combinedHistory
      }
    };
  } catch (err) {
    console.error('Search Action Error:', err);
    return { success: false, error: 'Internal system error during product analysis.' };
  }
}

/**
 * Persists a product to the user's tracking list in Supabase.
 */
export async function trackProduct(data: {
  search_query: string;
  product_name: string;
  image_url: string;
  amazon_product_id?: string;
  amazon_price?: number;
  flipkart_product_id?: string;
  flipkart_price?: number;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) throw new Error('Authentication required');

  // Duplicate check: Don't track the same product twice for the same user
  const { data: existing } = await supabase
    .from('tracked_products')
    .select('id')
    .eq('user_id', user.id)
    .eq('product_name', data.product_name)
    .single();

  if (existing) {
    return { success: true, alreadyTracked: true };
  }

  // 1. Insert into tracked_products
  const { data: product, error: productError } = await supabase
    .from('tracked_products')
    .insert({
      user_id: user.id,
      product_name: data.product_name,
      image_url: data.image_url,
      search_query: data.search_query,
      product_id_a: data.amazon_product_id, // Store ASIN
      product_id_b: data.flipkart_product_id, // Store PID
    })
    .select()
    .single();

  if (productError) throw productError;

  // 2. Log initial prices in price_logs
  const logs = [];
  if (data.amazon_price) {
    logs.push({
      tracked_product_id: product.id,
      website_name: 'Amazon',
      price: data.amazon_price
    });
  }
  if (data.flipkart_price) {
    logs.push({
      tracked_product_id: product.id,
      website_name: 'Flipkart',
      price: data.flipkart_price
    });
  }

  if (logs.length > 0) {
    const { error: logError } = await supabase
      .from('price_logs')
      .insert(logs);
    if (logError) console.error('Initial Log Error:', logError);
  }

  return { success: true, productId: product.id };
}

/**
 * Fetches all products tracked by the current user along with their price logs.
 */
export async function getTrackedProducts() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return [];

  const { data, error } = await supabase
    .from('tracked_products')
    .select(`
      *,
      price_logs (
        website_name,
        price,
        recorded_at
      )
    `)
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Fetch Tracked Products Error:', error);
    return [];
  }

  return data;
}

/**
 * Re-scrapes tracked products precisely once per product to detect price drops.
 * Features a 6-hour refresh guard to prevent API exhaustion.
 */
export async function refreshTrackedPrices() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { success: false };

  // Fetch products that haven't been synced in the last 6 hours
  const sixHoursAgo = new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString();
  
  const { data: products } = await supabase
    .from('tracked_products')
    .select('*')
    .eq('user_id', user.id)
    .or(`updated_at.is.null,updated_at.lt.${sixHoursAgo}`);

  if (!products || products.length === 0) return { success: true, refreshed: 0 };

  for (const p of products) {
    try {
      // 1. Single Scrape for both platforms
      const results = await searchProducts(p.search_query);
      
      const logs = [];
      
      // Check Amazon Match
      if (p.product_id_a) {
        const match = results.amazon.find(m => m.id === p.product_id_a);
        if (match) logs.push({ tracked_product_id: p.id, website_name: 'Amazon', price: match.price });
      }
      
      // Check Flipkart Match
      if (p.product_id_b) {
        const match = results.flipkart.find(m => m.id === p.product_id_b);
        if (match) logs.push({ tracked_product_id: p.id, website_name: 'Flipkart', price: match.price });
      }

      // 2. Batch insert logs
      if (logs.length > 0) {
        await supabase.from('price_logs').insert(logs);
      }
      
      // 3. Update Sync Timestamp
      await supabase.from('tracked_products')
        .update({ updated_at: new Date().toISOString() })
        .eq('id', p.id);

    } catch (err) {
      console.error(`Refresh failed for ${p.product_name}:`, err);
    }
  }

  return { success: true, refreshed: products.length };
}

/**
 * Removes a product from the user's tracking list.
 */
export async function untrackProduct(id: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { success: false };

  // Note: Cascade delete should handle price_logs if configured, 
  // but we can manually clean them up if needed.
  const { error } = await supabase
    .from('tracked_products')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id);

  if (error) {
    console.error('Untrack Error:', error);
    return { success: false };
  }

  return { success: true };
}
