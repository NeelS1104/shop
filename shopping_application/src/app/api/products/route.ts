// src/app/api/products/route.ts

import clientPromise from '@/lib/config/db';
import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const skip = (page - 1) * limit;

    const category = searchParams.get('category');
    const brand = searchParams.get('brand');
    const gender = searchParams.get('gender');
    const size = searchParams.get('size');

    const client = await clientPromise;
    const db = client.db('shoppingApp');
    const collection = db.collection('products');

    // Define known brands by domain
    const knownBrands: Record<string, string[]> = {
      nike: ['nike.com'],
      adidas: ['adidas.com'],
      lululemon: ['lululemon.com'],
      amazon: ['amazon.com'],
      newbalance: ['newbalance.com']
      // Add more brands as needed
    };

    // Build query filter with case-insensitive matching
    const query: any = {};
    if (category) query['Category'] = { $regex: `^${category}$`, $options: 'i' };
    if (brand) {
      const brandKey = brand.toLowerCase();
      if (knownBrands[brandKey]) {
        const brandPatterns = knownBrands[brandKey].map(domain => ({
          'Brand URL': { $regex: domain, $options: 'i' }
        }));
        query['$or'] = brandPatterns;
      } else {
        // Force a no-match if brand is not recognized
        query['Brand URL'] = { $regex: '^__NO_MATCH__$' };
      }
    }
    if (gender) query['Gender'] = { $regex: `^${gender}$`, $options: 'i' };
    if (size) query['Sizes'] = { $in: [size] };

    const totalCount = await collection.countDocuments(query);

    const products = await collection.find(query)
      .skip(skip)
      .limit(limit)
      .toArray();

    const normalized = products.map((p) => ({
      id: p._id?.toString(),
      name: p['Name'],
      price: p['Price'],
      category: p['Category'],
      gender: p['Gender'],
      brandUrl: p['Brand URL'],
      productUrl: p['Product URL'],
      imageUrl: p['Image URL'],
      sizes: p['Sizes'],
      score: p['Score'],
      reviews: p['Reviews'],
      colors: p['Color']
    }));

    return NextResponse.json({
      page,
      limit,
      total: totalCount,
      filters: { category, brand, gender, size },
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
