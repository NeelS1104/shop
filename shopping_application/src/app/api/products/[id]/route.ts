// src/app/api/products/[id]/route.ts

import clientPromise from '@/lib/config/db';
import { NextResponse } from 'next/server';
import { ObjectId } from 'mongodb';

export async function GET(_: Request, context: { params: { id: string } }) {
  try {
    const { id } = context.params;

    // Check if the ID is a valid MongoDB ObjectId
    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid product ID' }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db('shoppingApp');
    const product = await db
      .collection('products')
      .findOne({ _id: new ObjectId(id) });

    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    // Normalize keys (optional)
    const normalized = {
      name: product["Name"],
      price: product["Price"],
      category: product["Category"],
      brandUrl: product["Brand URL"],
      productUrl: product["Product URL"],
      imageUrl: product["Image URL"],
      sizes: product["Sizes"],
      score: product["Score"],
      reviews: product["Reviews"],
      colors: product["Colors"]
    };

    return NextResponse.json(normalized);

  } catch (error) {
    console.error('[PRODUCT ID API ERROR]', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
