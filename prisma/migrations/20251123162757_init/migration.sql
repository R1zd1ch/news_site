-- CreateTable
CREATE TABLE "newsPost" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "image_url" TEXT NOT NULL DEFAULT '',
    "article" TEXT NOT NULL,
    "date" TEXT NOT NULL,
    "author" TEXT NOT NULL DEFAULT 'Анонимный автор',
    "category" TEXT NOT NULL DEFAULT 'Общее',
    "tags" TEXT NOT NULL DEFAULT '',

    CONSTRAINT "newsPost_pkey" PRIMARY KEY ("id")
);
