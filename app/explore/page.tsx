"use client";

import { useEffect, useState } from "react";

export default function ExplorePage() {
  const [results, setResults] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      const res = await fetch("https://api.tvmaze.com/search/shows?q=movie");
      const data = await res.json();
      setResults(data);
    }
    load();
  }, []);

  return (
    <div className="container my-5">
      <h2 className="fw-bold mb-4">🌍 Explore Movies (TVMaze API)</h2>

      <div className="row">
        {results.map((item, idx) => (
          <div key={idx} className="col-md-4 mb-4">
            <div className="card shadow h-100">
              {item.show.image?.medium && (
                <img src={item.show.image.medium} className="card-img-top" />
              )}
              <div className="card-body">
                <h5 className="card-title">{item.show.name}</h5>
                <p className="text-muted">{item.show.language}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
