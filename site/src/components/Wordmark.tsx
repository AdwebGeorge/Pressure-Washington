import Image from "next/image";

// The colonial figure beside the name, set in the site's display face.
export default function Wordmark({ inverse = false }: { inverse?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <Image src={inverse ? "/brand/mark-white.png" : "/brand/mark-navy.png"} alt="" width={918} height={900} sizes="64px" loading="eager" className="h-[3.125rem] w-auto" />
      <span className={`whitespace-nowrap font-display max-[359px]:hidden text-[1.05rem] leading-none sm:text-[1.25rem] ${inverse ? "text-white" : "text-navy"}`}>Pressure Washington</span>
    </span>
  );
}
