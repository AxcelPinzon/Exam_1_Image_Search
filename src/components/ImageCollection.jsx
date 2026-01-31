export default function ImageCollection({ images }) {
  if (!images.length) {
    return (
      <p className="text-center text-white/40 mt-14">
        No images found...
      </p>
    );
  }

  return (
    <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
      {images.map((img) => (
        <div
          key={img.id}
          className="rounded-2xl overflow-hidden 
          bg-white/5 border border-white/10 
          hover:border-pink-400/40 
          hover:shadow-lg hover:shadow-pink-500/20
          transition-all duration-300 hover:scale-[1.03]"
        >
          <img
            src={img.urls.small}
            alt={img.alt_description}
            className="w-full h-56 object-cover"
          />
        </div>
      ))}
    </div>
  );
}
