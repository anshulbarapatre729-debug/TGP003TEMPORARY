import { NextResponse } from 'next/server';
import { searchProducts } from '@/lib/api/scraper';

const TRENDING_QUERIES = ['iPhone 15', 'Samsung Galaxy S24', 'MacBook Air M3'];

export async function GET() {
  try {
    const results = await Promise.allSettled(
      TRENDING_QUERIES.map((q) => searchProducts(q))
    );

    const data = results.map((r, i) => ({
      query: TRENDING_QUERIES[i],
      amazon: r.status === 'fulfilled' ? r.value.amazon : [],
      flipkart: r.status === 'fulfilled' ? r.value.flipkart : [],
    }));

    return NextResponse.json(data);
  } catch {
    return NextResponse.json([]);
  }
}
