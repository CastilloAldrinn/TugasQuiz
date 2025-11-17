import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET ALL MOVIES
export async function GET() {
  const movies = await prisma.movie.findMany();
  return NextResponse.json(movies);
}

// CREATE MOVIE
export async function POST(req: Request) {
  const body = await req.json();

  const movie = await prisma.movie.create({
    data: {
      title: body.title,
      description: body.description,
      year: Number(body.year),
    },
  });

  return NextResponse.json(movie, { status: 201 });
}
