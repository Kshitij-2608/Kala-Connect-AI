import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { fromLocation, toLocation, weight, dimensions } = await request.json();

    if (!fromLocation || !toLocation || !weight) {
      return NextResponse.json(
        { error: 'From location, to location, and weight are required' },
        { status: 400 }
      );
    }

    // Mock shipping cost calculation
    // In a real implementation, this would integrate with shipping APIs like Shiprocket
    const baseCost = 50; // Base cost in INR
    const weightCost = Math.ceil(weight) * 20; // ₹20 per kg
    const distanceCost = calculateDistanceCost(fromLocation, toLocation);
    const dimensionsCost = dimensions ? calculateDimensionsCost(dimensions) : 0;

    const totalCost = baseCost + weightCost + distanceCost + dimensionsCost;
    const estimatedDays = Math.ceil(Math.random() * 5) + 2; // 2-7 days

    const shippingOptions = [
      {
        provider: 'Standard Delivery',
        cost: totalCost,
        estimatedDays: estimatedDays,
        tracking: true
      },
      {
        provider: 'Express Delivery',
        cost: totalCost * 1.5,
        estimatedDays: Math.max(1, estimatedDays - 2),
        tracking: true
      },
      {
        provider: 'Economy',
        cost: totalCost * 0.8,
        estimatedDays: estimatedDays + 3,
        tracking: false
      }
    ];

    return NextResponse.json({
      message: 'Shipping cost calculated successfully',
      data: {
        shippingOptions,
        baseCost,
        weightCost,
        distanceCost,
        dimensionsCost,
        totalCost: Math.min(...shippingOptions.map(option => option.cost))
      }
    });

  } catch (error) {
    console.error('Shipping calculation error:', error);
    return NextResponse.json(
      { error: 'Failed to calculate shipping cost' },
      { status: 500 }
    );
  }
}

function calculateDistanceCost(fromLocation: string, toLocation: string): number {
  // Simplified distance calculation based on Indian cities
  const cityDistanceMap: Record<string, number> = {
    'mumbai': 0,
    'delhi': 1400,
    'bangalore': 900,
    'kolkata': 2000,
    'chennai': 1300,
    'hyderabad': 700,
    'pune': 150,
    'ahmedabad': 500,
    'jaipur': 1100,
    'lucknow': 1200
  };

  const fromCity = fromLocation.toLowerCase().split(',')[0];
  const toCity = toLocation.toLowerCase().split(',')[0];

  const fromDistance = cityDistanceMap[fromCity] || 1000;
  const toDistance = cityDistanceMap[toCity] || 1000;

  const distance = Math.abs(fromDistance - toDistance);
  return Math.ceil(distance * 0.1); // ₹0.10 per km
}

function calculateDimensionsCost(dimensions: { length: number; width: number; height: number }): number {
  const volumetricWeight = (dimensions.length * dimensions.width * dimensions.height) / 5000;
  return Math.ceil(volumetricWeight * 15); // ₹15 per volumetric kg
}