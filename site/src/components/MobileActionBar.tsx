import Link from "next/link";
import Icon from "./Icon";
import { smsHref, telHref } from "@/lib/site";

// Fixed bottom bar on phones: call, text, or start the quote form.
export default function MobileActionBar() {
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_1fr_1.6fr] border-t border-line bg-white md:hidden"
    >
      <a href={telHref} className="flex h-[4.25rem] flex-col items-center justify-center gap-0.5 text-[0.8rem] font-semibold text-navy">
        <Icon name="phone" className="size-6" />
        Call
      </a>
      <a href={smsHref} className="flex h-[4.25rem] flex-col items-center justify-center gap-0.5 border-l border-line text-[0.8rem] font-semibold text-navy">
        <Icon name="message" className="size-6" />
        Text
      </a>
      <Link href="/get-your-price" className="btn btn-primary m-2 mb-3 min-h-0 px-2">
        Get your price
      </Link>
    </nav>
  );
}
