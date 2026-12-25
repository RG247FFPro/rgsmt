import { Link } from "@tanstack/react-router";
import { ChevronDown, Headset, Pickaxe, Server } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const SERVICE_LINKS = [
  { to: "/minecraft", label: "Minecraft Server", hint: "Java & Bedrock worlds", icon: Pickaxe },
  { to: "/vps", label: "VPS Hosting", hint: "Root access machines", icon: Server },
  { to: "/support", label: "Support", hint: "Ask us anything", icon: Headset },
] as const;

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true" className={className}>
      <rect width="16" height="16" fill="var(--dirt)" />
      <rect width="16" height="5" fill="var(--primary)" />
      <rect x="0" y="5" width="3" height="2" fill="var(--primary)" />
      <rect x="6" y="5" width="4" height="1" fill="var(--primary)" />
      <rect x="12" y="5" width="3" height="2" fill="var(--primary)" />
      <rect x="3" y="9" width="2" height="2" fill="oklch(0 0 0 / 25%)" />
      <rect x="10" y="11" width="3" height="2" fill="oklch(0 0 0 / 25%)" />
    </svg>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-border bg-background/75 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4">
        <Link to="/" className="flex min-w-0 items-center gap-2" aria-label="RGsmT Hosting home">
          <BrandMark className="size-8 shrink-0 rounded-sm" />
          <span className="truncate font-display text-lg font-bold text-foreground sm:text-xl">
            RGsmT<span className="text-primary"> Hosting</span>
          </span>
        </Link>

        <nav className="flex shrink-0 items-center gap-1 sm:gap-2" aria-label="Main">
          <Button asChild variant="ghost" className="hidden sm:inline-flex">
            <Link to="/">Home</Link>
          </Button>
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" className="group border-2 border-border px-3">
                Services
                <ChevronDown className="transition-transform group-data-[state=open]:rotate-180" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" sideOffset={10} className="w-64 border-2 p-2">
              {SERVICE_LINKS.map(({ to, label, hint, icon: Icon }) => (
                <DropdownMenuItem key={to} asChild className="cursor-pointer gap-3 rounded-sm p-2.5">
                  <Link to={to}>
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-sm bg-primary/15 text-primary">
                      <Icon className="size-5" />
                    </span>
                    <span className="flex min-w-0 flex-col">
                      <span className="font-semibold text-foreground">{label}</span>
                      <span className="text-xs text-muted-foreground">{hint}</span>
                    </span>
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <Button asChild className="block-btn px-3 font-semibold sm:px-4">
            <Link to="/order">Order</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
