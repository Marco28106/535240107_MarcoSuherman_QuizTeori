import Link from 'next/link';

export default function NotFound() {
  return (
    <main
      className="container d-flex flex-column justify-content-center align-items-center"
      style={{ minHeight: 'calc(100vh - 100px)' }}
    >
      <div
        className="card p-5 shadow-lg text-center"
        style={{ maxWidth: '600px', width: '100%' }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="64"
          height="64"
          fill="currentColor"
          className="bi bi-exclamation-triangle-fill text-danger mb-3 mx-auto"
          viewBox="0 0 16 16"
        >
          <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5m.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2" />
        </svg>
        <h1 className="display-4 fw-bold">404</h1>
        <h2 className="card-title">Halaman Tidak Ditemukan</h2>
        <div className="card-body">
          <p className="lead text-muted">
            Maaf, halaman yang Anda cari tidak ada atau sudah dipindahkan.
          </p>
          <hr className="my-4" />
          <Link href="/" className="btn btn-primary btn-lg">
            Kembali ke Home
          </Link>
        </div>
      </div>
    </main>
  );
}