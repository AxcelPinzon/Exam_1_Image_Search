export default function Navbar() {
  return (
    <div className="flex items-center justify-between mb-10">
      <div className="flex items-center gap-4">
        
        {/* LOGO */}
        <div className="w-11 h-11 rounded-full 
        bg-gradient-to-br from-pink-500 to-purple-500 
        flex items-center justify-center font-bold text-white shadow-md">
          UG
        </div>

        {/* TEXT */}
        <div>
          <p className="text-xs tracking-widest text-pink-300">
            UNSPLASH GALLERY
          </p>
          <h2 className="font-semibold text-white">
            Joe Axcel L. Pinzon
          </h2>
        </div>
      </div>

      {/* BUTTON */}
      <button
        className="px-5 py-2 rounded-full 
        bg-white/5 border border-white/15
        hover:bg-pink-500/20 hover:border-pink-400/40
        transition duration-300"
      >
        Collections
      </button>
    </div>
  );
}
