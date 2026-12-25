import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Cpu, Gauge, Headset, Pickaxe, Puzzle, Server, ShieldCheck, Terminal } from "lucide-react";

import { FeatureGrid } from "@/components/site/PageIntro";
import { Button } from "@/components/ui/button";
import { formatPrice, SERVICES } from "@/lib/plans";

const TITLE = "RGsmT Hosting — Minecraft Server & VPS Hosting";
const DESCRIPTION =
  "Minecraft server hosting and VPS hosting from RGsmT Hosting. Pick a plan, send your order and get your world online.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const FEATURES = [
  { icon: <Gauge />, title: "Fast NVMe storage", text: "Worlds load quickly and chunks save without lag spikes." },
  { icon: <ShieldCheck />, title: "DDoS protection", text: "Your server stays reachable when someone tries to knock it offline." },
  { icon: <Puzzle />, title: "Mods and plugins", text: "Paper, Spigot, Forge, Fabric and modpacks are all welcome." },
  { icon: <Terminal />, title: "Full control", text: "Console, files and settings are yours to change any time." },
  { icon: <Cpu />, title: "Dedicated resources", text: "The RAM and CPU on your plan are reserved for you." },
  { icon: <Headset />, title: "Real support", text: "Stuck on something? Send us a message and a person answers." },
];

const STEPS = [
  { title: "Pick a plan", text: "Choose the Minecraft or VPS plan that fits what you want to run." },
  { title: "Send your order", text: "Tell us your name, email and anything special you need." },
  { title: "Start playing", text: "We contact you, set everything up and hand over the keys." },
];

function Index() {
  const minecraftFrom = Math.min(...SERVICES.minecraft.plans.map((p) => p.price));
  const vpsFrom = Math.min(...SERVICES.vps.plans.map((p) => p.price));

  return (
    <>
      <section className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-4xl flex-col items-center justify-center px-4 py-16 text-center">
        <p className="rounded-sm border-2 border-border bg-card/70 px-3 py-1 text-xs font-semibold tracking-widest text-diamond uppercase backdrop-blur-sm">
          Minecraft servers · VPS hosting
        </p>
        <h1 className="text-shadow-block mt-6 text-[2.6rem] leading-[1.05] font-bold text-balance sm:text-7xl">
          Build your world. <span className="block text-primary">We keep it online.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-pretty text-muted-foreground sm:text-xl">
          RGsmT Hosting runs Minecraft servers and VPS machines for players, communities and
          builders of every size.
        </p>
        <div className="mt-9 flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
          <Button asChild size="lg" className="block-btn h-12 px-7 text-base font-semibold">
            <Link to="/minecraft">
              <Pickaxe /> Minecraft Server
            </Link>
          </Button>
          <Button asChild size="lg" variant="secondary" className="h-12 border-2 border-border px-7 text-base font-semibold">
            <Link to="/vps">
              <Server /> VPS Hosting
            </Link>
          </Button>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-center text-3xl font-bold sm:text-4xl">What do you want to run?</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Link to="/minecraft" className="panel group block p-8 transition-colors hover:border-primary">
            <span className="flex size-14 items-center justify-center rounded-sm bg-primary/15 text-primary">
              <Pickaxe className="size-8" />
            </span>
            <h3 className="mt-5 text-3xl font-bold">Minecraft Server</h3>
            <p className="mt-2 text-muted-foreground">
              Java or Bedrock, vanilla or heavily modded. A home for you and your friends that never
              sleeps.
            </p>
            <p className="mt-5 flex items-center justify-between gap-3">
              <span className="text-sm text-muted-foreground">
                From <span className="font-display text-2xl font-bold text-primary">{formatPrice(minecraftFrom)}</span>
                /month
              </span>
              <span className="flex items-center gap-1 font-semibold text-primary">
                See plans <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </p>
          </Link>
          <Link to="/vps" className="panel group block p-8 transition-colors hover:border-diamond">
            <span className="flex size-14 items-center justify-center rounded-sm bg-diamond/15 text-diamond">
              <Server className="size-8" />
            </span>
            <h3 className="mt-5 text-3xl font-bold">VPS Hosting</h3>
            <p className="mt-2 text-muted-foreground">
              Your own machine with full root access for bots, websites, panels and anything else you
              build.
            </p>
            <p className="mt-5 flex items-center justify-between gap-3">
              <span className="text-sm text-muted-foreground">
                From <span className="font-display text-2xl font-bold text-diamond">{formatPrice(vpsFrom)}</span>
                /month
              </span>
              <span className="flex items-center gap-1 font-semibold text-diamond">
                See plans <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </p>
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-center text-3xl font-bold sm:text-4xl">Why RGsmT Hosting</h2>
        <div className="mt-10">
          <FeatureGrid items={FEATURES} />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-center text-3xl font-bold sm:text-4xl">Online in three steps</h2>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <li key={step.title} className="panel p-6">
              <span className="font-display text-5xl font-bold text-gold">{index + 1}</span>
              <h3 className="mt-2 text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12">
        <div className="panel border-primary p-8 text-center shadow-glow sm:p-12">
          <h2 className="text-3xl font-bold sm:text-4xl">Ready to start your server?</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Send an order request and we will get in touch to set everything up.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-4 sm:flex-row">
            <Button asChild size="lg" className="block-btn h-12 px-7 text-base font-semibold">
              <Link to="/order">Order now</Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="h-12 border-2 border-border px-7 text-base font-semibold">
              <Link to="/support">Talk to support</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
