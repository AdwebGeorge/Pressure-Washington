import Link from "next/link";
import Icon from "./Icon";
import { smsHref, telHref } from "@/lib/site";

// Fixed bottom bar on phones: call, text, or start the quote form.
export default function MobileActionBar() {
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_1fr_1.6fr] border-t border-line bg-base md:hidden"
    >
      <a href={telHref} className="flex h-[4.25rem] flex-col items-center justify-center gap-0.5 text-[0.8rem] font-semibold text-snow">
        <Icon name="phone" className="size-6" />
        Call
      </a>
      <a href={smsHref} className="flex h-[4.25rem] flex-col items-center justify-center gap-0.5 border-l border-line text-[0.8rem] font-semibold text-snow">
        <Icon name="message" className="size-6" />
        Text
      </a>
      <Link href="/get-your-price" className="m-2 flex items-center justify-center rounded-md bg-accent text-base font-semibold text-white">
        Get your price
      </Link>
    </nav>
  );
}
