"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Pencil, Save, Trash2, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldLabel, Input, Textarea } from "@/components/ui/input";

interface FaqRow {
  id: string;
  category: string;
  service_slug?: string | null;
  question: string;
  answer: string;
  display_order?: number;
  is_published: boolean;
}

export function AdminFaqManager({ faqs }: { faqs: FaqRow[] }) {
  const router = useRouter();
  const [category, setCategory] = useState("General");
  const [serviceSlug, setServiceSlug] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [busy, setBusy] = useState(false);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editCategory, setEditCategory] = useState("");
  const [editServiceSlug, setEditServiceSlug] = useState("");
  const [editQuestion, setEditQuestion] = useState("");
  const [editAnswer, setEditAnswer] = useState("");
  const [editOrder, setEditOrder] = useState("10");

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/admin/faqs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category,
          serviceSlug: serviceSlug.trim() || null,
          question,
          answer,
        }),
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

  function startEdit(faq: FaqRow) {
    setEditingId(faq.id);
    setEditCategory(faq.category);
    setEditServiceSlug(faq.service_slug ?? "");
    setEditQuestion(faq.question);
    setEditAnswer(faq.answer);
    setEditOrder(String(faq.display_order ?? 10));
  }

  async function saveEdit(faqId: string) {
    setBusy(true);
    try {
      const res = await fetch("/api/admin/faqs", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          faqId,
          category: editCategory,
          serviceSlug: editServiceSlug.trim() || null,
          question: editQuestion,
          answer: editAnswer,
          displayOrder: Number(editOrder),
        }),
      });
      if (res.ok) {
        setEditingId(null);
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

  async function deleteFaq(faqId: string) {
    setBusy(true);
    try {
      await fetch("/api/admin/faqs", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ faqId }),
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
                  placeholder="General or Membership"
                />
              </div>
              <div>
                <FieldLabel htmlFor="faq-slug">
                  Tag / Scope (optional)
                </FieldLabel>
                <Input
                  id="faq-slug"
                  value={serviceSlug}
                  onChange={(e) => setServiceSlug(e.target.value)}
                  placeholder="e.g., membership"
                />
              </div>
              <div className="sm:col-span-3">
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
          {faqs.map((faq) => {
            const isEditing = editingId === faq.id;
            return (
              <div key={faq.id} className="py-4 space-y-3 text-sm">
                {isEditing ? (
                  <div className="space-y-3 rounded-md border border-[#DDD7CA] bg-[#F5F1E8]/60 p-4">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <div>
                        <FieldLabel>Category</FieldLabel>
                        <Input
                          value={editCategory}
                          onChange={(e) => setEditCategory(e.target.value)}
                        />
                      </div>
                      <div>
                        <FieldLabel>Scope Tag</FieldLabel>
                        <Input
                          value={editServiceSlug}
                          onChange={(e) => setEditServiceSlug(e.target.value)}
                          placeholder="membership"
                        />
                      </div>
                      <div>
                        <FieldLabel>Order</FieldLabel>
                        <Input
                          type="number"
                          min={0}
                          value={editOrder}
                          onChange={(e) => setEditOrder(e.target.value)}
                          className="tabular-nums"
                        />
                      </div>
                    </div>
                    <div>
                      <FieldLabel>Question</FieldLabel>
                      <Input
                        value={editQuestion}
                        onChange={(e) => setEditQuestion(e.target.value)}
                      />
                    </div>
                    <div>
                      <FieldLabel>Answer</FieldLabel>
                      <Textarea
                        value={editAnswer}
                        onChange={(e) => setEditAnswer(e.target.value)}
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button
                        type="button"
                        variant="primary"
                        size="sm"
                        disabled={busy}
                        onClick={() => saveEdit(faq.id)}
                      >
                        <Save className="h-3.5 w-3.5" />
                        <span>Save Changes</span>
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => setEditingId(null)}
                      >
                        <X className="h-3.5 w-3.5" />
                        <span>Cancel</span>
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-[#173D32]">
                          {faq.question}
                        </span>
                        <Badge variant="sage">{faq.category}</Badge>
                        <Badge variant={faq.is_published ? "success" : "warning"}>
                          {faq.is_published ? "Published" : "Hidden"}
                        </Badge>
                      </div>
                      <p className="text-xs text-[#565E59]">{faq.answer}</p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={busy}
                        onClick={() => startEdit(faq)}
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        <span>Edit</span>
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={busy}
                        onClick={() => togglePublish(faq)}
                      >
                        {faq.is_published ? "Hide" : "Publish"}
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        disabled={busy}
                        onClick={() => deleteFaq(faq.id)}
                        aria-label="Delete FAQ"
                      >
                        <Trash2 className="h-4 w-4 text-[#8B2E2A]" />
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
