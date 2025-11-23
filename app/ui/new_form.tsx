"use client"
import { useState } from "react"
import React from "react"

export default function ApplicationButton({ props }: { props: { newPost: boolean, setNewPost: (value: boolean) => void } }) {
  const [title, setTitle] = useState("")
  const [image_url, setImage_url] = useState("")
  const [article, setArticle] = useState("")
  const [date, setDate] = useState("")
  const [author, setAuthor] = useState("")
  const [category, setCategory] = useState("Общее")
  const [tags, setTags] = useState("")

  async function formSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    try {
      const response = await fetch("/api/new_post", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: title,
          image_url: image_url,
          article: article,
          date: date,
          author: author || "Анонимный автор",
          category: category || "Общее",
          tags: tags || ""
        }),
      })
      
      if (response.ok) {
        props.setNewPost(true)
      }
    } catch (error) {
      console.error("Error submitting form:", error)
    }
    // Очистка формы после отправки
    setTitle("")
    setImage_url("")
    setArticle("")
    setDate("")
    setAuthor("")
    setCategory("Общее")
    setTags("")
  }

  return (
    <div className="">
      <form className="space-y-4" id="post_form" onSubmit={formSubmit}>
        <div>
          <label className="block text-sm font-semibold text-violet-300 mb-2" htmlFor="title">
            Заголовок *
          </label>
          <input
            value={title}
            onChange={(e) => { setTitle(e.target.value) }}
            className="w-full bg-violet-900/50 border border-violet-800 rounded-lg px-4 py-2 text-violet-100 placeholder-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent transition-all"
            name="title"
            id="title"
            required
            placeholder="Введите заголовок новости"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-violet-300 mb-2" htmlFor="author">
            Автор
          </label>
          <input
            value={author}
            onChange={(e) => { setAuthor(e.target.value) }}
            className="w-full bg-violet-900/50 border border-violet-800 rounded-lg px-4 py-2 text-violet-100 placeholder-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent transition-all"
            name="author"
            id="author"
            placeholder="Ваше имя (необязательно)"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-violet-300 mb-2" htmlFor="category">
            Категория
          </label>
          <select
            value={category}
            onChange={(e) => { setCategory(e.target.value) }}
            className="w-full bg-violet-900/50 border border-violet-800 rounded-lg px-4 py-2 text-violet-100 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent transition-all"
            name="category"
            id="category"
          >
            <option value="Общее">Общее</option>
            <option value="Технологии">Технологии</option>
            <option value="Спорт">Спорт</option>
            <option value="Политика">Политика</option>
            <option value="Культура">Культура</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-violet-300 mb-2" htmlFor="image_url">
            URL изображения
          </label>
          <input
            value={image_url}
            onChange={(e) => { setImage_url(e.target.value) }}
            className="w-full bg-violet-900/50 border border-violet-800 rounded-lg px-4 py-2 text-violet-100 placeholder-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent transition-all"
            name="image_url"
            id="image_url"
            placeholder="https://example.com/image.jpg (необязательно)"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-violet-300 mb-2" htmlFor="article">
            Текст статьи *
          </label>
          <textarea
            value={article}
            onChange={(e) => { setArticle(e.target.value) }}
            className="w-full bg-violet-900/50 border border-violet-800 rounded-lg px-4 py-2 text-violet-100 placeholder-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent transition-all resize-none"
            rows={8}
            name="article"
            id="article"
            required
            placeholder="Введите текст вашей новости..."
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-violet-300 mb-2" htmlFor="tags">
            Теги
          </label>
          <input
            value={tags}
            onChange={(e) => { setTags(e.target.value) }}
            className="w-full bg-violet-900/50 border border-violet-800 rounded-lg px-4 py-2 text-violet-100 placeholder-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent transition-all"
            name="tags"
            id="tags"
            placeholder="тег1, тег2, тег3 (через запятую)"
          />
          <p className="text-xs text-violet-400 mt-1">Разделяйте теги запятыми</p>
        </div>

        <div>
          <label className="block text-sm font-semibold text-violet-300 mb-2" htmlFor="date">
            Дата *
          </label>
          <input
            value={date}
            onChange={(e) => { setDate(e.target.value) }}
            className="w-full bg-violet-900/50 border border-violet-800 rounded-lg px-4 py-2 text-violet-100 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent transition-all"
            type="date"
            name="date"
            id="date"
            required
          />
        </div>

        <div className="pt-2">
          <button
            className="w-full px-6 py-3 bg-violet-700 text-white rounded-lg font-semibold hover:bg-violet-600 transition-all shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-violet-600 focus:ring-offset-2 focus:ring-offset-violet-950"
            type="submit"
            id="button"
            form="post_form"
          >
            Опубликовать новость
          </button>
        </div>
      </form>
    </div>
  )
}
