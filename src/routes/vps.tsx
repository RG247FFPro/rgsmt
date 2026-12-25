import { createFileRoute } from "@tanstack/react-router";
import { Cpu, Gauge, HardDrive, KeyRound, Network, ShieldCheck } from "lucide-react";

import { FeatureGrid, PageIntro } from "@/components/site/PageIntro";
import { PlanGrid } from "@/components/site/PlanGrid";

const TITLE = "VPS Hosting — RGsmT Hosting";
const DESCRIPTION =
  "VPS hosting plans from RGsmT Hosting with full root access, NVMe storage and dedicated resources.";

export const Route = createFileRoute("/vps")({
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
  component: VpsPage,
});

const FEATURES = [
  { icon: <KeyRound />, title: "Full root access", text: "Install and configure anything, exactly how you want it." },
  { icon: <HardDrive />, title: "NVMe storage", text: "Fast disks for databases, builds and game panels." },
  { icon: <Cpu />, title: "Dedicated resources", text: "The cores and memory on your plan are yours alone." },
  { icon: <Network />, title: "Your own IPv4", text: "Every machine comes with its own address." },
  { icon: <ShieldCheck />, title: "DDoS protection", text: "Attacks are filtered before they reach your machine." },
  { icon: <Gauge />, title: "Your choice of Linux", text: "Tell us which system you want when you order." },
];

function VpsPage() {
  return (
    <>
      <PageIntro eyebrow="VPS Hosting" title="Your own machine in the cloud">
        Host bots, websites, game panels or whole networks on a VPS you control from top to bottom.
      </PageIntro>
      <section className="mx-auto max-w-6xl px-4" aria-label="VPS hosting plans">
        <PlanGrid service="vps" />
      </section>
      <section className="mx-auto max-w-6xl px-4 pt-20">
        <h2 className="text-center text-3xl font-bold sm:text-4xl">Included with every VPS</h2>
        <div className="mt-10">
          <FeatureGrid items={FEATURES} />
        </div>
      </section>
    </>
  );
}
