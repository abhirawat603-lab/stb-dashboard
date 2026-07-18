import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const projects = await prisma.project.findMany({
    include: {
      modules: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return NextResponse.json(projects);
}

export async function POST(req: Request) {
  const body = await req.json();

  const project = await prisma.project.create({
    data: {
      name: body.name,
      version: body.version,
      buildNumber: body.buildNumber,
      priority: body.priority,
      customer: body.customer,
      description: body.description,
      status: "Testing",
      startDate: new Date(body.startDate),
      expectedEndDate: new Date(body.expectedEndDate),
    },
  });

  return NextResponse.json(project);
}