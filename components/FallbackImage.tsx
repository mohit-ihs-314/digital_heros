
"use client";

import { useState } from "react";

type FallbackImageProps = {
  src: string;
  fallback: string;
  alt: string;
  className?: string;
  loading?: "lazy" | "eager";
  fetchPriority?: "high" | "low" | "auto";
};

export default function FallbackImage({
  src,
  fallback,
  alt,
  className = "",
  loading = "lazy",
  fetchPriority,
}: FallbackImageProps) {
  const [imageSrc, setImageSrc] = useState(src);

  return (
    <img
      src={imageSrc}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      onError={() => {
        if (imageSrc !== fallback) {
          setImageSrc(fallback);
        }
      }}
      className={className}
    />
  );
}
