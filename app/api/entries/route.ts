import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const entries = await prisma.entry.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
    return NextResponse.json(entries);
  } catch (error) {
    return new NextResponse('Error fetching entries', { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, description } = body;

    if (!title) {
      return new NextResponse('Title is required', { status: 400 });
    }

    const newEntry = await prisma.entry.create({
      data: {
        title,
        description,
      },
    });
    return NextResponse.json(newEntry, { status: 201 });
  } catch (error) {
    return new NextResponse('Error creating entry', { status: 500 });
  }
}