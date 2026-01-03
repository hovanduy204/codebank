import { NextRequest, NextResponse } from 'next/server';
import { getStats, saveStats, Stats } from '@/lib/stats';
import { isAuthenticated } from '@/lib/auth';

// GET - Lấy stats (không cần authentication - public)
export async function GET() {
  try {
    const stats = getStats();
    return NextResponse.json({ stats });
  } catch (error) {
    console.error('Error fetching stats:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// PUT - Cập nhật stats (yêu cầu authentication)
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
    const { stats } = body;

    // Validation
    if (!stats || typeof stats !== 'object') {
      return NextResponse.json(
        { error: 'Stats data is required' },
        { status: 400 }
      );
    }

    // Validate structure
    const requiredKeys: (keyof Stats)[] = ['experience', 'experts', 'projects', 'satisfaction'];
    for (const key of requiredKeys) {
      if (!stats[key] || !stats[key].number || !stats[key].label) {
        return NextResponse.json(
          { error: `Invalid stats structure: missing or invalid ${key}` },
          { status: 400 }
        );
      }
      if (!stats[key].label.vi || !stats[key].label.en) {
        return NextResponse.json(
          { error: `Invalid stats structure: missing labels for ${key}` },
          { status: 400 }
        );
      }
    }

    const success = saveStats(stats);
    
    if (success) {
      return NextResponse.json(
        { success: true, stats },
        { status: 200 }
      );
    } else {
      return NextResponse.json(
        { error: 'Failed to save stats' },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Error updating stats:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

