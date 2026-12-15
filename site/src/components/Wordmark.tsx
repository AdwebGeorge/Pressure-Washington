import Image from "next/image";

// Logo lockup: the colonial figure with the name set in the same slab lettering as the logo files.
// Cream on the dark ground everywhere.
export default function Wordmark({ inverse = false, withSlogan = true }: { inverse?: boolean; withSlogan?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <Image
        src={"/brand/mark-white.png"}
        alt=""
        width={918}
        height={900}
        sizes="96px"
        loading="eager"
        className="h-14 w-auto lg:h-[4.25rem]"
      />
      <span className="flex flex-col leading-none">
        <span className={`whitespace-nowrap font-display text-[1.02rem] font-bold tracking-[0.03em] sm:text-[1.22rem] ${inverse ? "text-white" : "text-snow"}`}>
          PRESSURE WASHINGTON
        </span>
        {withSlogan ? (
          <span className={`tagline mt-1.5 text-[0.56rem] sm:text-[0.64rem] ${inverse ? "text-white/85" : "text-snow"}`}>The Wright Way to Wash</span>
        ) : null}
      </span>
    </span>
  );
}
