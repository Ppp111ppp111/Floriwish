import { getChromaticAberrationColor } from "@/components/(frontend)/category/utils/getChromaticAberrationColor";

export default function ContentGalleryTag(tag: {
  label: string;
  color: string;
}) {
  return (
    <div
      className="absolute top-4 left-0 py-1 px-2 sm:px-3 !pr-3.5 rounded-r-full text-sm sm:text-base"
      style={{
        background: tag.color,
        color: getChromaticAberrationColor(tag.color)
      }}
    >
      {tag.label}
    </div>
  );
}
