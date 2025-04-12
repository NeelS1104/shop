// src/app/api/products/route.ts

import clientPromise from '@/lib/config/db';
import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const skip = (page - 1) * limit;

    const client = await clientPromise;
    const db = client.db('shoppingApp');
    const collection = db.collection('products');

    // Total count for pagination UI
    const totalCount = await collection.countDocuments();

    // Fetch paginated products
    const products = await collection.find({})
      .skip(skip)
      .limit(limit)
      .toArray();

    // Normalize keys for frontend
    const normalized = products.map((p) => ({
      name: p["Name"],
      price: p["Price"],
      category: p["Category"],
      brandUrl: p["Brand URL"],
      productUrl: p["Product URL"],
      imageUrl: p["Image URL"],
      sizes: p["Sizes"],
      score: p["Score"],
      reviews: p["Reviews"],
      colors: p["Colors"]
    }));

    return NextResponse.json({
      page,
      limit,
      total: totalCount,
      results: normalized,
    });

  } catch (error) {
    console.error('[PRODUCTS API ERROR]', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
