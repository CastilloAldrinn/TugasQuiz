import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET MOVIE BY ID
export async function GET(_: any, { params }: any) {
  const movie = await prisma.movie.findUnique({
    where: { id: Number(params.id) },
  });

  if (!movie) {
    return NextResponse.json({ error: "Movie not found" }, { status: 404 });
  }

  return NextResponse.json(movie);
}

// UPDATE MOVIE BY ID
export async function PUT(req: Request, { params }: any) {
  const body = await req.json();

  const updated = await prisma.movie.update({
    where: { id: Number(params.id) },
    data: {
      title: body.title,
      description: body.description,
      year: Number(body.year),
    },
  });

  return NextResponse.json(updated);
}

// DELETE MOVIE
export async function DELETE(_: any, { params }: any) {
  await prisma.movie.delete({
    where: { id: Number(params.id) },
  });

  return NextResponse.json({ message: "Movie deleted" });
}
