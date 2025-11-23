import { prisma } from "@/app/lib/data_acces"
import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    
    await prisma.newsPost.create({
      data: {
        title: data.title,
        image_url: data.image_url || "",
        article: data.article,
        date: data.date,
        author: data.author || "Анонимный автор",
        category: data.category || "Общее",
        tags: data.tags || ""
      }
    })
    
    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    console.error("Error creating post:", error)
    return NextResponse.json({ error: "Failed to create post" }, { status: 500 })
  }
}