import Image from "next/image";
// Original supplied logo, cropped of margins only. The artwork has a white background,
// so on dark surfaces it sits on a white plate rather than being recoloured or altered.
export default function Logo({ plate = true, height = 44, priority = false }: { plate?: boolean; height?: number; priority?: boolean }) {
  const w = Math.round(height * (1032 / 382));
  return (
    <span className={plate ? "inline-flex bg-white px-2 py-1 rounded-sm" : "inline-flex"}>
      <Image src="/brand/sgya-logo.png" alt="SGYA Solution Private Limited" width={w} height={height} priority={priority} sizes={`${w}px`} style={{ height, width: "auto" }} />
    </span>
  );
}
