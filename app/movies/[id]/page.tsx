"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function EditPage({ params }: any) {
  const router = useRouter();
  const [title, setTitle] = useState("");

  useEffect(() => {
    async function load() {
      const res = await fetch(`/api/movies/${params.id}`);
      const data = await res.json();
      setTitle(data.title);
    }
    load();
  }, []);

  const updateMovie = async () => {
    await fetch(`/api/movies/${params.id}`, {
      method: "PUT",
      body: JSON.stringify({ title }),
    });

    router.push("/movies");
  };

  return (
    <div className="container my-5" style={{ maxWidth: "500px" }}>
      <div className="card p-4 shadow">
        <h3 className="fw-bold mb-3">✏️ Edit Film</h3>

        <input
          className="form-control mb-3"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button className="btn btn-primary w-100" onClick={updateMovie}>
          Simpan Perubahan
        </button>
      </div>
    </div>
  );
}
