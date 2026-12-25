import { Link } from "@tanstack/react-router";

import { BrandMark } from "./SiteHeader";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t-2 border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <BrandMark className="size-9 rounded-sm" />
          <div>
            <p className="font-display text-lg font-bold">RGsmT Hosting</p>
            <p className="text-sm text-muted-foreground">Minecraft servers and VPS hosting.</p>
          </div>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm" aria-label="Footer">
          <Link to="/minecraft" className="text-muted-foreground hover:text-primary">
            Minecraft Server
          </Link>
          <Link to="/vps" className="text-muted-foreground hover:text-primary">
            VPS Hosting
          </Link>
          <Link to="/support" className="text-muted-foreground hover:text-primary">
            Support
          </Link>
          <Link to="/order" className="text-muted-foreground hover:text-primary">
            Order
          </Link>
        </nav>
      </div>
      <p className="border-t border-border px-4 py-4 text-center text-xs text-muted-foreground">
        RGsmT Hosting is not affiliated with Mojang or Microsoft.
      </p>
    </footer>
  );
}
