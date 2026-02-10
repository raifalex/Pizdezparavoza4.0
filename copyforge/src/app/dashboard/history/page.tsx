"use client";

import { useEffect, useState } from "react";
import { Clock, Copy, Check, FileText, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { copyTemplates } from "@/lib/config";

interface Generation {
  id: string;
  templateId: string;
  inputs: Record<string, string>;
  output: string;
  createdAt: string;
}

export default function HistoryPage() {
  const [generations, setGenerations] = useState<Generation[]>([]);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/generations?limit=50")
      .then((r) => r.json())
      .then((data) => {
        setGenerations(data.generations || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleCopy = async (id: string, text: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-1">Generation History</h1>
        <p className="text-muted-foreground">
          All your previously generated copy in one place
        </p>
      </div>

      {generations.length === 0 ? (
        <div className="rounded-xl border border-border p-12 text-center">
          <FileText className="w-12 h-12 mx-auto mb-4 text-muted-foreground/30" />
          <h3 className="font-semibold mb-2">No generations yet</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Start generating copy and your history will appear here
          </p>
          <Button asChild>
            <a href="/dashboard/generate">Generate Your First Copy</a>
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {generations.map((gen) => {
            const template = copyTemplates.find(
              (t) => t.id === gen.templateId
            );
            const isExpanded = expandedId === gen.id;

            return (
              <div
                key={gen.id}
                className="rounded-xl border border-border overflow-hidden"
              >
                <button
                  onClick={() =>
                    setExpandedId(isExpanded ? null : gen.id)
                  }
                  className="w-full p-4 flex items-center justify-between hover:bg-muted/50 transition-colors text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                      <FileText className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium text-sm">
                        {template?.name || gen.templateId}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {template?.category}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {new Date(gen.createdAt).toLocaleDateString()}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCopy(gen.id, gen.output);
                      }}
                    >
                      {copiedId === gen.id ? (
                        <Check className="w-4 h-4 text-green-500" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                </button>

                {isExpanded && (
                  <div className="border-t border-border p-4 bg-muted/20">
                    <div className="whitespace-pre-wrap text-sm leading-relaxed">
                      {gen.output}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
