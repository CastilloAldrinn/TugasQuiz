"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
      <div className="card p-5 shadow-lg" style={{ borderRadius: "20px", maxWidth: "450px", width: "100%" }}>
        <h1 className="text-center mb-4 fw-bold">Movie Notes App 🎬</h1>

        <p><strong>Nama:</strong> [ISI NAMA ANDA]</p>
        <p><strong>NIM:</strong> [ISI NIM ANDA]</p>
        <p><strong>Topik:</strong> Aplikasi Catatan Film</p>

        <Link href="/movies" className="btn btn-primary w-100 mt-4 btn-lg">
          Masuk ke Aplikasi
        </Link>
      </div>
    </div>
  );
}
  