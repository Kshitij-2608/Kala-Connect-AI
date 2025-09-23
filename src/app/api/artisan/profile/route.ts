import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      );
    }

    const artisan = await db.artisan.findFirst({
      where: { userId },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            phone: true,
            name: true,
            role: true
          }
        },
        products: {
          orderBy: { createdAt: 'desc' },
          take: 10
        }
      }
    });

    if (!artisan) {
      return NextResponse.json(
        { error: 'Artisan profile not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ artisan });

  } catch (error) {
    console.error('Get artisan profile error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { userId, bio, story, location, businessName, craftType, experience, website, instagram, facebook } = await request.json();

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      );
    }

    const artisan = await db.artisan.updateMany({
      where: { userId },
      data: {
        bio,
        story,
        location,
        businessName,
        craftType,
        experience,
        website,
        instagram,
        facebook
      }
    });

    if (artisan.count === 0) {
      return NextResponse.json(
        { error: 'Artisan profile not found' },
        { status: 404 }
      );
    }

    const updatedArtisan = await db.artisan.findFirst({
      where: { userId },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            phone: true,
            name: true,
            role: true
          }
        }
      }
    });

    return NextResponse.json({
      message: 'Profile updated successfully',
      artisan: updatedArtisan
    });

  } catch (error) {
    console.error('Update artisan profile error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}