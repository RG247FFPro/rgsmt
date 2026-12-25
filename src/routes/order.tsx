import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { PageIntro } from "@/components/site/PageIntro";
import { RequestForm } from "@/components/site/RequestForm";
import { defaultPlanId, findPlan, isServiceId } from "@/lib/plans";

const TITLE = "Order a Server — RGsmT Hosting";
const DESCRIPTION =
  "Order a Minecraft server or VPS from RGsmT Hosting. Choose your plan and send your details.";

export const Route = createFileRoute("/order")({
  validateSearch: z.object({
    service: z.string().optional(),
    plan: z.string().optional(),
  }),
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
  component: OrderPage,
});

function OrderPage() {
  const search = Route.useSearch();
  const service = isServiceId(search.service) ? search.service : "minecraft";
  const plan = findPlan(service, search.plan)?.id ?? defaultPlanId(service);

  return (
    <>
      <PageIntro eyebrow="Order" title="Let's get you online">
        Choose your plan and tell us how to reach you. We will contact you to finish the setup.
      </PageIntro>
      <section className="mx-auto max-w-2xl px-4" aria-label="Order form">
        <RequestForm
          key={`${service}-${plan}`}
          kind="order"
          initialService={service}
          initialPlan={plan}
        />
      </section>
    </>
  );
}
