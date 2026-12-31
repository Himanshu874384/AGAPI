"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Plus,
  Save,
  Trash2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldLabel, Input, Textarea } from "@/components/ui/input";
import type {
  MembershipCatalogPayload,
  MembershipComparisonRow,
  MembershipPlan,
  MembershipSettings,
} from "@/types/domain";

interface EditablePlan extends Omit<MembershipPlan, "monthlyPricePaise"> {
  monthlyPriceInr: string;
}

function toEditablePlan(p: MembershipPlan): EditablePlan {
  return {
    ...p,
    monthlyPriceInr: String(Math.round(p.monthlyPricePaise / 100)),
  };
}

export function AdminMembershipManager({
  initialCatalog,
}: {
  initialCatalog: MembershipCatalogPayload;
}) {
  const router = useRouter();
  const [settings, setSettings] = useState<MembershipSettings>(
    initialCatalog.settings
  );
  const [plans, setPlans] = useState<EditablePlan[]>(
    initialCatalog.plans.map(toEditablePlan)
  );
  const [comparisonRows, setComparisonRows] = useState<MembershipComparisonRow[]>(
    initialCatalog.comparisonRows
  );

  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [savedKey, setSavedKey] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function markSaved(key: string) {
    setSavedKey(key);
    setTimeout(() => setSavedKey(null), 3000);
  }

  async function saveSettings(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setBusyKey("settings");
    try {
      const res = await fetch("/api/admin/memberships", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "update_settings",
          ...settings,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to save membership settings.");
        return;
      }
      markSaved("settings");
      router.refresh();
    } catch {
      setError("Network error while saving membership settings.");
    } finally {
      setBusyKey(null);
    }
  }

  function updatePlanField<K extends keyof EditablePlan>(
    idx: number,
    key: K,
    value: EditablePlan[K]
  ) {
    setPlans((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, [key]: value } : item))
    );
  }

  function addIncludedItem(planIdx: number) {
    setPlans((prev) =>
      prev.map((item, i) =>
        i === planIdx
          ? { ...item, includedItems: [...item.includedItems, "New included item"] }
          : item
      )
    );
  }

  function updateIncludedItem(planIdx: number, itemIdx: number, value: string) {
    setPlans((prev) =>
      prev.map((plan, i) => {
        if (i !== planIdx) return plan;
        const next = [...plan.includedItems];
        next[itemIdx] = value;
        return { ...plan, includedItems: next };
      })
    );
  }

  function removeIncludedItem(planIdx: number, itemIdx: number) {
    setPlans((prev) =>
      prev.map((plan, i) => {
        if (i !== planIdx) return plan;
        return {
          ...plan,
          includedItems: plan.includedItems.filter((_, j) => j !== itemIdx),
        };
      })
    );
  }

  function addNewPlan() {
    const order = plans.length + 1;
    setPlans((prev) => [
      ...prev,
      {
        id: "",
        slug: `custom-plan-${order}`,
        name: "New AGAPI Plan",
        monthlyPriceInr: "9999",
        billingPeriodLabel: "/month",
        description: "Describe who this care plan supports.",
        badgeLabel: null,
        isPopular: false,
        ctaLabel: "Enquire About Plan",
        companionshipSessionsCount: 4,
        companionshipSessionMinutes: 60,
        nursingVisitsCount: 1,
        nursingVisitMinutes: 90,
        nursingSupportSummary: "1 × 90-minute nursing support visit",
        extendedShiftSummary: "Available on request",
        coordinatorVisitsCount: 1,
        familyUpdatesSummary: "Weekly family updates",
        priorityBooking: false,
        includedItems: ["4 × 1-hour companionship sessions"],
        isActive: true,
        displayOrder: order,
      },
    ]);
  }

  async function savePlan(plan: EditablePlan, idx: number) {
    setError(null);
    setBusyKey(`plan-${idx}`);
    try {
      const payload = {
        action: "upsert_plan",
        ...(plan.id && !plan.id.startsWith("fallback-") ? { id: plan.id } : {}),
        slug: plan.slug.trim(),
        name: plan.name.trim(),
        monthlyPriceInr: Number(plan.monthlyPriceInr),
        billingPeriodLabel: plan.billingPeriodLabel.trim() || "/month",
        description: plan.description.trim(),
        badgeLabel: plan.badgeLabel?.trim() || null,
        isPopular: plan.isPopular,
        ctaLabel: plan.ctaLabel.trim(),
        companionshipSessionsCount: Number(plan.companionshipSessionsCount),
        companionshipSessionMinutes: Number(plan.companionshipSessionMinutes),
        nursingVisitsCount: Number(plan.nursingVisitsCount),
        nursingVisitMinutes: Number(plan.nursingVisitMinutes),
        nursingSupportSummary: plan.nursingSupportSummary.trim(),
        extendedShiftSummary: plan.extendedShiftSummary.trim(),
        coordinatorVisitsCount: Number(plan.coordinatorVisitsCount),
        familyUpdatesSummary: plan.familyUpdatesSummary.trim(),
        priorityBooking: plan.priorityBooking,
        includedItems: plan.includedItems
          .map((s) => s.trim())
          .filter(Boolean),
        isActive: plan.isActive,
        displayOrder: Number(plan.displayOrder),
      };

      const res = await fetch("/api/admin/memberships", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || `Unable to save ${plan.name}.`);
        return;
      }
      if (data.plan?.id) {
        updatePlanField(idx, "id", data.plan.id);
      }
      markSaved(`plan-${idx}`);
      router.refresh();
    } catch {
      setError(`Network error saving ${plan.name}.`);
    } finally {
      setBusyKey(null);
    }
  }

  async function deletePlan(plan: EditablePlan, idx: number) {
    if (!plan.id || plan.id.startsWith("fallback-")) {
      setPlans((prev) => prev.filter((_, i) => i !== idx));
      return;
    }
    setError(null);
    setBusyKey(`plan-del-${idx}`);
    try {
      const res = await fetch("/api/admin/memberships", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ target: "plan", id: plan.id }),
      });
      if (!res.ok) {
        setError("Unable to delete membership plan.");
        return;
      }
      setPlans((prev) => prev.filter((_, i) => i !== idx));
      router.refresh();
    } finally {
      setBusyKey(null);
    }
  }

  function updateComparisonRow(
    idx: number,
    updater: (row: MembershipComparisonRow) => MembershipComparisonRow
  ) {
    setComparisonRows((prev) =>
      prev.map((row, i) => (i === idx ? updater(row) : row))
    );
  }

  function addComparisonRow() {
    const order = comparisonRows.length + 1;
    setComparisonRows((prev) => [
      ...prev,
      {
        id: "",
        rowKey: `feature_${order}`,
        featureLabel: "New Comparison Feature",
        planValues: Object.fromEntries(plans.map((p) => [p.slug, "Included"])),
        isActive: true,
        displayOrder: order,
      },
    ]);
  }

  async function saveComparisonRow(row: MembershipComparisonRow, idx: number) {
    setError(null);
    setBusyKey(`cmp-${idx}`);
    try {
      const res = await fetch("/api/admin/memberships", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "upsert_comparison_row",
          ...(row.id && !row.id.startsWith("cmp-") ? { id: row.id } : {}),
          rowKey: row.rowKey.trim(),
          featureLabel: row.featureLabel.trim(),
          planValues: row.planValues,
          isActive: row.isActive,
          displayOrder: Number(row.displayOrder),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to save comparison row.");
        return;
      }
      if (data.row?.id) {
        updateComparisonRow(idx, (r) => ({ ...r, id: data.row.id }));
      }
      markSaved(`cmp-${idx}`);
      router.refresh();
    } catch {
      setError("Network error saving comparison row.");
    } finally {
      setBusyKey(null);
    }
  }

  async function deleteComparisonRow(row: MembershipComparisonRow, idx: number) {
    if (!row.id || row.id.startsWith("cmp-")) {
      setComparisonRows((prev) => prev.filter((_, i) => i !== idx));
      return;
    }
    setBusyKey(`cmp-del-${idx}`);
    try {
      const res = await fetch("/api/admin/memberships", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ target: "comparison_row", id: row.id }),
      });
      if (res.ok) {
        setComparisonRows((prev) => prev.filter((_, i) => i !== idx));
        router.refresh();
      }
    } finally {
      setBusyKey(null);
    }
  }

  return (
    <div className="space-y-8">
      {initialCatalog.migrationPending && (
        <div className="rounded-lg border border-[#B69A65] bg-[#F3EBDC] p-4 text-[13px] text-[#6E5629] flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-semibold">
              Database Migration Required Before Saving Changes
            </p>
            <p>
              The public website is currently showing the default package seed.
              Run{" "}
              <code className="rounded bg-[#FFFFFF] px-1.5 py-0.5 text-[12px]">
                supabase/migrations/004_membership_plans.sql
              </code>{" "}
              in your Supabase Dashboard SQL Editor to persist admin edits across{" "}
              <code>membership_plans</code>, <code>membership_settings</code>, and{" "}
              <code>membership_comparison_rows</code>.
            </p>
          </div>
        </div>
      )}

      {error && (
        <div className="rounded-md border border-[#E4BABA] bg-[#F9EAEA] p-3.5 text-sm text-[#8B2E2A]">
          {error}
        </div>
      )}

      {/* 1. HOMEPAGE SECTION COPY & PURPOSE EXPLANATIONS */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">
            1. Homepage Membership Headings &amp; Visit Purpose Copy
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={saveSettings} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <FieldLabel htmlFor="ms-eyebrow">Section Eyebrow</FieldLabel>
                <Input
                  id="ms-eyebrow"
                  required
                  value={settings.sectionEyebrow}
                  onChange={(e) =>
                    setSettings({ ...settings, sectionEyebrow: e.target.value })
                  }
                />
              </div>
              <div>
                <FieldLabel htmlFor="ms-cta">Coordinator Button Label</FieldLabel>
                <Input
                  id="ms-cta"
                  required
                  value={settings.coordinatorCtaLabel}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      coordinatorCtaLabel: e.target.value,
                    })
                  }
                />
              </div>
            </div>

            <div>
              <FieldLabel htmlFor="ms-heading">Homepage Membership Heading</FieldLabel>
              <Input
                id="ms-heading"
                required
                value={settings.sectionHeading}
                onChange={(e) =>
                  setSettings({ ...settings, sectionHeading: e.target.value })
                }
              />
            </div>

            <div>
              <FieldLabel htmlFor="ms-support">
                Homepage Membership Supporting Text
              </FieldLabel>
              <Textarea
                id="ms-support"
                required
                value={settings.sectionSupportingText}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    sectionSupportingText: e.target.value,
                  })
                }
              />
            </div>

            <div>
              <FieldLabel htmlFor="ms-purpose">Visit Purpose Heading</FieldLabel>
              <Input
                id="ms-purpose"
                required
                value={settings.purposeHeading}
                onChange={(e) =>
                  setSettings({ ...settings, purposeHeading: e.target.value })
                }
              />
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div>
                <FieldLabel htmlFor="ms-comp">Companionship Support Block</FieldLabel>
                <Textarea
                  id="ms-comp"
                  required
                  value={settings.companionshipExplanation}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      companionshipExplanation: e.target.value,
                    })
                  }
                />
              </div>
              <div>
                <FieldLabel htmlFor="ms-nurs">
                  Professional Nursing Support Block
                </FieldLabel>
                <Textarea
                  id="ms-nurs"
                  required
                  value={settings.nursingExplanation}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      nursingExplanation: e.target.value,
                    })
                  }
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <div>
                <FieldLabel htmlFor="ms-90q">90-Minute Nursing FAQ Question</FieldLabel>
                <Input
                  id="ms-90q"
                  required
                  value={settings.ninetyMinFaqQuestion}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      ninetyMinFaqQuestion: e.target.value,
                    })
                  }
                />
              </div>
              <div>
                <FieldLabel htmlFor="ms-90a">90-Minute Nursing FAQ Answer</FieldLabel>
                <Textarea
                  id="ms-90a"
                  required
                  value={settings.ninetyMinFaqAnswer}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      ninetyMinFaqAnswer: e.target.value,
                    })
                  }
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button
                type="submit"
                variant="primary"
                size="md"
                disabled={busyKey === "settings"}
              >
                <Save className="h-4 w-4" />
                <span>
                  {busyKey === "settings" ? "Saving..." : "Save Copy & Headings"}
                </span>
              </Button>
              {savedKey === "settings" && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#173D32]">
                  <CheckCircle2 className="h-4 w-4" />
                  Saved &amp; synced to homepage + /membership
                </span>
              )}
            </div>
          </form>
        </CardContent>
      </Card>

      {/* 2. MEMBERSHIP PLANS */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-heading text-2xl font-semibold text-[#173D32]">
              2. Membership Plans &amp; Included Services
            </h2>
            <p className="text-sm text-[#565E59]">
              Edit monthly ₹ pricing, visit counts, nursing duration, badges, order,
              and included bullet items.
            </p>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={addNewPlan}>
            <Plus className="h-4 w-4" />
            <span>Add Plan</span>
          </Button>
        </div>

        {plans.map((plan, idx) => (
          <Card
            key={plan.id || plan.slug}
            className={plan.isPopular ? "border-[#B69A65]" : undefined}
          >
            <CardHeader className="flex flex-row items-center justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-2.5 flex-wrap">
                <CardTitle className="text-xl">{plan.name}</CardTitle>
                {plan.isPopular && (
                  <Badge variant="gold">{plan.badgeLabel || "MOST POPULAR"}</Badge>
                )}
                <Badge variant={plan.isActive ? "success" : "warning"}>
                  {plan.isActive ? "ACTIVE" : "HIDDEN"}
                </Badge>
              </div>
              <div className="flex items-center gap-1.5">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() =>
                    updatePlanField(
                      idx,
                      "displayOrder",
                      Math.max(1, plan.displayOrder - 1)
                    )
                  }
                  title="Decrease order number"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() =>
                    updatePlanField(idx, "displayOrder", plan.displayOrder + 1)
                  }
                  title="Increase order number"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </Button>
              </div>
            </CardHeader>

            <CardContent className="space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
                <div className="sm:col-span-2">
                  <FieldLabel>Plan Name *</FieldLabel>
                  <Input
                    value={plan.name}
                    onChange={(e) => updatePlanField(idx, "name", e.target.value)}
                  />
                </div>
                <div>
                  <FieldLabel>URL Slug *</FieldLabel>
                  <Input
                    value={plan.slug}
                    onChange={(e) => updatePlanField(idx, "slug", e.target.value)}
                  />
                </div>
                <div>
                  <FieldLabel>Display Order</FieldLabel>
                  <Input
                    type="number"
                    min={0}
                    value={plan.displayOrder}
                    onChange={(e) =>
                      updatePlanField(idx, "displayOrder", Number(e.target.value))
                    }
                    className="tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
                <div>
                  <FieldLabel>Monthly Price (₹ INR) *</FieldLabel>
                  <Input
                    type="number"
                    min={0}
                    value={plan.monthlyPriceInr}
                    onChange={(e) =>
                      updatePlanField(idx, "monthlyPriceInr", e.target.value)
                    }
                    className="tabular-nums"
                  />
                </div>
                <div>
                  <FieldLabel>Period Label</FieldLabel>
                  <Input
                    value={plan.billingPeriodLabel}
                    onChange={(e) =>
                      updatePlanField(idx, "billingPeriodLabel", e.target.value)
                    }
                  />
                </div>
                <div>
                  <FieldLabel>Badge Label (optional)</FieldLabel>
                  <Input
                    value={plan.badgeLabel ?? ""}
                    onChange={(e) =>
                      updatePlanField(idx, "badgeLabel", e.target.value || null)
                    }
                    placeholder="e.g. MOST POPULAR"
                  />
                </div>
                <div>
                  <FieldLabel>Card CTA Label *</FieldLabel>
                  <Input
                    value={plan.ctaLabel}
                    onChange={(e) =>
                      updatePlanField(idx, "ctaLabel", e.target.value)
                    }
                  />
                </div>
              </div>

              <div>
                <FieldLabel>Description *</FieldLabel>
                <Textarea
                  value={plan.description}
                  onChange={(e) =>
                    updatePlanField(idx, "description", e.target.value)
                  }
                />
              </div>

              {/* Visit counts & durations */}
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-5 rounded-md border border-[#DDD7CA] bg-[#F5F1E8]/50 p-4">
                <div>
                  <FieldLabel>Companion Visits</FieldLabel>
                  <Input
                    type="number"
                    min={0}
                    value={plan.companionshipSessionsCount}
                    onChange={(e) =>
                      updatePlanField(
                        idx,
                        "companionshipSessionsCount",
                        Number(e.target.value)
                      )
                    }
                    className="tabular-nums"
                  />
                </div>
                <div>
                  <FieldLabel>Companion Mins</FieldLabel>
                  <Input
                    type="number"
                    min={0}
                    value={plan.companionshipSessionMinutes}
                    onChange={(e) =>
                      updatePlanField(
                        idx,
                        "companionshipSessionMinutes",
                        Number(e.target.value)
                      )
                    }
                    className="tabular-nums"
                  />
                </div>
                <div>
                  <FieldLabel>Nursing Visits</FieldLabel>
                  <Input
                    type="number"
                    min={0}
                    value={plan.nursingVisitsCount}
                    onChange={(e) =>
                      updatePlanField(
                        idx,
                        "nursingVisitsCount",
                        Number(e.target.value)
                      )
                    }
                    className="tabular-nums"
                  />
                </div>
                <div>
                  <FieldLabel>Nursing Mins</FieldLabel>
                  <Input
                    type="number"
                    min={0}
                    value={plan.nursingVisitMinutes}
                    onChange={(e) =>
                      updatePlanField(
                        idx,
                        "nursingVisitMinutes",
                        Number(e.target.value)
                      )
                    }
                    className="tabular-nums"
                  />
                </div>
                <div>
                  <FieldLabel>Coordinator Visits</FieldLabel>
                  <Input
                    type="number"
                    min={0}
                    value={plan.coordinatorVisitsCount}
                    onChange={(e) =>
                      updatePlanField(
                        idx,
                        "coordinatorVisitsCount",
                        Number(e.target.value)
                      )
                    }
                    className="tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <FieldLabel>Nursing Support Details</FieldLabel>
                  <Input
                    value={plan.nursingSupportSummary}
                    onChange={(e) =>
                      updatePlanField(idx, "nursingSupportSummary", e.target.value)
                    }
                  />
                </div>
                <div>
                  <FieldLabel>Extended Nursing Shift</FieldLabel>
                  <Input
                    value={plan.extendedShiftSummary}
                    onChange={(e) =>
                      updatePlanField(idx, "extendedShiftSummary", e.target.value)
                    }
                  />
                </div>
                <div>
                  <FieldLabel>Family Updates Summary</FieldLabel>
                  <Input
                    value={plan.familyUpdatesSummary}
                    onChange={(e) =>
                      updatePlanField(idx, "familyUpdatesSummary", e.target.value)
                    }
                  />
                </div>
              </div>

              {/* Included bullet items */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <FieldLabel className="mb-0">Included Services List</FieldLabel>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => addIncludedItem(idx)}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Item</span>
                  </Button>
                </div>
                <div className="space-y-2">
                  {plan.includedItems.map((itemText, itemIdx) => (
                    <div key={itemIdx} className="flex items-center gap-2">
                      <Input
                        value={itemText}
                        onChange={(e) =>
                          updateIncludedItem(idx, itemIdx, e.target.value)
                        }
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeIncludedItem(idx, itemIdx)}
                        aria-label="Remove included item"
                      >
                        <Trash2 className="h-4 w-4 text-[#8B2E2A]" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Flags + Actions */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#DDD7CA] pt-4">
                <div className="flex flex-wrap items-center gap-5 text-sm text-[#282D2A]">
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={plan.isPopular}
                      onChange={(e) =>
                        updatePlanField(idx, "isPopular", e.target.checked)
                      }
                      className="h-4 w-4 accent-[#173D32]"
                    />
                    <span>Mark as Popular / Recommended</span>
                  </label>
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={plan.priorityBooking}
                      onChange={(e) =>
                        updatePlanField(idx, "priorityBooking", e.target.checked)
                      }
                      className="h-4 w-4 accent-[#173D32]"
                    />
                    <span>Priority Booking</span>
                  </label>
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={plan.isActive}
                      onChange={(e) =>
                        updatePlanField(idx, "isActive", e.target.checked)
                      }
                      className="h-4 w-4 accent-[#173D32]"
                    />
                    <span>Published (Active)</span>
                  </label>
                </div>

                <div className="flex items-center gap-2.5">
                  {savedKey === `plan-${idx}` && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#173D32]">
                      <CheckCircle2 className="h-4 w-4" />
                      Saved
                    </span>
                  )}
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    disabled={busyKey === `plan-del-${idx}`}
                    onClick={() => deletePlan(plan, idx)}
                  >
                    <Trash2 className="h-4 w-4 text-[#8B2E2A]" />
                  </Button>
                  <Button
                    type="button"
                    variant="primary"
                    size="sm"
                    disabled={busyKey === `plan-${idx}`}
                    onClick={() => savePlan(plan, idx)}
                  >
                    <Save className="h-3.5 w-3.5" />
                    <span>
                      {busyKey === `plan-${idx}` ? "Saving..." : "Save Plan"}
                    </span>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* 3. COMPARISON TABLE MANAGER */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between flex-wrap gap-3">
          <div>
            <CardTitle className="text-xl">
              3. Membership Comparison Table Rows
            </CardTitle>
            <p className="text-sm text-[#565E59] mt-1">
              Edit labels and cell copy displayed under both the homepage and
              /membership comparison table.
            </p>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={addComparisonRow}>
            <Plus className="h-4 w-4" />
            <span>Add Comparison Row</span>
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {comparisonRows.map((row, idx) => (
            <div
              key={row.id || row.rowKey}
              className="rounded-lg border border-[#DDD7CA] bg-[#F5F1E8]/40 p-4 space-y-3"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
                <div className="sm:col-span-2">
                  <FieldLabel>Feature Row Label</FieldLabel>
                  <Input
                    value={row.featureLabel}
                    onChange={(e) =>
                      updateComparisonRow(idx, (r) => ({
                        ...r,
                        featureLabel: e.target.value,
                      }))
                    }
                  />
                </div>
                <div>
                  <FieldLabel>Row Key</FieldLabel>
                  <Input
                    value={row.rowKey}
                    onChange={(e) =>
                      updateComparisonRow(idx, (r) => ({
                        ...r,
                        rowKey: e.target.value,
                      }))
                    }
                  />
                </div>
                <div>
                  <FieldLabel>Order</FieldLabel>
                  <Input
                    type="number"
                    min={0}
                    value={row.displayOrder}
                    onChange={(e) =>
                      updateComparisonRow(idx, (r) => ({
                        ...r,
                        displayOrder: Number(e.target.value),
                      }))
                    }
                    className="tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {plans.map((p) => (
                  <div key={p.slug}>
                    <FieldLabel>{p.name}</FieldLabel>
                    <Input
                      value={row.planValues[p.slug] ?? ""}
                      onChange={(e) =>
                        updateComparisonRow(idx, (r) => ({
                          ...r,
                          planValues: {
                            ...r.planValues,
                            [p.slug]: e.target.value,
                          },
                        }))
                      }
                      placeholder="e.g. Included or —"
                    />
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <label className="inline-flex items-center gap-2 text-xs font-medium text-[#282D2A] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={row.isActive}
                    onChange={(e) =>
                      updateComparisonRow(idx, (r) => ({
                        ...r,
                        isActive: e.target.checked,
                      }))
                    }
                    className="h-4 w-4 accent-[#173D32]"
                  />
                  <span>Visible on public comparison table</span>
                </label>

                <div className="flex items-center gap-2">
                  {savedKey === `cmp-${idx}` && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#173D32]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Saved
                    </span>
                  )}
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    disabled={busyKey === `cmp-del-${idx}`}
                    onClick={() => deleteComparisonRow(row, idx)}
                  >
                    <Trash2 className="h-4 w-4 text-[#8B2E2A]" />
                  </Button>
                  <Button
                    type="button"
                    variant="primary"
                    size="sm"
                    disabled={busyKey === `cmp-${idx}`}
                    onClick={() => saveComparisonRow(row, idx)}
                  >
                    <Save className="h-3.5 w-3.5" />
                    <span>{busyKey === `cmp-${idx}` ? "Saving..." : "Save Row"}</span>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* 4. QUICK LINKS TO EXISTING ADMIN EDITORS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-5 space-y-2">
            <h3 className="font-heading text-base font-semibold text-[#173D32]">
              FAQs &amp; Content
            </h3>
            <p className="text-xs text-[#565E59]">
              Create, edit, publish, or hide homepage &amp; membership FAQs.
            </p>
            <Button variant="outline" size="sm" asChild>
              <Link href="/admin/content">Manage FAQs</Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 space-y-2">
            <h3 className="font-heading text-base font-semibold text-[#173D32]">
              Individual Service Pricing
            </h3>
            <p className="text-xs text-[#565E59]">
              Configure single-visit ₹ pricing for Nursing, Physio, Pathology &amp; Companionship.
            </p>
            <Button variant="outline" size="sm" asChild>
              <Link href="/admin/services">Manage Services Pricing</Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 space-y-2">
            <h3 className="font-heading text-base font-semibold text-[#173D32]">
              Service Areas &amp; PIN Codes
            </h3>
            <p className="text-xs text-[#565E59]">
              Enable or add operational cities and Kanpur PIN zones.
            </p>
            <Button variant="outline" size="sm" asChild>
              <Link href="/admin/service-areas">Manage Availability</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
