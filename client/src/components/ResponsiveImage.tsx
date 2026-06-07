import { useEffect, useState } from "react";

type Source = { media?: string; type?: string; srcSet: string; sizes?: string };

interface Props {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sources?: Source[];
  srcSet?: string;
  sizes?: string;
  lowQualitySrc?: string;
}

export default function ResponsiveImage({
  src,
  alt,
  className = "",
  priority = false,
  sources,
  srcSet,
  sizes,
  lowQualitySrc,
}: Props) {
  const [loaded, setLoaded] = useState(false);
  const [autoSizes, setAutoSizes] = useState("100vw");

  const connection =
    (typeof navigator !== "undefined" && (navigator as any).connection) || null;
  const saveData = !!(connection && connection.saveData);
  const effectiveType = connection?.effectiveType || "";
  const slowNetwork =
    saveData || /2g/.test(effectiveType) || /slow-2g/.test(effectiveType);

  const chosenSrc = slowNetwork && lowQualitySrc ? lowQualitySrc : src;

  useEffect(() => {
    const updateSizes = () => {
      if (typeof window === "undefined") return;
      setAutoSizes(window.innerWidth < 640 ? "100vw" : "50vw");
    };

    updateSizes();
    window.addEventListener("resize", updateSizes);
    return () => window.removeEventListener("resize", updateSizes);
  }, []);

  useEffect(() => {
    if (!priority) return;
    try {
      const link = document.createElement("link");
      link.rel = "preload";
      link.as = "image";
      link.href = chosenSrc;
      document.head.appendChild(link);
      return () => {
        document.head.removeChild(link);
      };
    } catch (e) {
      console.error("ResponsiveImage preload failed:", e);
    }
  }, [priority, chosenSrc]);

  const loadingAttr = priority ? "eager" : "lazy";
  const effectiveSizes = sizes ?? autoSizes;

  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="relative w-full h-full">
        <div
          aria-hidden
          className={`absolute inset-0 transition-opacity duration-500 ${loaded ? "opacity-0" : "opacity-100"}`}
        >
          <div className="w-full h-full bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 animate-pulse" />
        </div>

        <picture>
          {sources &&
            sources.map((s, i) => (
              <source
                key={i}
                media={s.media}
                type={s.type}
                srcSet={s.srcSet}
                sizes={s.sizes}
              />
            ))}
          <img
            src={chosenSrc}
            srcSet={srcSet}
            sizes={effectiveSizes}
            loading={loadingAttr as any}
            decoding="async"
            alt={alt}
            onLoad={() => setLoaded(true)}
            className={`absolute inset-0 w-full h-full object-cover block ${loaded ? "opacity-100" : "opacity-0"} transition-opacity duration-300`}
          />
        </picture>
      </div>
    </div>
  );
}
