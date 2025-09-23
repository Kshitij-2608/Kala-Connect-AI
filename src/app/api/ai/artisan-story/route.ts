import { NextRequest, NextResponse } from 'next/server';

// Mock AI response for demo purposes
function generateMockArtisanStory(artisanInput: string, craftType?: string, location?: string, experience?: string) {
  return {
    bio: `Passionate ${craftType || 'artisan'} from ${location || 'India'} with ${experience || 'several years'} of experience dedicated to preserving traditional craftsmanship.`,
    story: `My journey in ${craftType || 'traditional crafting'} began when I was a child, watching my elders create beautiful objects with their hands. Over the years, I've honed my skills and developed my own unique style while respecting the traditional techniques that make this craft so special. Each piece I create tells a story - not just of the craft itself, but of the rich cultural heritage it represents. I believe that in our fast-paced world, there's something truly special about handmade objects that carry the energy and intention of their creator.`,
    craftDescription: `${craftType || 'This traditional craft'} involves intricate techniques that have been passed down through generations. The process requires patience, precision, and a deep understanding of the materials.`,
    inspiration: 'I am inspired by the rich cultural heritage of our region and the desire to keep these traditional crafts alive for future generations.',
    heritage: 'This craft represents centuries of cultural knowledge and artistic expression, connecting us to our ancestors and preserving our identity.'
  };
}

export async function POST(request: NextRequest) {
  try {
    const { artisanInput, craftType, location, experience } = await request.json();

    if (!artisanInput) {
      return NextResponse.json(
        { error: 'Artisan input is required' },
        { status: 400 }
      );
    }

    // For demo purposes, return mock data
    // In production, this would use the actual ZAI SDK
    const mockResponse = generateMockArtisanStory(artisanInput, craftType, location, experience);

    return NextResponse.json({
      message: 'Artisan story generated successfully',
      data: mockResponse
    });

  } catch (error) {
    console.error('Artisan story generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate artisan story' },
      { status: 500 }
    );
  }
}