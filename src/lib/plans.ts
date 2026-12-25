export type ServiceId = "minecraft" | "vps";

export type Plan = {
  id: string;
  name: string;
  /** Price per month in Indian rupees */
  price: number;
  tagline: string;
  specs: string[];
  popular?: boolean;
};

export type Service = {
  id: ServiceId;
  name: string;
  plans: Plan[];
};

/** The plan the order form starts on, so an order can always be sent */
export function defaultPlanId(service: ServiceId): string {
  const plans = SERVICES[service].plans;
  return (plans.find((plan) => plan.popular) ?? plans[0])?.id ?? "";
}

export const SERVICES: Record<ServiceId, Service> = {
  minecraft: {
    id: "minecraft",
    name: "Minecraft Server",
    plans: [
      {
        id: "dirt",
        name: "Dirt",
        price: 99,
        tagline: "A small world for you and a few friends",
        specs: ["2 GB RAM", "1 vCPU core", "15 GB NVMe storage", "Up to 10 players", "Java or Bedrock"],
      },
      {
        id: "iron",
        name: "Iron",
        price: 199,
        tagline: "Survival servers with plugins",
        specs: ["4 GB RAM", "2 vCPU cores", "30 GB NVMe storage", "Up to 30 players", "Plugins and datapacks"],
        popular: true,
      },
      {
        id: "diamond",
        name: "Diamond",
        price: 399,
        tagline: "Modpacks and growing communities",
        specs: ["8 GB RAM", "3 vCPU cores", "60 GB NVMe storage", "Up to 80 players", "Forge, Fabric and modpacks"],
      },
      {
        id: "netherite",
        name: "Netherite",
        price: 749,
        tagline: "Big networks and heavy modpacks",
        specs: ["16 GB RAM", "4 vCPU cores", "120 GB NVMe storage", "Unlimited player slots", "Proxy and network ready"],
      },
    ],
  },
  vps: {
    id: "vps",
    name: "VPS Hosting",
    plans: [
      {
        id: "starter",
        name: "Starter",
        price: 449,
        tagline: "Bots, small sites and test boxes",
        specs: ["2 vCPU cores", "4 GB RAM", "50 GB NVMe storage", "1 IPv4 address", "Full root access"],
      },
      {
        id: "pro",
        name: "Pro",
        price: 849,
        tagline: "Web apps and game panels",
        specs: ["4 vCPU cores", "8 GB RAM", "100 GB NVMe storage", "1 IPv4 address", "Full root access"],
        popular: true,
      },
      {
        id: "elite",
        name: "Elite",
        price: 1599,
        tagline: "Several services on one machine",
        specs: ["6 vCPU cores", "16 GB RAM", "200 GB NVMe storage", "1 IPv4 address", "Full root access"],
      },
      {
        id: "titan",
        name: "Titan",
        price: 2999,
        tagline: "Heavy workloads and big databases",
        specs: ["8 vCPU cores", "32 GB RAM", "400 GB NVMe storage", "2 IPv4 addresses", "Full root access"],
      },
    ],
  },
};

export function isServiceId(value: unknown): value is ServiceId {
  return value === "minecraft" || value === "vps";
}

export function findPlan(service: ServiceId, planId: string | undefined): Plan | undefined {
  return SERVICES[service].plans.find((plan) => plan.id === planId);
}

export function formatPrice(price: number): string {
  return `₹${price.toLocaleString("en-IN")}`;
}
