import { NextRequest, NextResponse } from 'next/server';
import { getBanners, getActiveBanners, addBanner, Banner } from '@/lib/banners';
import { isAuthenticated } from '@/lib/auth';

// GET - Lấy danh sách banners (public - chỉ lấy active)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const includeInactive = searchParams.get('includeInactive') === 'true';

    let banners;
    if (includeInactive) {
      // Lấy tất cả banners (cho admin)
      banners = getBanners().sort((a, b) => a.order - b.order);
    } else {
      // Lấy chỉ active banners (cho public)
      banners = getActiveBanners();
    }

    return NextResponse.json({ banners });
  } catch (error) {
    console.error('Error fetching banners:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST - Tạo banner mới (yêu cầu authentication)
export async function POST(request: NextRequest) {
  try {
    const authenticated = await isAuthenticated();
    
    if (!authenticated) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { title, description, backgroundImage, order, active } = body;

    // Validation
    if (!title || !description || !backgroundImage) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate structure
    if (!title.vi || !title.en || !description.vi || !description.en) {
      return NextResponse.json(
        { error: 'All fields must have both vi and en translations' },
        { status: 400 }
      );
    }

    const banner = addBanner({
      title,
      description,
      backgroundImage,
      order: order || 0,
      active: active !== undefined ? active : true,
    });

    return NextResponse.json(
      { success: true, banner },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating banner:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

