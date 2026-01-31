import { useState } from "react";

export default function Collections({ setQuery, handleSearch }) {
  const collections = [
    {
      title: "Calm Study",
      desc: "Focus-friendly desks, books, and soft light.",
      tag: "STUDY DESK MINIMAL",
      query: "Study Desk Minimal",
    },
    {
      title: "Smart Work",
      desc: "Modern tech, product shots, and sleek setups.",
      tag: "TECHNOLOGY WORKSPACE",
      query: "Technology Workspace",
    },
    {
      title: "Urban Lines",
      desc: "Clean architecture with sharp geometry.",
      tag: "MODERN ARCHITECTURE FACADE",
      query: "Modern Architecture Facade",
    },
    {
      title: "Green Escape",
      desc: "Nature scenes to reset the mood.",
      tag: "FOREST LANDSCAPE",
      query: "Forest Landscape",
    },
  ];


  const totalPages = 5;
  const [page, setPage] = useState(1);



  const handleNext = () => {
    if (page < totalPages) {
      const nextPage = page + 1;
      setPage(nextPage);
      handleSearch(nextPage); 
    }
  };


  const handlePrev = () => {
    if (page > 1) {
      const prevPage = page - 1;
      setPage(prevPage);
      handleSearch(prevPage); 
    }
  };


  const handlePageClick = (num) => {
    setPage(num);
    handleSearch(num);
  };

  return (
    <div className="mt-14 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-2xl p-10 shadow-lg">
      {/* HEADER */}
      <div className="flex items-start justify-between mb-10">
        <div>
          <p className="text-xs tracking-[0.35em] text-white/40 mb-2">
            COLLECTIONS
          </p>

          <h2 className="text-2xl font-semibold text-white">
            Curated starting points
          </h2>
        </div>

        <p className="text-sm text-white/50">
          Click a card to search instantly.
        </p>
      </div>

      {/* CARDS */}
      <div className="grid md:grid-cols-4 gap-6">
        {collections.map((item, index) => (
          <button
            key={index}
            onClick={() => {
              setQuery(item.query);
              setPage(1); 
              handleSearch(1); 
            }}
            className="text-left rounded-2xl p-6 
            bg-gradient-to-br from-white/5 to-white/0
            border border-white/10 
            hover:border-emerald-400/40
            hover:shadow-lg hover:shadow-emerald-500/10
            transition-all duration-300 hover:-translate-y-1"
          >
            <h3 className="font-semibold text-white mb-3 text-lg">
              {item.title}
            </h3>

            <p className="text-sm text-white/50 leading-relaxed mb-6">
              {item.desc}
            </p>

            <p className="text-xs tracking-widest text-emerald-300 font-semibold">
              {item.tag}
            </p>
          </button>
        ))}
      </div>


      <div className="flex justify-center items-center gap-3 mt-12">

        <button
          onClick={handlePrev}
          disabled={page === 1}
          className={`px-5 py-2 rounded-full border transition
          ${
            page === 1
              ? "bg-white/5 text-white/20 border-white/10 cursor-not-allowed"
              : "bg-white/5 text-white border-white/15 hover:bg-white/10"
          }`}
        >
          Previous
        </button>

  
        {[1, 2, 3, 4, 5].map((num) => (
          <button
            key={num}
            onClick={() => handlePageClick(num)}
            className={`w-10 h-10 rounded-full border transition duration-300
            ${
              page === num
                ? "bg-emerald-400 text-black font-semibold border-emerald-300"
                : "bg-white/5 text-white/60 border-white/10 hover:bg-white/10"
            }`}
          >
            {num}
          </button>
        ))}


        <button
          onClick={handleNext}
          disabled={page === totalPages}
          className={`px-5 py-2 rounded-full border transition
          ${
            page === totalPages
              ? "bg-white/5 text-white/20 border-white/10 cursor-not-allowed"
              : "bg-white/5 text-white border-white/15 hover:bg-white/10"
          }`}
        >
          Next
        </button>
      </div>
    </div>
  );
}
