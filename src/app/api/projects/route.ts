import { NextRequest, NextResponse } from 'next/server';
import { getProjects, addProject, Project } from '@/lib/projects';
import { isAuthenticated } from '@/lib/auth';

// GET - Lấy danh sách projects (public)
export async function GET() {
  try {
    const projects = getProjects();
    return NextResponse.json({ projects });
  } catch (error) {
    console.error('Error fetching projects:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST - Tạo project mới (yêu cầu authentication)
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
    const { 
      title, 
      category, 
      description, 
      technologies, 
      duration, 
      team, 
      website, 
      image, 
      results 
    } = body;

    // Validation
    if (!title || !category || !description || !technologies || !duration || !team || !results) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate structure
    if (!title.vi || !title.en || !category.vi || !category.en || 
        !description.vi || !description.en || !duration.vi || !duration.en ||
        !team.vi || !team.en || !results.vi || !results.en) {
      return NextResponse.json(
        { error: 'All fields must have both vi and en translations' },
        { status: 400 }
      );
    }

    if (!Array.isArray(technologies) || !Array.isArray(results.vi) || !Array.isArray(results.en)) {
      return NextResponse.json(
        { error: 'Technologies and results must be arrays' },
        { status: 400 }
      );
    }

    const project = addProject({
      title,
      category,
      description,
      technologies,
      duration,
      team,
      website: website || '',
      image: image || '',
      results,
    });

    return NextResponse.json(
      { success: true, project },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating project:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

