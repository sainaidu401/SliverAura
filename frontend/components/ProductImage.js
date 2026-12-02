"use client";
import { useState } from "react";

// Shows the image, or a soft silver placeholder if the file is missing.
export default function ProductImage({ src, alt, className = "" }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed)
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-silver-100 to-silver-300 font-serif text-silver-500 ${className}`}>
        {alt}
      </div>
    );
  return <img src={src} alt={alt} onError={() => setFailed(true)} className={`object-cover ${className}`} />;
}
