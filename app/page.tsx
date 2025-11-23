"use client"
import NewsBlock from "./ui/news_block";
import ApplicationButton from "./ui/new_form";
import { useState } from "react";
import React from "react";

export default function Home() {
  const [newPostFlag, setNewPostFlag] = useState(true)

  return (
    <main className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-violet-200 mb-2">Последние новости</h2>
              <div className="h-1 w-24 bg-violet-600 rounded"></div>
            </div>
            <NewsBlock props={{ newPost: newPostFlag, setNewPost: setNewPostFlag }}></NewsBlock>
          </div>
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <div className="bg-violet-950/90 backdrop-blur-sm rounded-xl border border-violet-800 p-6 shadow-xl">
                <h3 className="text-2xl font-bold text-violet-200 mb-4">Создать новость</h3>
                <ApplicationButton props={{ newPost: newPostFlag, setNewPost: setNewPostFlag }}></ApplicationButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
