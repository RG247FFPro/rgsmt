import { createFileRoute } from "@tanstack/react-router";

import { PageIntro } from "@/components/site/PageIntro";
import { RequestForm } from "@/components/site/RequestForm";
import { Button } from "@/components/ui/button";
import { DISCORD_URL } from "@/lib/site";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const TITLE = "Support — RGsmT Hosting";
const DESCRIPTION =
  "Get help from RGsmT Hosting with your Minecraft server or VPS. Chat with us on Discord or send a message and we will reply by email.";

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
    a: "Ask us on Discord or send a message below with how many players you expect and what you want to run, and we will suggest one.",
  },
];

function DiscordIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z" />
    </svg>
  );
}

function SupportPage() {
  return (
    <>
      <PageIntro eyebrow="Support" title="Stuck? We're here to help">
        Ask a question, report a problem or get advice on which plan to choose.
      </PageIntro>
      <section
        aria-label="Discord support"
        className="mx-auto mb-8 max-w-6xl px-4"
      >
        <div className="panel flex flex-col gap-5 border-discord/60 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex min-w-0 items-center gap-4">
            <span className="flex size-14 shrink-0 items-center justify-center rounded-sm bg-discord text-white">
              <DiscordIcon className="size-8" />
            </span>
            <div className="min-w-0">
              <h2 className="text-2xl font-bold">Get help on Discord</h2>
              <p className="mt-1 text-muted-foreground">
                Join our Discord server and open a ticket — the fastest way to reach us.
              </p>
            </div>
          </div>
          <Button asChild size="lg" className="shrink-0 bg-discord font-semibold text-white hover:bg-discord/85">
            <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer">
              <DiscordIcon className="size-5" />
              Join our Discord
            </a>
          </Button>
        </div>
      </section>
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
