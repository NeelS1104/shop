

import { NextResponse } from 'next/server';

const mockProducts = [
  {
    id: 1,
    name: 'Nike Tech Fleece',
    price: 120,
    image_url: '/nike.jpg',
    rating: 4.8,
    num_reviews: 1123,
    brand: 'Nike',
    category: 'Sweatpants',
  },
  // Add more mock products if needed
];

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '10');
  const skip = (page - 1) * limit;

  const paginated = mockProducts.slice(skip, skip + limit);

  return NextResponse.json({
    page,
    limit,
    total: mockProducts.length,
    results: paginated,
  });
}
