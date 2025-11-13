DROP TABLE IF EXISTS books;

CREATE TABLE books (
  isbn TEXT PRIMARY KEY,
  amazon_url TEXT NOT NULL,
  author TEXT NOT NULL,
  language TEXT NOT NULL, 
  pages INTEGER NOT NULL CHECK (pages > 0),
  publisher TEXT NOT NULL,
  title TEXT NOT NULL, 
  year INTEGER NOT NULL CHECK (year > 0)
);

