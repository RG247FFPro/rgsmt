import { createFileRoute } from "@tanstack/react-router";
import { Boxes, Gauge, Puzzle, ShieldCheck, Terminal, Users } from "lucide-react";

import { FeatureGrid, PageIntro } from "@/components/site/PageIntro";
import { PlanGrid } from "@/components/site/PlanGrid";

const TITLE = "Minecraft Server Hosting — RGsmT Hosting";
const DESCRIPTION =
  "Minecraft server plans from RGsmT Hosting for Java and Bedrock, from small friend worlds to big modded networks.";

export const Route = createFileRoute("/minecraft")({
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
  component: MinecraftPage,
});

const FEATURES = [
  { icon: <Boxes />, title: "Java and Bedrock", text: "Run either edition, on the game version you choose." },
  { icon: <Puzzle />, title: "Mods and plugins", text: "Paper, Spigot, Forge, Fabric and full modpacks." },
  { icon: <Terminal />, title: "Live console", text: "Run commands, edit files and restart whenever you like." },
  { icon: <Gauge />, title: "NVMe storage", text: "Quick world loads and smooth chunk saving." },
  { icon: <ShieldCheck />, title: "DDoS protection", text: "Attacks are filtered before they reach your server." },
  { icon: <Users />, title: "Room to grow", text: "Move up a plan when your community gets bigger." },
];

function MinecraftPage() {
  return (
    <>
      <PageIntro eyebrow="Minecraft Server" title="A server for every kind of world">
        From a quiet survival world with friends to a busy modded network, pick the block that
        matches your size.
      </PageIntro>
      <section className="mx-auto max-w-6xl px-4" aria-label="Minecraft server plans">
        <PlanGrid service="minecraft" />
      </section>
      <section className="mx-auto max-w-6xl px-4 pt-20">
        <h2 className="text-center text-3xl font-bold sm:text-4xl">Included with every server</h2>
        <div className="mt-10">
          <FeatureGrid items={FEATURES} />
        </div>
      </section>
    </>
  );
}
