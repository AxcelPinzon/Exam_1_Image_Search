const categories = [
  "Student & School",
  "Technology",
  "Architecture",
  "Nature",
  "Food",
  "Travel",
  "Minimal",
  "Fitness",
];

export default function SearchSection({
  query,
  setQuery,
  handleSearch,
  inputRef,
  totalResults,
}) {
  return (
    <div className="mb-12">
      
      {/* HERO + INSIGHT */}
      <div className="grid md:grid-cols-3 gap-6">

        {/* HERO */}
        <div className="md:col-span-2 rounded-2xl 
        bg-white/5 border border-white/10 
        backdrop-blur-xl p-8">
          <p className="text-xs text-pink-300 tracking-widest mb-3">
            CURATED SEARCH
          </p>

          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Find the mood. Build the board.
          </h1>

          <p className="text-white/60 leading-relaxed max-w-xl">
            Explore premium imagery with a clean, modern experience.
            Search by theme, vibe, or subject and curate the visuals you need.
          </p>
        </div>

        {/* INSIGHT */}
        <div className="rounded-2xl 
        bg-white/5 border border-white/10 
        backdrop-blur-xl p-8">
          <p className="text-xs text-pink-300 tracking-widest mb-3">
            INSIGHT
          </p>

          <h2 className="text-4xl font-bold mb-1 text-white">
            {totalResults}
          </h2>
          <p className="text-white/50 mb-6">
            images per search
          </p>

          <h3 className="font-semibold text-white">
            Unsplash
          </h3>
          <p className="text-sm text-white/50">
            Trusted provider
          </p>
        </div>
      </div>

      {/* SEARCH BAR */}
      <div
        className="mt-6 rounded-2xl 
        bg-white/5 border border-white/10 
        backdrop-blur-xl p-6"
      >
        <div className="flex gap-4">
          
          {/* INPUT */}
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search images..."
            className="flex-1 px-5 py-4 rounded-xl 
            bg-black/30 border border-white/10 
            text-white placeholder-white/30
            focus:outline-none focus:ring-2 focus:ring-pink-400"
          />

          {/* BUTTON */}
          <button
            onClick={handleSearch}
            className="px-8 py-4 rounded-xl 
            bg-gradient-to-r from-pink-500 to-purple-500
            text-white font-semibold 
            hover:opacity-90 transition"
          >
            Search
          </button>
        </div>

        {/* CATEGORIES */}
        <div className="flex flex-wrap gap-3 mt-5">
          {categories.map((cat, index) => (
            <button
              key={index}
              onClick={() => {
                setQuery(cat);
                handleSearch();
              }}
              className="px-4 py-2 text-sm rounded-full 
              bg-white/5 border border-white/10 
              hover:bg-pink-500/20 hover:border-pink-400/40
              transition duration-300"
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
