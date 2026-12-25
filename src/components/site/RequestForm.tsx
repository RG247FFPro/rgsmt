import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { defaultPlanId, findPlan, formatPrice, SERVICES, type ServiceId } from "@/lib/plans";
import { requestSchema } from "@/lib/request-schema";
import { submitRequest } from "@/lib/requests.functions";

type Props =
  | { kind: "support" }
  | { kind: "order"; initialService: ServiceId; initialPlan: string };

type Errors = Partial<Record<"name" | "email" | "discord" | "plan" | "message", string>>;

export function RequestForm(props: Props) {
  const isOrder = props.kind === "order";
  const [service, setService] = useState<ServiceId>(isOrder ? props.initialService : "minecraft");
  const [plan, setPlan] = useState<string>(isOrder ? props.initialPlan : "");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [discord, setDiscord] = useState("");
  const [message, setMessage] = useState("");
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Errors>({});

  const send = useServerFn(submitRequest);
  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (result) => {
      if (!result.ok) toast.error(result.error ?? "Something went wrong. Please try again.");
    },
    onError: () => toast.error("We couldn't send that. Check your connection and try again."),
  });
  const sent = mutation.data?.ok === true;
  const chosen = isOrder ? findPlan(service, plan) : undefined;

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (mutation.isPending) return;
    const parsed = requestSchema.safeParse({
      kind: props.kind,
      name,
      email,
      message,
      ...(discord.trim() ? { discord } : {}),
      ...(isOrder ? { service, ...(plan ? { plan } : {}) } : {}),
      ...(trap ? { trap } : {}),
    });
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (
          (key === "name" || key === "email" || key === "discord" || key === "plan" || key === "message") &&
          !next[key]
        ) {
          next[key] = issue.message;
        }
      }
      setErrors(next);
      const first = (["plan", "name", "email", "message"] as const).find((key) => next[key]);
      toast.error(first ? (next[first] ?? "Please check the form") : "Please check the form");
      if (first) document.getElementById(first)?.focus();
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  }

  if (sent) {
    return (
      <div className="panel p-8 text-center" role="status">
        <CheckCircle2 className="mx-auto size-14 text-primary" />
        <h2 className="mt-4 text-3xl font-bold">
          {isOrder ? "Order request sent!" : "Message sent!"}
        </h2>
        <p className="mt-3 text-muted-foreground">
          {isOrder
            ? `Thanks, ${name.trim()}. We have your request${chosen ? ` for the ${chosen.name} plan` : ""} and will contact you at ${email.trim()} to finish setting it up.`
            : `Thanks, ${name.trim()}. We have your message and will reply to ${email.trim()}.`}
        </p>
        <Button variant="secondary" className="mt-6 border-2 border-border" onClick={() => {
          mutation.reset();
          setMessage("");
        }}>
          Send another
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="panel space-y-5 p-6 sm:p-8">
      {isOrder && (
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="service">Service</Label>
            <Select
              value={service}
              onValueChange={(value) => {
                const next: ServiceId = value === "vps" ? "vps" : "minecraft";
                setService(next);
                setPlan(defaultPlanId(next));
              }}
            >
              <SelectTrigger id="service" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="minecraft">Minecraft Server</SelectItem>
                <SelectItem value="vps">VPS Hosting</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="plan">Plan</Label>
            <Select value={plan} onValueChange={setPlan}>
              <SelectTrigger id="plan" className="w-full" aria-invalid={!!errors.plan}>
                <SelectValue placeholder="Choose a plan" />
              </SelectTrigger>
              <SelectContent>
                {SERVICES[service].plans.map((item) => (
                  <SelectItem key={item.id} value={item.id}>
                    {item.name} — {formatPrice(item.price)}/month
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.plan && <p className="text-sm text-destructive">{errors.plan}</p>}
          </div>
          {chosen && (
            <p className="rounded-sm border-2 border-primary/40 bg-primary/10 p-3 text-sm sm:col-span-2">
              <span className="font-semibold text-primary">
                {chosen.name} · {formatPrice(chosen.price)}/month
              </span>
              <span className="text-muted-foreground"> — {chosen.specs.join(" · ")}</span>
            </p>
          )}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Your name</Label>
          <Input id="name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={100} aria-invalid={!!errors.name} />
          {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" maxLength={200} aria-invalid={!!errors.email} />
          {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="discord">Discord username (optional)</Label>
        <Input id="discord" value={discord} onChange={(e) => setDiscord(e.target.value)} maxLength={60} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">{isOrder ? "Anything we should know? (optional)" : "How can we help?"}</Label>
        <Textarea
          id="message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          maxLength={2000}
          aria-invalid={!!errors.message}
          placeholder={isOrder ? "Server version, modpack, operating system…" : "Describe your question or problem"}
        />
        {errors.message && <p className="text-sm text-destructive">{errors.message}</p>}
      </div>

      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
        </label>
      </div>

      <Button type="submit" size="lg" disabled={mutation.isPending} className="block-btn w-full font-semibold">
        {mutation.isPending && <Loader2 className="animate-spin" />}
        {mutation.isPending ? "Sending…" : isOrder ? "Send order request" : "Send message"}
      </Button>
    </form>
  );
}
