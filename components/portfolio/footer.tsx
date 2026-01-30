import Image from "next/image";
import { logos } from "@/lib/logos";

export function Footer() {
  return (
    <footer className="py-8 border-t border-border">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
          <div className="flex items-center gap-3">
            <Image
              src={logos.main}
              alt="Shiva Prasad"
              width={28}
              height={28}
              className="rounded-lg shrink-0"
            />
            <p className="text-sm text-muted-foreground">
              Designed & Built by{" "}
              <span className="text-primary font-medium">Shiva Prasad</span>
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="opacity-80 hover:opacity-100 transition-opacity"
              aria-label="Download on the App Store"
            >
              <Image
                src={logos.appStore}
                alt="Download on the App Store"
                width={120}
                height={40}
                className="h-10 w-auto"
              />
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="opacity-80 hover:opacity-100 transition-opacity"
              aria-label="Get it on Google Play"
            >
              <Image
                src={logos.playStore}
                alt="Get it on Google Play"
                width={135}
                height={40}
                className="h-10 w-auto"
              />
            </a>
          </div>
          <p className="text-sm text-muted-foreground order-last md:order-none">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
