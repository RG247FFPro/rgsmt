import { notifyOwner } from "@lovable.dev/email-js";

import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { findPlan, formatPrice, SERVICES } from "./plans";
import type { RequestInput } from "./request-schema";

export async function saveRequest(input: RequestInput): Promise<{ ok: boolean; error?: string }> {
  let planLabel: string | null = null;
  if (input.kind === "order") {
    const plan = input.service ? findPlan(input.service, input.plan) : undefined;
    if (!input.service || !plan) return { ok: false, error: "That plan is no longer available." };
    planLabel = `${plan.name} (${formatPrice(plan.price)}/month)`;
  }
  const serviceName = input.service ? SERVICES[input.service].name : null;

  const id = crypto.randomUUID();
  const { error } = await supabaseAdmin.from("customer_requests").insert({
    id,
    kind: input.kind,
    name: input.name,
    email: input.email,
    discord: input.discord || null,
    service: serviceName,
    plan: planLabel,
    message: input.message,
  });
  if (error) {
    console.error("customer_requests insert failed", error.message);
    return { ok: false, error: "We couldn't save your request. Please try again." };
  }
  if (input.trap) return { ok: true }; // a bot: stored, not emailed

  const lines = [
    `Name: ${input.name}`,
    `Email: ${input.email}`,
    input.discord ? `Discord: ${input.discord}` : null,
    serviceName ? `Service: ${serviceName}` : null,
    planLabel ? `Plan: ${planLabel}` : null,
    "",
    input.message || "(no message)",
  ].filter((line): line is string => line !== null);

  const result = await notifyOwner(
    {
      subject: input.kind === "order" ? "New order request" : "New support message",
      text: lines.join("\n"),
      replyTo: input.email,
    },
    { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `request-${id}` },
  );
  console.log("owner notification", JSON.stringify(result));
  return { ok: true };
}
