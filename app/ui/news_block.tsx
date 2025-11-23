"use client"
import { news_interface } from "@/app/lib/data_acces"
import post_fetcher from "@/app/lib/script"
import React, { useState, useEffect } from "react"
import Image from "next/image"

function PreviewImage({ image_url }: { image_url: string }) {
  if (!image_url || image_url === "") {
    return (
      <div className="w-full h-64 bg-violet-900 rounded-lg flex items-center justify-center">
        <span className="text-violet-400 text-sm">Нет изображения</span>
      </div>
    )
  }
  return (
    <div className="w-full h-64 relative rounded-lg overflow-hidden">
      <Image 
        className="object-cover w-full h-full" 
        width={500} 
        height={500} 
        alt="PostPreview" 
        src={image_url} 
      />
    </div>
  )
}

function Article({ text }: { text: string }) {
  const truncated = text.length > 200 ? text.substring(0, 200) + "..." : text
  return <p className="text-violet-200 text-justify leading-relaxed">{truncated}</p>
}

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
    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${style}`}>
      {category}
    </span>
  )
}

function Tags({ tags }: { tags: string }) {
  if (!tags || tags === "") return null
  const tagList = tags.split(",").map(t => t.trim()).filter(t => t !== "")
  return (
    <div className="flex flex-wrap gap-2 mt-2">
      {tagList.map((tag, idx) => (
        <span key={idx} className="px-2 py-1 bg-violet-900/50 text-violet-300 text-xs rounded border border-violet-800">
          #{tag}
        </span>
      ))}
    </div>
  )
}

export default function NewsBlock({ props }: { props: { newPost: boolean, setNewPost: (value: boolean) => void } }) {
  const [news, setNews] = useState<React.ReactElement[]>([])

  useEffect(() => {
    async function fetchNews() {
      const response: news_interface[] = await post_fetcher()
      console.log(response.length)
      if (response.length > news.length) {
        const temp_news: React.ReactElement[] = []
        response.forEach((Block) => {
          const c = Block.id
          temp_news.push(
            <div 
              key={c} 
              className="bg-violet-950/90 backdrop-blur-sm rounded-xl border border-violet-800 p-6 mb-6 shadow-lg card-hover"
              id={c.toString()}
            >
              {/* Header with Category and Date */}
              <div className="flex justify-between items-start mb-4">
                <CategoryBadge category={Block.category || "Общее"} />
                <p className="text-xs text-violet-400">{Block.date}</p>
              </div>
              
              {/* Title */}
              <h2 className="text-2xl font-bold text-violet-200 mb-3 hover:text-violet-300 transition-colors">
                {Block.title}
              </h2>
              
              {/* Author */}
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-full bg-violet-700 flex items-center justify-center text-violet-100 text-xs font-bold">
                  {Block.author?.charAt(0)?.toUpperCase() || "А"}
                </div>
                <span className="text-sm text-violet-300">{Block.author || "Анонимный автор"}</span>
              </div>
              
              {/* Image */}
              {Block.image_url && Block.image_url !== "" && (
                <div className="mb-4">
                  <PreviewImage image_url={Block.image_url} />
                </div>
              )}
              
              {/* Article Preview */}
              <div className="mb-4">
                <Article text={Block.article} />
              </div>
              
              {/* Tags */}
              {Block.tags && Block.tags !== "" && (
                <Tags tags={Block.tags} />
              )}
              
              {/* Link to full post */}
              <div className="mt-6 pt-4 border-t border-violet-800">
                <a 
                  href={"/post/" + c}
                  className="inline-flex items-center gap-2 px-6 py-2 bg-violet-700 text-white rounded-lg font-semibold hover:bg-violet-600 transition-all shadow-lg hover:shadow-xl"
                >
                  Читать полностью
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          )
          setNews(temp_news)
        })
      }
      props.setNewPost(false)
    }
    if (props.newPost === true) {
      fetchNews()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.newPost])

  return <div className="space-y-0">{news}</div>
}