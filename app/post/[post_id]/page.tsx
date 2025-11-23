import { prisma } from "@/app/lib/data_acces"
import Link from "next/link"
import Image from "next/image"

function CategoryBadge({ category }: { category: string }) {
  const colors: { [key: string]: string } = {
    "Общее": "bg-violet-700/30 text-violet-300 border-violet-600/50",
    "Технологии": "bg-violet-800/30 text-violet-200 border-violet-700/50",
    "Спорт": "bg-violet-600/30 text-violet-300 border-violet-500/50",
    "Политика": "bg-violet-900/30 text-violet-200 border-violet-800/50",
    "Культура": "bg-violet-700/30 text-violet-300 border-violet-600/50",
  }
  const style = colors[category] || colors["Общее"]
  return (
    <span className={`px-4 py-2 rounded-full text-sm font-semibold border ${style}`}>
      {category}
    </span>
  )
}

function Tags({ tags }: { tags: string }) {
  if (!tags || tags === "") return null
  const tagList = tags.split(",").map(t => t.trim()).filter(t => t !== "")
  return (
    <div className="flex flex-wrap gap-2 mt-4">
      {tagList.map((tag, idx) => (
        <span key={idx} className="px-3 py-1 bg-violet-900/50 text-violet-300 text-sm rounded border border-violet-800">
          #{tag}
        </span>
      ))}
    </div>
  )
}

export default async function ExactPost({ params }: { params: Promise<{ post_id: string }> }) {
    const { post_id } = await params
    const post = await prisma.newsPost.findUnique({
        where: {
            id: parseInt(post_id, 10),
        },
    })
    if (post == null) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-violet-200 mb-4">Пост не найден</h1>
                    <Link href="/" className="text-violet-400 hover:text-violet-300 underline">
                        Вернуться на главную
                    </Link>
                </div>
            </div>
        )
    } else {
        return (
            <div className="min-h-screen py-8 px-4">
                <div className="max-w-4xl mx-auto">
                    {/* Back button */}
                    <Link 
                        href="/" 
                        className="inline-flex items-center gap-2 text-violet-400 hover:text-violet-200 mb-6 transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Назад к новостям
                    </Link>

                    {/* Main content card */}
                    <div className="bg-violet-950/90 backdrop-blur-sm rounded-xl border border-violet-800 p-8 shadow-xl">
                        {/* Header */}
                        <div className="mb-6">
                            <div className="flex justify-between items-start mb-4">
                                <CategoryBadge category={post.category || "Общее"} />
                                <p className="text-sm text-violet-400">{post.date}</p>
                            </div>
                            
                            <h1 className="text-4xl font-bold text-violet-200 mb-4 leading-tight">
                                {post.title}
                            </h1>
                            
                            {/* Author */}
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-full bg-violet-700 flex items-center justify-center text-violet-100 font-bold">
                                    {(post.author || "Анонимный автор").charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <p className="text-violet-200 font-medium">{post.author || "Анонимный автор"}</p>
                                    <p className="text-xs text-violet-400">Автор статьи</p>
                                </div>
                            </div>
                        </div>

                        {/* Image */}
                        {post.image_url && post.image_url !== "" && (
                            <div className="mb-8 rounded-lg overflow-hidden">
                                <Image
                                    className="w-full h-auto object-cover"
                                    width={800}
                                    height={400}
                                    alt="Post image"
                                    src={post.image_url}
                                />
                            </div>
                        )}

                        {/* Article text */}
                        <div className="prose prose-invert max-w-none mb-6">
                            <p className="text-lg text-violet-200 leading-relaxed text-justify whitespace-pre-wrap">
                                {post.article}
                            </p>
                        </div>

                        {/* Tags */}
                        {post.tags && post.tags !== "" && (
                            <div className="pt-6 border-t border-violet-800">
                                <h3 className="text-sm font-semibold text-violet-300 mb-3">Теги:</h3>
                                <Tags tags={post.tags} />
                            </div>
                        )}

                        {/* Footer */}
                        <div className="mt-8 pt-6 border-t border-violet-800 flex justify-between items-center">
                            <p className="text-sm text-violet-400">Опубликовано: {post.date}</p>
                            <Link
                                href="/"
                                className="px-6 py-2 bg-violet-700 text-white rounded-lg font-semibold hover:bg-violet-600 transition-all shadow-lg hover:shadow-xl"
                            >
                                Все новости
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        )
    }
}