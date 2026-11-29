import Image from "next/image";
import type { StageImage as StageImageData } from "@/components/data/projects-data";

const SIZES: Record<StageImageData["kind"], string> = {
  shot: "(max-width: 960px) 30vw, 160px",
  watch: "(max-width: 960px) 24vw, 140px",
  mac: "(max-width: 960px) 64vw, 540px",
  web: "(max-width: 960px) 84vw, 360px",
};

// One positioned image on a project stage: phone shot, watch, Mac window or website capture.
export function StageImage({ image }: { image: StageImageData }) {
  const img = (
    <Image
      src={image.src}
      width={image.width}
      height={image.height}
      alt={image.alt}
      sizes={SIZES[image.kind]}
      className={image.kind === "web" ? "web" : undefined}
      style={image.kind === "web" ? image.style : undefined}
    />
  );
  if (image.kind === "web") return img;
  return (
    <div className={image.kind} style={image.style}>
      {img}
    </div>
  );
}
