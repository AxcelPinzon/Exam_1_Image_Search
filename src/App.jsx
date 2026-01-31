import { useEffect, useRef, useState, useCallback } from "react";
import axios from "axios";
import Navbar from "./components/Navbar";
import Search from "./components/Search";
import ImageCollection from "./components/ImageCollection";
import Collections from "./components/Collections";

import "./App.css";

export default function App() {
  const API_URL = "https://api.unsplash.com/search/photos";
  const IMAGES_PER_PAGE = 24;

  const [query, setQuery] = useState("unsplash");
  const [images, setImages] = useState([]);
  const [totalResults, setTotalResults] = useState(0);


  const [page, setPage] = useState(1);

  const inputRef = useRef(null);


  const handleSearch = useCallback(
    async (customPage = page) => {
      if (!query.trim()) return;

      try {
        const res = await axios.get(API_URL, {
          params: {
            query,
            page: customPage,
            per_page: IMAGES_PER_PAGE,
          },
          headers: {
            Authorization: `Client-ID ${import.meta.env.VITE_KEY}`,
          },
        });

        setImages(res.data.results);
        setTotalResults(res.data.total);
      } catch (error) {
        console.error("Unsplash API error:", error);
      }
    },
    [query, page]
  );


  useEffect(() => {
    inputRef.current?.focus();
    handleSearch();
  }, [handleSearch]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#05070d] via-[#0b1220] to-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-6">
        <Navbar />

        <Search
          query={query}
          setQuery={(text) => {
            setQuery(text);
            setPage(1); 
          }}
          handleSearch={() => {
            setPage(1);
            handleSearch(1);
          }}
          inputRef={inputRef}
          totalResults={totalResults}
        />

        <div className="mt-12">
          <ImageCollection images={images} />
        </div>

        <Collections
          page={page}
          setPage={setPage}
          setQuery={setQuery}
          handleSearch={handleSearch}
        />
      </div>
    </div>
  );
}
