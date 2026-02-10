import { useState, useEffect } from "react";
import { CloseIcon } from "./Icons";

const ImagePreview = ({
  src,
  alt = "",
  className = "w-10 h-10",
}) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    if (open) window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [open]);

  if (!src) {
    return (
      <span className="text-gray-400 text-xs">
        No image
      </span>
    );
  }

  return (
    <>
      {/* Thumbnail */}
      <img
        src={src}
        alt={alt}
        className={`${className} object-cover rounded-lg cursor-pointer hover:opacity-80 transition`}
        onClick={() => setOpen(true)}
      />

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center"
          onClick={() => setOpen(false)}
        >
          {/* Close */}
          <button
            onClick={() => setOpen(false)}
            className="absolute top-6 right-6 p-2 rounded-full bg-white/90 hover:bg-white transition cursor-pointer"
          >
            <CloseIcon className="w-6 h-6 text-gray-800" />
          </button>

          {/* Image */}
          <img
            src={src}
            alt={alt}
            onClick={(e) => e.stopPropagation()}
            className="max-w-[90vw] max-h-[90vh] rounded-xl shadow-xl object-contain"
          />
        </div>
      )}
    </>
  );
};

export default ImagePreview;
