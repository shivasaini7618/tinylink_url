import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@/lib/db';

// GET /api/links - List all links
export async function GET() {
  try {
    const links = await sql`
      SELECT id, code, target_url, total_clicks, last_clicked_at, created_at
      FROM links
      ORDER BY created_at DESC
    `;
    return NextResponse.json(links);
  } catch (error) {
    console.error('Error fetching links:', error);
    return NextResponse.json({ error: 'Failed to fetch links' }, { status: 500 });
  }
}

// POST /api/links - Create a new link
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { code, target_url } = body;

    // Validate inputs
    if (!target_url) {
      return NextResponse.json({ error: 'target_url is required' }, { status: 400 });
    }

    // Validate URL
    try {
      new URL(target_url);
    } catch {
      return NextResponse.json({ error: 'Invalid URL' }, { status: 400 });
    }

    // Validate or generate code
    let finalCode = code;
    if (!finalCode) {
      // Generate random 6-character code
      finalCode = Math.random().toString(36).substring(2, 8);
    }

    // Validate code format
    if (!/^[A-Za-z0-9]{6,8}$/.test(finalCode)) {
      return NextResponse.json(
        { error: 'Code must be 6-8 alphanumeric characters' },
        { status: 400 }
      );
    }

    // Check if code already exists
    const existing = await sql`
      SELECT id FROM links WHERE code = ${finalCode}
    `;

    if (existing.length > 0) {
      return NextResponse.json(
        { error: 'Code already exists' },
        { status: 409 }
      );
    }

    // Insert new link
    const result = await sql`
      INSERT INTO links (code, target_url)
      VALUES (${finalCode}, ${target_url})
      RETURNING id, code, target_url, total_clicks, last_clicked_at, created_at
    `;

    return NextResponse.json(result[0], { status: 201 });
  } catch (error) {
    console.error('Error creating link:', error);
    return NextResponse.json({ error: 'Failed to create link' }, { status: 500 });
  }
}
