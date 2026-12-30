import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

/** Official DP Institute logo (public/images/dp-logo.jpg). It has a white background, so on dark areas it sits on a white chip. */
export function Logo({ onDark = false, size = 64 }: { onDark?: boolean; size?: number }) {
  return (
    <Link
      href="/"
      className={`inline-flex shrink-0 items-center ${onDark ? "rounded-2xl bg-white p-1.5" : ""}`}
      aria-label={`${site.name} home`}
    >
      <Image
        src="/images/dp-logo.jpg"
        alt={`${site.name} logo`}
        width={size}
        height={size}
        priority
        className="object-contain"
        style={{ width: size, height: size }}
      />
    </Link>
  );
}
