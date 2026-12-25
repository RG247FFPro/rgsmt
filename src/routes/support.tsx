import { createFileRoute } from "@tanstack/react-router";

import { PageIntro } from "@/components/site/PageIntro";
import { RequestForm } from "@/components/site/RequestForm";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const TITLE = "Support — RGsmT Hosting";
const DESCRIPTION =
  "Get help from RGsmT Hosting with your Minecraft server or VPS. Send a message and we will reply by email.";

export const Route = createFileRoute("/support")({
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
  component: SupportPage,
});

const FAQ = [
  {
    q: "How do I order a server?",
    a: "Open the Minecraft Server or VPS Hosting page, pick a plan and send the order form. We then contact you by email to finish the setup.",
  },
  {
    q: "Which Minecraft editions can I run?",
    a: "Both Java and Bedrock. Tell us the edition and version you want in your order and we set it up that way.",
  },
  {
    q: "Can I use mods and plugins?",
    a: "Yes. Paper, Spigot, Forge, Fabric and modpacks all work. Pick a plan with enough RAM for the pack you want.",
  },
  {
    q: "I'm not sure which plan I need.",
    a: "Send us a message below with how many players you expect and what you want to run, and we will suggest one.",
  },
];

function SupportPage() {
  return (
    <>
      <PageIntro eyebrow="Support" title="Stuck? We're here to help">
        Ask a question, report a problem or get advice on which plan to choose.
      </PageIntro>
      <div className="mx-auto grid max-w-6xl gap-8 px-4 lg:grid-cols-2">
        <section aria-label="Contact support">
          <RequestForm kind="support" />
        </section>
        <section className="panel p-6 sm:p-8">
          <h2 className="text-2xl font-bold">Common questions</h2>
          <Accordion type="single" collapsible className="mt-3">
            {FAQ.map((item) => (
              <AccordionItem key={item.q} value={item.q}>
                <AccordionTrigger className="text-left text-base">{item.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      </div>
    </>
  );
}
