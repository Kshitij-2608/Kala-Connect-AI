import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    // Create a test buyer user
    const buyerUser = await db.user.create({
      data: {
        email: 'buyer@example.com',
        name: 'Test Buyer',
        role: 'BUYER',
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true
      }
    });

    // Create a test artisan user
    const artisanUser = await db.user.create({
      data: {
        email: 'artisan@example.com',
        name: 'Test Artisan',
        role: 'ARTISAN',
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true
      }
    });

    // Create artisan profile for the artisan user
    await db.artisan.create({
      data: {
        userId: artisanUser.id,
        bio: 'Test artisan bio',
        location: 'Test Location',
        language: 'en'
      }
    });

    return NextResponse.json({
      message: 'Test data created successfully',
      buyer: buyerUser,
      artisan: artisanUser
    });

  } catch (error) {
    console.error('Test data creation error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}