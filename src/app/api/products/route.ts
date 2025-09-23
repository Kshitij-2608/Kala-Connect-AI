import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const artisanId = searchParams.get('artisanId');

    if (!artisanId) {
      return NextResponse.json(
        { error: 'Artisan ID is required' },
        { status: 400 }
      );
    }

    const products = await db.product.findMany({
      where: { artisanId },
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json({ products });

  } catch (error) {
    console.error('Get products error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { artisanId, name, description, price, category, tags, mainImage } = await request.json();

    if (!artisanId || !name || !price) {
      return NextResponse.json(
        { error: 'Artisan ID, name, and price are required' },
        { status: 400 }
      );
    }

    // Create new product
    const product = await db.product.create({
      data: {
        artisanId,
        name,
        description,
        price: parseFloat(price),
        currency: 'INR',
        category,
        tags: tags ? JSON.stringify(tags) : null,
        mainImage,
        inStock: true
      }
    });

    return NextResponse.json({
      message: 'Product created successfully',
      product
    });

  } catch (error) {
    console.error('Create product error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}