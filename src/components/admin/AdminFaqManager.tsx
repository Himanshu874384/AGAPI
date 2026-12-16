"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldLabel, Input, Textarea } from "@/components/ui/input";

interface FaqRow {
  id: string;
  category: string;
  question: string;
  answer: string;
  is_published: boolean;
}

export function AdminFaqManager({ faqs }: { faqs: FaqRow[] }) {
  const router = useRouter();
  const [category, setCategory] = useState("General");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/admin/faqs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category, question, answer }),
      });
      if (res.ok) {
        setQuestion("");
        setAnswer("");
        router.refresh();
      }
    } finally {
      setBusy(false);
    }
  }

  async function togglePublish(faq: FaqRow) {
    setBusy(true);
    try {
      await fetch("/api/admin/faqs", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ faqId: faq.id, isPublished: !faq.is_published }),
      });
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Add FAQ Entry</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAdd} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <FieldLabel htmlFor="faq-cat">Category</FieldLabel>
                <Input
                  id="faq-cat"
                  required
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                />
              </div>
              <div className="sm:col-span-2">
                <FieldLabel htmlFor="faq-q">Question *</FieldLabel>
                <Input
                  id="faq-q"
                  required
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                />
              </div>
            </div>
            <div>
              <FieldLabel htmlFor="faq-a">Answer *</FieldLabel>
              <Textarea
                id="faq-a"
                required
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
              />
            </div>
            <Button type="submit" variant="primary" size="sm" disabled={busy}>
              Publish FAQ
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Configured Website FAQs</CardTitle>
        </CardHeader>
        <CardContent className="divide-y divide-[#DDD7CA]">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className="py-3.5 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 text-sm"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-[#173D32]">
                    {faq.question}
                  </span>
                  <Badge variant={faq.is_published ? "success" : "warning"}>
                    {faq.is_published ? "Published" : "Hidden"}
                  </Badge>
                </div>
                <p className="text-xs text-[#565E59]">{faq.answer}</p>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={busy}
                onClick={() => togglePublish(faq)}
              >
                {faq.is_published ? "Hide" : "Publish"}
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
