"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  Sparkles,
  Copy,
  Check,
  Loader2,
  ArrowLeft,
  Layout,
  Mail,
  MessageSquare,
  Search,
  ShoppingBag,
  FileText,
  Globe,
  MousePointer,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { copyTemplates } from "@/lib/config";
import { cn } from "@/lib/utils";

const categoryIcons: Record<string, typeof Layout> = {
  "Landing Page": Layout,
  Email: Mail,
  "Social Media": MessageSquare,
  Ads: Search,
  "E-commerce": ShoppingBag,
  Content: FileText,
  SEO: Globe,
};

const categories = [
  "All",
  ...Array.from(new Set(copyTemplates.map((t) => t.category))),
];

export default function GeneratePageWrapper() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center py-20"><div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>}>
      <GeneratePage />
    </Suspense>
  );
}

function GeneratePage() {
  const searchParams = useSearchParams();
  const preselected = searchParams.get("template");

  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(
    preselected
  );
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const template = copyTemplates.find((t) => t.id === selectedTemplate);

  useEffect(() => {
    if (preselected) {
      setSelectedTemplate(preselected);
    }
  }, [preselected]);

  const handleGenerate = async () => {
    if (!template) return;

    setLoading(true);
    setError("");
    setOutput("");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          templateId: template.id,
          inputs,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || data.message || "Failed to generate");
      }

      setOutput(data.output);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const filteredTemplates =
    activeCategory === "All"
      ? copyTemplates
      : copyTemplates.filter((t) => t.category === activeCategory);

  // Template selection view
  if (!selectedTemplate || !template) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold mb-1">Generate Copy</h1>
          <p className="text-muted-foreground">
            Choose a template to generate conversion-optimized marketing copy
          </p>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-sm font-medium transition-colors",
                activeCategory === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Template grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTemplates.map((t) => {
            const Icon = categoryIcons[t.category] || FileText;
            return (
              <button
                key={t.id}
                onClick={() => {
                  setSelectedTemplate(t.id);
                  setInputs({});
                  setOutput("");
                }}
                className="rounded-xl border border-border p-5 text-left hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all group"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium">{t.name}</div>
                    <div className="text-xs text-primary/70">{t.category}</div>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  {t.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Generation view
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => {
            setSelectedTemplate(null);
            setOutput("");
            setError("");
          }}
          className="p-2 rounded-lg hover:bg-muted transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold">{template.name}</h1>
          <p className="text-muted-foreground text-sm">
            {template.description}
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Input form */}
        <div className="rounded-xl border border-border p-6">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <Star className="w-4 h-4 text-primary" />
            Your Details
          </h2>
          <div className="space-y-4">
            {template.fields.map((field) => (
              <div key={field.name}>
                <label className="text-sm font-medium mb-1.5 block">
                  {field.label}
                </label>
                {field.type === "textarea" ? (
                  <Textarea
                    placeholder={`Enter ${field.label.toLowerCase()}`}
                    value={inputs[field.name] || ""}
                    onChange={(e) =>
                      setInputs({ ...inputs, [field.name]: e.target.value })
                    }
                  />
                ) : field.type === "select" ? (
                  <select
                    className="flex h-10 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                    value={inputs[field.name] || ""}
                    onChange={(e) =>
                      setInputs({ ...inputs, [field.name]: e.target.value })
                    }
                  >
                    <option value="">Select {field.label.toLowerCase()}</option>
                    {field.options?.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                ) : (
                  <Input
                    placeholder={`Enter ${field.label.toLowerCase()}`}
                    value={inputs[field.name] || ""}
                    onChange={(e) =>
                      setInputs({ ...inputs, [field.name]: e.target.value })
                    }
                  />
                )}
              </div>
            ))}

            <Button
              onClick={handleGenerate}
              disabled={
                loading ||
                template.fields.some(
                  (f) => !inputs[f.name]?.trim()
                )
              }
              className="w-full"
              size="lg"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Generate Copy
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Output */}
        <div className="rounded-xl border border-border p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-accent" />
              Generated Copy
            </h2>
            {output && (
              <Button variant="ghost" size="sm" onClick={handleCopy}>
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-green-500" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy
                  </>
                )}
              </Button>
            )}
          </div>

          {error && (
            <div className="rounded-lg bg-destructive/10 text-destructive text-sm p-4 mb-4">
              {error}
              {error.includes("limit") && (
                <a
                  href="/dashboard/billing"
                  className="block mt-2 text-primary underline"
                >
                  Upgrade your plan
                </a>
              )}
            </div>
          )}

          {loading ? (
            <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
              <Loader2 className="w-8 h-8 animate-spin mb-4 text-primary" />
              <p className="text-sm">Crafting your copy...</p>
              <p className="text-xs mt-1">
                Using proven copywriting frameworks
              </p>
            </div>
          ) : output ? (
            <div className="prose prose-sm max-w-none dark:prose-invert">
              <div className="whitespace-pre-wrap text-sm leading-relaxed">
                {output}
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
              <Sparkles className="w-8 h-8 mb-4 opacity-30" />
              <p className="text-sm">Your generated copy will appear here</p>
              <p className="text-xs mt-1">
                Fill in the form and click Generate
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
