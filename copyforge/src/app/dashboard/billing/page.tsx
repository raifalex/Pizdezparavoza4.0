"use client";

import { useEffect, useState } from "react";
import { Check, Loader2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { plans } from "@/lib/config";
import { cn } from "@/lib/utils";

interface UserData {
  plan: string;
  generationsUsed: number;
  generationsLimit: number;
}

export default function BillingPage() {
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/user")
      .then((r) => r.json())
      .then(setUser)
      .catch(() => {});
  }, []);

  const handleUpgrade = async (priceId: string, planKey: string) => {
    setLoading(planKey);
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ priceId }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch {
      setLoading(null);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold mb-1">Billing & Plans</h1>
        <p className="text-muted-foreground">
          Manage your subscription and usage
        </p>
      </div>

      {/* Current plan */}
      <div className="rounded-xl border border-border p-6">
        <h2 className="font-semibold mb-3">Current Plan</h2>
        <div className="flex items-center gap-4">
          <div className="text-2xl font-bold capitalize">
            {user?.plan || "Free"} Plan
          </div>
          <div className="text-sm text-muted-foreground">
            {user?.generationsUsed || 0} /{" "}
            {user?.generationsLimit === -1
              ? "Unlimited"
              : user?.generationsLimit || 10}{" "}
            generations used this month
          </div>
        </div>
      </div>

      {/* Plan cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {(
          Object.entries(plans) as [
            string,
            (typeof plans)[keyof typeof plans]
          ][]
        ).map(([key, plan]) => {
          const isCurrent = user?.plan === key;
          const isUpgrade =
            key === "pro"
              ? user?.plan === "free"
              : key === "agency"
              ? user?.plan !== "agency"
              : false;

          return (
            <div
              key={key}
              className={cn(
                "rounded-2xl border p-6 relative",
                key === "pro"
                  ? "border-primary shadow-lg shadow-primary/10"
                  : "border-border",
                isCurrent && "ring-2 ring-primary"
              )}
            >
              {isCurrent && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-3 py-0.5 rounded-full text-xs font-semibold">
                  Current Plan
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-lg font-semibold mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-3xl font-bold">${plan.price}</span>
                  {plan.price > 0 && (
                    <span className="text-muted-foreground text-sm">
                      /month
                    </span>
                  )}
                </div>
              </div>

              <ul className="space-y-2 mb-6">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm"
                  >
                    <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {isCurrent ? (
                <Button variant="secondary" className="w-full" disabled>
                  Current Plan
                </Button>
              ) : isUpgrade && plan.priceId ? (
                <Button
                  className="w-full"
                  onClick={() => handleUpgrade(plan.priceId, key)}
                  disabled={!!loading}
                >
                  {loading === key ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      Upgrade <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </Button>
              ) : (
                <Button variant="outline" className="w-full" disabled>
                  {plan.price === 0 ? "Free Forever" : "Contact Us"}
                </Button>
              )}
            </div>
          );
        })}
      </div>

      {/* FAQ */}
      <div className="rounded-xl border border-border p-6">
        <h2 className="font-semibold mb-4">Billing FAQ</h2>
        <div className="space-y-4 text-sm">
          <div>
            <h3 className="font-medium mb-1">When does my usage reset?</h3>
            <p className="text-muted-foreground">
              Your generation count resets on the 1st of each month.
            </p>
          </div>
          <div>
            <h3 className="font-medium mb-1">Can I cancel anytime?</h3>
            <p className="text-muted-foreground">
              Yes, cancel from your Stripe portal anytime. Access continues
              until the end of your billing period.
            </p>
          </div>
          <div>
            <h3 className="font-medium mb-1">Do you offer refunds?</h3>
            <p className="text-muted-foreground">
              Yes, we offer a 7-day money-back guarantee on all paid plans.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
