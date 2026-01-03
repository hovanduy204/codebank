import { NextRequest, NextResponse } from 'next/server';
import { updateBannerOrder } from '@/lib/banners';
import { isAuthenticated } from '@/lib/auth';

// PUT - Cập nhật thứ tự banners (yêu cầu authentication)
export async function PUT(request: NextRequest) {
  try {
    const authenticated = await isAuthenticated();
    
    if (!authenticated) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { orders } = body;

    // Validation
    if (!orders || !Array.isArray(orders)) {
      return NextResponse.json(
        { error: 'Invalid orders format' },
        { status: 400 }
      );
    }

    const success = updateBannerOrder(orders);

    if (!success) {
      return NextResponse.json(
        { error: 'Failed to update banner order' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error updating banner order:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

