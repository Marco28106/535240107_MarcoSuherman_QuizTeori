'use client';

import { useEffect, useState } from 'react';
import { useParams, notFound } from 'next/navigation';
import Link from 'next/link';

interface Entry {
  id: string;
  title: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
}

export default function ItemDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const [entry, setEntry] = useState<Entry | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (id) {
      const fetchEntry = async () => {
        try {
          const res = await fetch(`/api/entries/${id}`);
          if (res.status === 404) {
            notFound();
          }
          if (!res.ok) {
            throw new Error('Failed to fetch entry');
          }
          const data: Entry = await res.json();
          setEntry(data);
        } catch (error) {
          console.error("Error fetching entry:", error);
          notFound();
        }
        setIsLoading(false);
      };

      fetchEntry();
    }
  }, [id]);

  if (isLoading) {
    return (
      <main className="container mt-5 text-center">
        <div
          className="spinner-border text-primary"
          style={{ width: '3rem', height: '3rem' }}
          role="status"
        >
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="text-muted mt-2">Loading entry...</p>
      </main>
    );
  }

  if (!entry) {
    return notFound();
  }

  return (
    <main className="container mt-5">
      <div className="card shadow-lg">
        <div className="card-header bg-primary text-white">
          <h3 className="mb-0">Detail for Entry</h3>
        </div>
        <div className="card-body p-4">
          <h5 className="card-title text-muted">Title</h5>
          <p className="card-text fs-4">{entry.title}</p>

          <h5 className="card-title text-muted mt-4">Entry</h5>
          <p className="card-text fs-5" style={{ whiteSpace: 'pre-wrap' }}>
            {entry.description || '(No description provided)'}
          </p>

          <hr className="my-4" />

          <div className="d-flex justify-content-between align-items-center">
            <Link
              href="/my-list"
              className="btn btn-primary btn-lg d-inline-flex align-items-center"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                className="bi bi-arrow-left me-2"
                viewBox="0 0 16 16"
              >
                <path
                  fillRule="evenodd"
                  d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8"
                />
              </svg>
              Back to List
            </Link>

            <span className="text-muted small">
              Last updated: {new Date(entry.updatedAt).toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
