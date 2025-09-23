import { NextRequest, NextResponse } from 'next/server';

// Mock AI response for demo purposes
function generateMockProductDescription(productName: string, category?: string, tags?: string[]) {
  return {
    title: `Beautiful ${productName}`,
    description: `Introducing our exquisite ${productName}, a stunning example of traditional craftsmanship. Each piece is carefully handcrafted by skilled artisans using time-honored techniques passed down through generations. The ${category || 'handmade craft'} features intricate details and premium materials that ensure both beauty and durability. Perfect for adding a touch of elegance to your home or as a thoughtful gift for someone special.`,
    shortDescription: `Handcrafted ${productName} made with traditional techniques and premium materials.`,
    keywords: tags || ['handmade', 'artisan', 'traditional', 'craft'],
    story: 'This piece represents the rich cultural heritage of traditional craftsmanship, where every detail tells a story of dedication and skill.'
  };
}

export async function POST(request: NextRequest) {
  try {
    const { imageBase64, tags, productName, category } = await request.json();

    if (!productName) {
      return NextResponse.json(
        { error: 'Product name is required' },
        { status: 400 }
      );
    }

    // For demo purposes, return mock data
    // In production, this would use the actual ZAI SDK
    const mockResponse = generateMockProductDescription(productName, category, tags);

    return NextResponse.json({
      message: 'Product description generated successfully',
      data: mockResponse
    });

  } catch (error) {
    console.error('Product description generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate product description' },
      { status: 500 }
    );
  }
}