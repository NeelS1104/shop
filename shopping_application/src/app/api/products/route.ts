// src/app/api/products/route.ts

import clientPromise from '@/lib/config/db';
import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '10');
  const skip = (page - 1) * limit;

  const client = await clientPromise;
  const db = client.db('shoppingApp'); // 👈 explicitly use your DB name
  const products = await db
    .collection('products') // 👈 use the collection inside it
    .find({})
    .skip(skip)
    .limit(limit)
    .toArray();

  return NextResponse.json({
    page,
    limit,
    total: products.length,
    results: products,
  });
}
