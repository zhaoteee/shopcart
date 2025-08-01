import { cn } from "@/lib/utils";
import Link from "next/link";

export default function Logo({ className }: { className?: string }) {
  return (
    <Link href="/">
      <h2
        className={cn(
          "text-shop_dark_green hover:text-shop_light_green hoverEffecct group font-sans text-2xl font-black tracking-wider uppercase",
          className
        )}
      >
        SHOPCAR
        <span className="text-shop_light_green group-hover:text-shop_dark_green hoverEffect">
          T
        </span>
      </h2>
    </Link>
  );
}
