'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Entry {
  id: string;
  title: string;
  description: string | null;
  createdAt: string;
}

type ToastType = 'success' | 'danger' | 'info';

interface Toast {
  message: string;
  type: ToastType;
}

export default function MyListPage() {
  const [items, setItems] = useState<Entry[]>([]);
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isFormVisible, setIsFormVisible] = useState(false);

  const [showEditModal, setShowEditModal] = useState(false);
  const [itemToEdit, setItemToEdit] = useState<Entry | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');

  const [toast, setToast] = useState<Toast | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const topikProject = "Aplikasi Catatan Harian";

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/entries');
      if (!res.ok) throw new Error('Failed to fetch entries');
      const data: Entry[] = await res.json();
      setItems(data);
    } catch (error) {
      console.error(error);
      showToast('Failed to load entries.', 'danger');
    }
    setIsLoading(false);
  };

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const showToast = (message: string, type: ToastType) => {
    setToast({ message, type });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    try {
      const res = await fetch('/api/entries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newTitle,
          description: newDescription,
        }),
      });
      if (!res.ok) throw new Error('Failed to create entry');

      const newEntry: Entry = await res.json();

      setItems([newEntry, ...items]);
      setNewTitle('');
      setNewDescription('');
      setIsFormVisible(false);
      showToast('Entry added successfully!', 'success');
    } catch (error) {
      console.error(error);
      showToast('Failed to add entry.', 'danger');
    }
  };

  const openDeleteModal = (id: string) => {
    setItemToDelete(id);
    setShowDeleteModal(true);
  };

  const closeDeleteModal = () => {
    setItemToDelete(null);
    setShowDeleteModal(false);
  };

  const confirmDelete = async () => {
    if (itemToDelete) {
      try {
        const res = await fetch(`/api/entries/${itemToDelete}`, {
          method: 'DELETE',
        });
        if (!res.ok) throw new Error('Failed to delete entry');

        setItems(items.filter((item) => item.id !== itemToDelete));
        closeDeleteModal();
        showToast('Entry deleted.', 'danger');
      } catch (error) {
        console.error(error);
        showToast('Failed to delete entry.', 'danger');
      }
    }
  };

  const openEditModal = (item: Entry) => {
    setItemToEdit(item);
    setEditTitle(item.title);
    setEditDescription(item.description || '');
    setShowEditModal(true);
  };

  const closeEditModal = () => {
    setItemToEdit(null);
    setShowEditModal(false);
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemToEdit) return;

    try {
      const res = await fetch(`/api/entries/${itemToEdit.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: editTitle,
          description: editDescription,
        }),
      });
      if (!res.ok) throw new Error('Failed to update entry');

      const updatedEntry: Entry = await res.json();

      setItems(
        items.map((item) =>
          item.id === itemToEdit.id ? updatedEntry : item
        )
      );
      closeEditModal();
      showToast('Entry updated successfully!', 'info');
    } catch (error) {
      console.error(error);
      showToast('Failed to update entry.', 'danger');
    }
  };

  const filteredItems = items.filter(
    (item) =>
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.description &&
        item.description.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const getToastBgClass = () => {
    if (!toast) return '';
    switch (toast.type) {
      case 'success':
        return 'bg-success';
      case 'danger':
        return 'bg-danger';
      case 'info':
        return 'bg-primary';
      default:
        return 'bg-dark';
    }
  };

  return (
    <>
      <main className="container mt-4 mb-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="mb-0">{topikProject}</h1>
          <button
            className="btn btn-primary d-inline-flex align-items-center"
            onClick={() => setIsFormVisible(!isFormVisible)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="currentColor"
              className="bi bi-plus-circle-fill me-2"
              viewBox="0 0 16 16"
            >
              <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8.5 4.5a.5.5 0 0 0-1 0v3h-3a.5.5 0 0 0 0 1h3v3a.5.5 0 0 0 1 0v-3h3a.5.5 0 0 0 0 -1h-3z" />
            </svg>
            {isFormVisible ? 'Hide Form' : 'Add New Entry'}
          </button>
        </div>

        {isFormVisible && (
          <div className="card shadow-sm mb-4 border-primary border-2 bg-light">
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="title" className="form-label fw-bold">
                    Title
                  </label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    id="title"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Enter entry title"
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="description" className="form-label fw-bold">
                    Entry
                  </label>
                  <textarea
                    className="form-control"
                    id="description"
                    rows={3}
                    value={newDescription}
                    onChange={(e) => setNewDescription(e.target.value)}
                    placeholder="Write your thoughts..."
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary btn-lg">
                  Save Entry
                </button>
                <button
                  type="button"
                  className="btn btn-outline-secondary btn-lg ms-2"
                  onClick={() => setIsFormVisible(false)}
                >
                  Cancel
                </button>
              </form>
            </div>
          </div>
        )}

        <h2 className="border-bottom pb-2 mb-4">Your Entries</h2>

        <div className="mb-4 position-relative">
          <span
            className="position-absolute top-50 start-0 translate-middle-y"
            style={{ paddingLeft: '1.25rem' }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="currentColor"
              className="bi bi-search text-muted"
              viewBox="0 0 16 16"
            >
              <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
            </svg>
          </span>
          <input
            type="text"
            className="form-control form-control-lg ps-5"
            placeholder="Search entries..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="row g-3">
          {isLoading ? (
            <div className="col-12 text-center mt-5">
              <div
                className="spinner-border text-primary"
                style={{ width: '3rem', height: '3rem' }}
                role="status"
              >
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="text-muted mt-2">Loading entries from database...</p>
            </div>
          ) : items.length === 0 ? (
            <div className="col-12">
              <div className="card text-center p-5 mt-3 bg-light border-0">
                <div className="card-body">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="64"
                    height="64"
                    fill="currentColor"
                    className="bi bi-box-fill text-muted mb-3"
                    viewBox="0 0 16 16"
                  >
                    <path
                      fillRule="evenodd"
                      d="M15.528 2.973a.75.75 0 0 1 .472.696v8.662a.75.75 0 0 1-.472.696l-6.25 3.125a.75.75 0 0 1-.557 0l-6.25-3.125a.75.75 0 0 1-.472-.696V3.669a.75.75 0 0 1 .472-.696L7.772.173a.75.75 0 0 1 .557 0zM7.5 4.666a.25.25 0 0 0-.25.25v6.167a.25.25 0 0 0 .5 0V4.916a.25.25 0 0 0-.25-.25m3.5 0a.25.25 0 0 0-.25.25v6.167a.25.25 0 0 0 .5 0V4.916a.25.25 0 0 0-.25-.25"
                    />
                  </svg>
                  <h4 className="card-title">Your List is Empty!</h4>
                  <p className="card-text text-muted">
                    Click "Add New Entry" to get started.
                  </p>
                </div>
              </div>
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="col-12">
              <div className="card text-center p-5 mt-3 bg-light border-0">
                <div className="card-body">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="64"
                    height="64"
                    fill="currentColor"
                    className="bi bi-search text-muted mb-3"
                    viewBox="0 0 16 16"
                  >
                    <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
                  </svg>
                  <h4 className="card-title">No Results Found</h4>
                  <p className="card-text text-muted">
                    No items match your search term "{searchTerm}".
                  </p>
                </div>
              </div>
            </div>
          ) : (
            filteredItems.map((item, index) => (
              <div
                className="col-md-6 col-lg-4"
                key={item.id}
                style={{
                  animation: `fadeIn 0.4s ease-out ${index * 0.05}s forwards`,
                  opacity: 0,
                }}
              >
                <div className="card h-100 shadow-sm card-hover">
                  <Link
                    href={`/my-list/${item.id}`}
                    style={{ textDecoration: 'none', color: 'inherit' }}
                    className="d-flex flex-column flex-grow-1"
                  >
                    <div className="card-body flex-grow-1">
                      <h5 className="card-title">{item.title}</h5>
                      <p className="card-text text-muted">
                        {item.description}
                      </p>
                    </div>
                  </Link>

                  <div className="card-footer bg-white border-0 p-3 d-flex justify-content-end gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openEditModal(item);
                      }}
                      className="btn btn-outline-secondary btn-sm"
                      title="Edit item"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        fill="currentColor"
                        className="bi bi-pencil-fill"
                        viewBox="0 0 16 16"
                      >
                        <path d="M12.854.146a.5.5 0 0 0-.707 0L10.5 1.793 14.207 5.5l1.647-1.646a.5.5 0 0 0 0-.708l-3-3zm.646 6.061L9.793 2.5 3.293 9H2a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-1h1.5l6.061-6.061zM4.5 13.5a.5.5 0 0 1-.5.5H3v-1h1v.5zM13.354 6.354l-3.5-3.5L8.5 4.5l3.5 3.5 1.354-1.354z" />
                      </svg>
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openDeleteModal(item.id);
                      }}
                      className="btn btn-outline-danger btn-sm"
                      title="Delete item"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        fill="currentColor"
                        className="bi bi-trash3-fill"
                        viewBox="0 0 16 16"
                      >
                        <path d="M11 1.5v1h3.5a.5.5 0 0 1 0 1h-.538l-.853 10.66A2 2 0 0 1 11.115 16h-6.23a2 2 0 0 1-1.994-1.84L2.038 3.5H1.5a.5.5 0 0 1 0 -1H5v-1A1.5 1.5 0 0 1 6.5 0h3A1.5 1.5 0 0 1 11 1.5m-5 0v1h4v-1a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5M4.5 5.024l.5 8.5a.5.5 0 1 0 .998-.06l-.5-8.5a.5.5 0 1 0-.998.06m3 0l.5 8.5a.5.5 0 1 0 .998-.06l-.5-8.5a.5.5 0 1 0-.998.06m3 0l.5 8.5a.5.5 0 1 0 .998-.06l-.5-8.A.5.5 0 1 0-.998.06" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      {showDeleteModal && (
        <>
          <div className="modal-backdrop fade show"></div>
          <div
            className="modal show"
            tabIndex={-1}
            style={{ display: 'block' }}
          >
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Confirm Deletion</h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={closeDeleteModal}
                  ></button>
                </div>
                <div className="modal-body">
                  <p>Are you sure you want to delete this item?</p>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={closeDeleteModal}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={confirmDelete}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {showEditModal && itemToEdit && (
        <>
          <div className="modal-backdrop fade show"></div>
          <div
            className="modal show"
            tabIndex={-1}
            style={{ display: 'block' }}
          >
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content">
                <form onSubmit={handleEditSubmit}>
                  <div className="modal-header">
                    <h5 className="modal-title">Edit Entry</h5>
                    <button
                      type="button"
                      className="btn-close"
                      onClick={closeEditModal}
                    ></button>
                  </div>
                  <div className="modal-body">
                    <div className="mb-3">
                      <label htmlFor="editTitle" className="form-label fw-bold">
                        Title
                      </label>
                      <input
                        type="text"
                        className="form-control form-control-lg"
                        id="editTitle"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label
                        htmlFor="editDescription"
                        className="form-label fw-bold"
                      >
                        Entry
                      </label>
                      <textarea
                        className="form-control"
                        id="editDescription"
                        rows={3}
                        value={editDescription || ''}
                        onChange={(e) => setEditDescription(e.target.value)}
                      ></textarea>
                    </div>
                  </div>
                  <div className="modal-footer">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={closeEditModal}
                    >
                      Cancel
                    </button>
                    <button type="submit" className="btn btn-primary">
                      Save Changes
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </>
      )}

      {toast && (
        <div
          className={`toast-notification ${getToastBgClass()}`}
        >
          {toast.message}
        </div>
      )}
    </>
  );
}
