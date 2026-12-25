import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { formatPrice, SERVICES, type ServiceId } from "@/lib/plans";
import { cn } from "@/lib/utils";

export function PlanGrid({ service }: { service: ServiceId }) {
  const { plans } = SERVICES[service];
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {plans.map((plan) => (
        <article
          key={plan.id}
          className={cn(
            "panel relative flex flex-col p-6",
            plan.popular && "border-primary shadow-glow",
          )}
        >
          {plan.popular && (
            <span className="absolute -top-3 left-6 rounded-sm bg-primary px-2.5 py-0.5 text-xs font-bold tracking-wide text-primary-foreground uppercase">
              Most popular
            </span>
          )}
          <h3 className="text-2xl font-bold">{plan.name}</h3>
          <p className="mt-1 min-h-10 text-sm text-muted-foreground">{plan.tagline}</p>
          <p className="mt-4 flex items-baseline gap-1">
            <span className="font-display text-4xl font-bold text-primary">
              {formatPrice(plan.price)}
            </span>
            <span className="text-sm text-muted-foreground">/month</span>
          </p>
          <ul className="mt-5 flex-1 space-y-2.5 text-sm">
            {plan.specs.map((spec) => (
              <li key={spec} className="flex items-start gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>{spec}</span>
              </li>
            ))}
          </ul>
          <Button asChild className="block-btn mt-6 w-full font-semibold">
            <Link to="/order" search={{ service, plan: plan.id }}>
              Order {plan.name}
            </Link>
          </Button>
        </article>
      ))}
    </div>
  );
}
