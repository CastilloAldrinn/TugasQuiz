"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Movie = {
  id: number;
  title: string;
};

export default function MoviesPage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [input, setInput] = useState("");

  const fetchMovies = async () => {
    const res = await fetch("/api/movies");
    const data = await res.json();
    setMovies(data);
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const addMovie = async () => {
    if (!input.trim()) return;
    await fetch("/api/movies", {
      method: "POST",
      body: JSON.stringify({ title: input }),
    });
    setInput("");
    fetchMovies();
  };

  const deleteMovie = async (id: number) => {
    await fetch(`/api/movies/${id}`, { method: "DELETE" });
    fetchMovies();
  };

  return (
    <div className="container my-5" style={{ maxWidth: "700px" }}>
      <div className="card p-4 shadow" style={{ borderRadius: "20px" }}>
        <h2 className="fw-bold text-center mb-4">📌 Daftar Film</h2>

        <div className="input-group mb-4">
          <input
            className="form-control form-control-lg"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Masukkan judul film..."
          />
          <button className="btn btn-success btn-lg" onClick={addMovie}>
            Tambah
          </button>
        </div>

        <ul className="list-group">
          {movies.map((movie) => (
            <li
              key={movie.id}
              className="list-group-item d-flex justify-content-between align-items-center shadow-sm mb-2 p-3"
              style={{ borderRadius: "12px" }}
            >
              <Link href={`/movies/${movie.id}`} className="fw-semibold text-decoration-none">
                {movie.title}
              </Link>

              <div>
                <Link
                  href={`/movies/${movie.id}/edit`}
                  className="btn btn-warning btn-sm me-2"
                >
                  Edit
                </Link>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteMovie(movie.id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
