import { NextRequest, NextResponse } from 'next/server';

// Mock AI response for demo purposes
function generateMockTrendAnalysis(craftType: string, category?: string, currentSeason?: string) {
  return {
    colorPalettes: [
      {
        name: "Earth Tones",
        colors: ["#8B4513", "#D2691E", "#F4A460", "#DEB887", "#BC8F8F"],
        description: "Warm, natural colors that reflect traditional craftsmanship"
      },
      {
        name: "Ocean Blues",
        colors: ["#4682B4", "#5F9EA0", "#87CEEB", "#B0E0E6", "#E0F6FF"],
        description: "Calming blues inspired by nature and water"
      },
      {
        name: "Forest Greens",
        colors: ["#228B22", "#32CD32", "#90EE90", "#98FB98", "#F0FFF0"],
        description: "Fresh, natural greens reflecting environmental consciousness"
      }
    ],
    designStyles: [
      {
        name: "Minimalist",
        description: "Clean, simple designs with focus on functionality",
        characteristics: ["Clean lines", "Neutral colors", "Functional"],
        popularity: "high"
      },
      {
        name: "Bohemian",
        description: "Eclectic, free-spirited designs with rich textures",
        characteristics: ["Rich textures", "Patterns", "Natural materials"],
        popularity: "medium"
      },
      {
        name: "Rustic",
        description: "Natural, unfinished look celebrating material authenticity",
        characteristics: ["Natural materials", "Hand-finished", "Organic shapes"],
        popularity: "high"
      }
    ],
    materials: [
      {
        material: "Organic Cotton",
        trendStatus: "popular",
        reason: "Growing demand for sustainable materials"
      },
      {
        material: "Recycled Materials",
        trendStatus: "emerging",
        reason: "Environmental consciousness driving innovation"
      },
      {
        material: "Natural Dyes",
        trendStatus: "popular",
        reason: "Consumer preference for chemical-free products"
      }
    ],
    marketInsights: {
      demand: "medium",
      targetAudience: "Eco-conscious consumers aged 25-45",
      priceRange: "Mid to premium range",
      keySellingPoints: ["Handmade quality", "Sustainability", "Unique design", "Cultural heritage"]
    }
  };
}

export async function POST(request: NextRequest) {
  try {
    const { craftType, category, currentSeason } = await request.json();

    if (!craftType) {
      return NextResponse.json(
        { error: 'Craft type is required' },
        { status: 400 }
      );
    }

    // For demo purposes, return mock data
    // In production, this would use the actual ZAI SDK
    const mockAnalysis = generateMockTrendAnalysis(craftType, category, currentSeason);

    return NextResponse.json({
      message: 'Trend analysis completed successfully',
      data: mockAnalysis
    });

  } catch (error) {
    console.error('Trend analysis error:', error);
    return NextResponse.json(
      { error: 'Failed to analyze trends' },
      { status: 500 }
    );
  }
}