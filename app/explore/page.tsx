'use client';

import { useState, useEffect } from 'react';

interface Quote {
  _id: string;
  content: string;
  author: string;
}

export default function ExplorePage() {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function getQuotes() {
      setIsLoading(true);
      setError(null);
      try {
        const res = await fetch('https://api.quotable.io/quotes/random?limit=12');

        if (!res.ok) {
          throw new Error('Failed to fetch data from Quotable.io');
        }

        const data: Quote[] = await res.json();
        setQuotes(data || []);
      } catch (err) {
        console.error(err);
        setError('Could not load quotes. Please try again later.');
      }
      setIsLoading(false);
    }

    getQuotes();
  }, []);

  let content;
  if (isLoading) {
    content = (
      <div className="col-12 text-center mt-5">
        <div
          className="spinner-border text-primary"
          style={{ width: '3rem', height: '3rem' }}
          role="status"
        >
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  } else if (error) {
    content = (
      <div className="col-12">
        <div className="alert alert-warning" role="alert">
          {error}
        </div>
      </div>
    );
  } else {
    content = quotes.map((quote) => (
      <div className="col-md-6" key={quote._id}>
        <div className="card h-100 shadow-sm card-hover">
          <div className="card-body d-flex flex-column">
            <blockquote className="blockquote mb-0 flex-grow-1">
              <p>"{quote.content}"</p>
              <footer className="blockquote-footer mt-2">
                {quote.author}
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    ));
  }

  return (
    <main className="container mt-4 mb-5">
      <h1 className="border-bottom pb-2 mb-4">Inspirasi hari ini</h1>
      <div className="row g-3">{content}</div>
    </main>
  );
}
