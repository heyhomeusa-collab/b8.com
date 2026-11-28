"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";

export function AssetImage({
  src, alt, fallback, sizes, className, eager = false,
}: {
  src: string;
  alt: string;
  fallback: ReactNode;
  sizes: string;
  className?: string;
  eager?: boolean;
}) {
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");

  return (
    <>
      {status !== "ready" && fallback}
      {status !== "failed" && (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          className={className}
          style={{ visibility: status === "ready" ? "visible" : "hidden" }}
          onLoad={() => setStatus("ready")}
          onError={() => setStatus("failed")}
        />
      )}
    </>
  );
}
