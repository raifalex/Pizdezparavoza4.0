"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  PenTool,
  TrendingUp,
  Zap,
  ArrowRight,
  FileText,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { copyTemplates } from "@/lib/config";

interface UserData {
  name: string;
  plan: string;
  generationsUsed: number;
  generationsLimit: number;
}

interface Generation {
  id: string;
  templateId: string;
  output: string;
  createdAt: string;
}

export default function DashboardPage() {
  const [user, setUser] = useState<UserData | null>(null);
  const [recentGenerations, setRecentGenerations] = useState<Generation[]>([]);

  useEffect(() => {
    fetch("/api/user")
      .then((r) => r.json())
      .then(setUser)
      .catch(() => {});

    fetch("/api/generations?limit=5")
      .then((r) => r.json())
      .then((data) => setRecentGenerations(data.generations || []))
      .catch(() => {});
  }, []);

  const usagePercent = user
    ? user.generationsLimit === -1
      ? 5
      : (user.generationsUsed / user.generationsLimit) * 100
    : 0;

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-bold mb-1">
          Welcome back{user?.name ? `, ${user.name}` : ""}
        </h1>
        <p className="text-muted-foreground">
          Generate high-converting marketing copy in seconds
        </p>
      </div>

      {/* Stats cards */}
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-border p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Zap className="w-5 h-5 text-primary" />
            </div>
            <div className="text-sm text-muted-foreground">Generations Used</div>
          </div>
          <div className="text-2xl font-bold">
            {user?.generationsUsed || 0}
            <span className="text-sm font-normal text-muted-foreground">
              {" "}
              /{" "}
              {user?.generationsLimit === -1
                ? "Unlimited"
                : user?.generationsLimit || 10}
            </span>
          </div>
          <div className="mt-3 h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: `${Math.min(usagePercent, 100)}%` }}
            />
          </div>
        </div>

        <div className="rounded-xl border border-border p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-accent" />
            </div>
            <div className="text-sm text-muted-foreground">Current Plan</div>
          </div>
          <div className="text-2xl font-bold capitalize">
            {user?.plan || "Free"}
          </div>
          {user?.plan === "free" && (
            <Link
              href="/dashboard/billing"
              className="text-sm text-primary hover:underline mt-2 inline-block"
            >
              Upgrade for more &rarr;
            </Link>
          )}
        </div>

        <div className="rounded-xl border border-border p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
              <FileText className="w-5 h-5 text-green-500" />
            </div>
            <div className="text-sm text-muted-foreground">Total Generated</div>
          </div>
          <div className="text-2xl font-bold">
            {recentGenerations.length || 0}
          </div>
          <div className="text-sm text-muted-foreground mt-1">pieces of copy</div>
        </div>
      </div>

      {/* Quick start */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Quick Start</h2>
          <Link
            href="/dashboard/generate"
            className="text-sm text-primary hover:underline flex items-center gap-1"
          >
            View all templates <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {copyTemplates.slice(0, 6).map((template) => (
            <Link
              key={template.id}
              href={`/dashboard/generate?template=${template.id}`}
              className="rounded-xl border border-border p-4 hover:border-primary/30 hover:shadow-md transition-all group"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <PenTool className="w-4 h-4 text-primary" />
                </div>
                <div className="font-medium text-sm">{template.name}</div>
              </div>
              <p className="text-xs text-muted-foreground line-clamp-2">
                {template.description}
              </p>
              <div className="text-xs text-primary/70 mt-2">
                {template.category}
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent generations */}
      {recentGenerations.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Recent Generations</h2>
            <Link
              href="/dashboard/history"
              className="text-sm text-primary hover:underline flex items-center gap-1"
            >
              View all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {recentGenerations.map((gen) => {
              const template = copyTemplates.find(
                (t) => t.id === gen.templateId
              );
              return (
                <div
                  key={gen.id}
                  className="rounded-lg border border-border p-4 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="font-medium text-sm">
                      {template?.name || gen.templateId}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {new Date(gen.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {gen.output.slice(0, 150)}...
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Upgrade CTA for free users */}
      {user?.plan === "free" && (
        <div className="rounded-xl border border-primary/30 bg-primary/5 p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold mb-1">
                Unlock the full power of CopyForge
              </h3>
              <p className="text-sm text-muted-foreground">
                Get 200+ generations/month, all templates, A/B variants, and
                more. Starting at $19/mo.
              </p>
            </div>
            <Button asChild>
              <Link href="/dashboard/billing">
                Upgrade Now <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
