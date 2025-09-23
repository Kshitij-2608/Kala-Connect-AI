import { NextRequest, NextResponse } from 'next/server';

// Mock AI response for demo purposes
function generateMockPhotoshoot(productName: string, category?: string, style?: string) {
  const mockImages = [
    {
      settingName: "Natural Setting",
      imageData: "mock-base64-image-data-1",
      prompt: `Place this ${productName} in a beautiful natural setting with soft, warm lighting. Create a lifestyle scene that shows the product being used or displayed in an elegant, natural environment.`
    },
    {
      settingName: "Modern Interior", 
      imageData: "mock-base64-image-data-2",
      prompt: `Showcase this ${productName} in a modern, stylish interior setting. Use contemporary furniture and decor that complements the product's aesthetic. Create a sophisticated lifestyle image.`
    },
    {
      settingName: "Traditional Setting",
      imageData: "mock-base64-image-data-3", 
      prompt: `Display this ${productName} in a traditional, cultural setting that reflects its heritage. Use authentic props and backgrounds that enhance the product's story and craftsmanship.`
    }
  ];

  return mockImages.slice(0, Math.min(style === 'all' ? 3 : 1, 3));
}

export async function POST(request: NextRequest) {
  try {
    const { productImageBase64, productName, category, style } = await request.json();

    if (!productName) {
      return NextResponse.json(
        { error: 'Product name is required' },
        { status: 400 }
      );
    }

    // For demo purposes, return mock data
    // In production, this would use the actual ZAI SDK
    const mockImages = generateMockPhotoshoot(productName, category, style);

    return NextResponse.json({
      message: 'Lifestyle images generated successfully',
      data: {
        images: mockImages,
        totalGenerated: mockImages.length
      }
    });

  } catch (error) {
    console.error('AI photoshoot generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate lifestyle images' },
      { status: 500 }
    );
  }
}