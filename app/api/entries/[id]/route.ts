import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

function getIdFromUrl(url: string) {
  try {
    const parts = url.split('/');
    const id = parts[parts.length - 1];
    return id;
  } catch {
    return null;
  }
}

export async function GET(request: Request) {
  try {
    const id = getIdFromUrl(request.url);
    if (!id) {
      return new NextResponse('Entry ID is missing', { status: 400 });
    }

    const entry = await prisma.entry.findUnique({
      where: { id },
    });

    if (!entry) {
      return new NextResponse('Entry not found', { status: 404 });
    }

    return NextResponse.json(entry);
  } catch {
    return new NextResponse('Error fetching entry', { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const id = getIdFromUrl(request.url);
    if (!id) {
      return new NextResponse('Entry ID is missing from URL', { status: 400 });
    }

    const body = await request.json();
    const { title, description } = body;

    if (!title) {
      return new NextResponse('Title is required', { status: 400 });
    }

    const updatedEntry = await prisma.entry.update({
      where: { id },
      data: { title, description },
    });

    return NextResponse.json(updatedEntry);
  } catch (error) {
    console.error("UPDATE FAILED:", error);
    return new NextResponse('Error updating entry', { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const id = getIdFromUrl(request.url);
    if (!id) {
      return new NextResponse('Entry ID is missing from URL', { status: 400 });
    }

    await prisma.entry.delete({
      where: { id },
    });

    return new NextResponse(null, { status: 204 });
  } catch {
    return new NextResponse('Error deleting entry', { status: 500 });
  }
}
