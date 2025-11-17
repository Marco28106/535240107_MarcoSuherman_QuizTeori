import Link from 'next/link';

export default function Home() {
  const topikProject = "Aplikasi Catatan Harian"; 

  return (
    <main className="container d-flex flex-column justify-content-center align-items-center" 
          style={{ minHeight: 'calc(100vh - 100px)' }}
    >
      <div 
        className="card p-5 shadow-lg text-center" 
        style={{ maxWidth: '600px', width: '100%' }}
      >
        <h1 className="card-title display-5 mb-3">Quiz React - Teori</h1>
        <div className="card-body">
          <p className="lead"><strong>Nama:</strong> Marco Suherman</p>
          <p className="lead"><strong>NIM:</strong> 535240107</p>
          <p className="lead"><strong>Topik:</strong> {topikProject}</p>

          <hr className="my-4" />

          <Link href="/my-list" className="btn btn-primary btn-lg">
            Mulai &rarr;
          </Link>
        </div>
      </div>
    </main>
  );
}