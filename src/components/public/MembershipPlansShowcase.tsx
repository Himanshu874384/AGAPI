import Link from "next/link";
import {
  ArrowRight,
  Check,
  HeartHandshake,
  HelpCircle,
  MessageCircle,
  Phone,
  Stethoscope,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { publicEnv } from "@/lib/env";
import { formatINR } from "@/lib/utils";
import type { MembershipCatalogPayload } from "@/types/domain";

interface MembershipPlansShowcaseProps {
  catalog: MembershipCatalogPayload;
  mode?: "homepage" | "fullpage";
}

export function MembershipPlansShowcase({
  catalog,
  mode = "homepage",
}: MembershipPlansShowcaseProps) {
  const { settings, plans, comparisonRows } = catalog;
  const telHref = `tel:${publicEnv.supportPhone.replace(/[^\d+]/g, "")}`;
  const waHref = `https://wa.me/${publicEnv.whatsappNumber.replace(/\D/g, "")}`;

  return (
    <div id="membership-plans" className="scroll-mt-20">
      {/* PART A: THREE MEMBERSHIP PLAN CARDS */}
      <section className="bg-[#FFFFFF] border-b border-[#DDD7CA] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl mx-auto text-center space-y-3">
            <div className="inline-flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7A6336]">
              <span className="h-px w-5 bg-[#B69A65]" aria-hidden="true" />
              <span>{settings.sectionEyebrow}</span>
              <span className="h-px w-5 bg-[#B69A65]" aria-hidden="true" />
            </div>
            <h2 className="font-heading text-[30px] sm:text-[38px] font-semibold text-[#173D32] leading-[1.18]">
              {settings.sectionHeading}
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#565E59] leading-[1.6]">
              {settings.sectionSupportingText}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
            {plans.map((plan) => {
              const isHighlighted = plan.isPopular;
              return (
                <article
                  key={plan.id || plan.slug}
                  className={`relative flex flex-col justify-between rounded-lg p-6 sm:p-8 transition-all ${
                    isHighlighted
                      ? "bg-[#102E26] text-[#F5F1E8] border-2 border-[#B69A65] shadow-[0_14px_36px_rgba(16,46,38,0.14)]"
                      : "bg-[#F5F1E8]/60 text-[#282D2A] border border-[#DDD7CA] agapi-card-shadow"
                  }`}
                >
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2 min-h-[26px]">
                        <h3
                          className={`font-heading text-[21px] font-semibold ${
                            isHighlighted ? "text-[#FFFFFF]" : "text-[#173D32]"
                          }`}
                        >
                          {plan.name}
                        </h3>
                        {(plan.isPopular || plan.badgeLabel) && (
                          <Badge variant={isHighlighted ? "gold" : "sage"}>
                            {plan.badgeLabel || "MOST POPULAR"}
                          </Badge>
                        )}
                      </div>

                      <div className="flex items-baseline gap-1.5">
                        <span
                          className={`font-heading text-[34px] sm:text-[38px] font-semibold tracking-tight tabular-nums ${
                            isHighlighted ? "text-[#FFFFFF]" : "text-[#173D32]"
                          }`}
                        >
                          {formatINR(plan.monthlyPricePaise)}
                        </span>
                        <span
                          className={`text-[14px] ${
                            isHighlighted ? "text-[#DCE5DA]" : "text-[#565E59]"
                          }`}
                        >
                          {plan.billingPeriodLabel}
                        </span>
                      </div>

                      <p
                        className={`text-[14px] leading-[1.6] ${
                          isHighlighted ? "text-[#DCE5DA]" : "text-[#565E59]"
                        }`}
                      >
                        {plan.description}
                      </p>
                    </div>

                    <div
                      className={`border-t pt-5 space-y-3 ${
                        isHighlighted ? "border-[#F5F1E8]/15" : "border-[#DDD7CA]"
                      }`}
                    >
                      <p
                        className={`text-[11px] font-semibold uppercase tracking-[0.12em] ${
                          isHighlighted ? "text-[#B69A65]" : "text-[#7A6336]"
                        }`}
                      >
                        Monthly Plan Inclusions
                      </p>
                      <ul className="space-y-2.5 text-[14px]">
                        {plan.includedItems.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded ${
                                isHighlighted
                                  ? "bg-[#B69A65]/25 text-[#B69A65]"
                                  : "bg-[#DCE5DA] text-[#173D32]"
                              }`}
                            >
                              <Check className="h-3.5 w-3.5" />
                            </span>
                            <span
                              className={
                                isHighlighted ? "text-[#F5F1E8]" : "text-[#282D2A]"
                              }
                            >
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-8 space-y-3">
                    <Button
                      variant={isHighlighted ? "accent" : "primary"}
                      size="lg"
                      className="w-full"
                      asChild
                    >
                      <Link
                        href={`/contact?plan=${encodeURIComponent(plan.name)}`}
                      >
                        <span>{plan.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>

                    {mode === "homepage" && (
                      <div className="text-center">
                        <Link
                          href={`/membership#${plan.slug}`}
                          className={`text-[13px] font-medium underline underline-offset-4 ${
                            isHighlighted
                              ? "text-[#DCE5DA] hover:text-[#FFFFFF]"
                              : "text-[#173D32] hover:text-[#102E26]"
                          }`}
                        >
                          View Full Plan Details
                        </Link>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Care Coordinator CTA Bar */}
          <div className="rounded-lg border border-[#C6D3C3] bg-[#DCE5DA]/55 p-6 sm:p-8 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1">
              <p className="font-heading text-[19px] sm:text-[21px] font-semibold text-[#173D32]">
                Need help deciding which monthly plan suits your parent?
              </p>
              <p className="text-[14px] text-[#565E59]">
                Our coordinator walks you through schedules, Kanpur PIN
                coverage, and care expectations—with zero obligation.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button variant="primary" size="lg" asChild>
                <Link href="/contact">
                  <span>{settings.coordinatorCtaLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href={telHref} className="tabular-nums">
                  <Phone className="h-4 w-4" />
                  <span>{publicEnv.supportPhone}</span>
                </a>
              </Button>
              <Button variant="secondary" size="lg" asChild>
                <a href={waHref} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </Button>
            </div>
          </div>

          {mode === "homepage" && (
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1 text-[13px] text-[#565E59]">
              <p>
                Every plan separates non-clinical companionship from qualified
                nursing support within clear scope guidelines.
              </p>
              <Link
                href="/membership"
                className="font-semibold text-[#173D32] hover:underline shrink-0 inline-flex items-center gap-1"
              >
                <span>Compare plans &amp; view full details</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}

          {/* PART B: COMPACT COMPARISON TABLE (Full page /membership) */}
          {mode === "fullpage" && comparisonRows.length > 0 && (
            <div className="space-y-4 pt-2">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h3 className="font-heading text-[22px] sm:text-[26px] font-semibold text-[#173D32]">
                    Quick Plan Comparison
                  </h3>
                  <p className="text-[14px] text-[#565E59]">
                    Compare included visits, coordinator check-ins, and support
                    side by side.
                  </p>
                </div>
              </div>

              <div className="overflow-x-auto rounded-lg border border-[#DDD7CA] bg-[#FFFFFF] agapi-card-shadow">
                <table className="w-full min-w-[640px] text-left border-collapse text-[14px]">
                  <thead>
                    <tr className="border-b border-[#DDD7CA] bg-[#F5F1E8]/80">
                      <th className="py-3.5 px-4 font-heading font-semibold text-[#173D32] w-[28%]">
                        Plan Feature
                      </th>
                      {plans.map((p) => (
                        <th
                          key={p.id || p.slug}
                          className={`py-3.5 px-4 font-heading font-semibold ${
                            p.isPopular
                              ? "bg-[#173D32] text-[#FFFFFF]"
                              : "text-[#173D32]"
                          }`}
                        >
                          <div className="flex flex-col">
                            <span>{p.name}</span>
                            <span
                              className={`text-[12px] font-normal tabular-nums ${
                                p.isPopular ? "text-[#DCE5DA]" : "text-[#565E59]"
                              }`}
                            >
                              {formatINR(p.monthlyPricePaise)}
                              {p.billingPeriodLabel}
                            </span>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8E3D9]">
                    {comparisonRows.map((row) => (
                      <tr
                        key={row.id || row.rowKey}
                        className="hover:bg-[#F5F1E8]/35 transition-colors"
                      >
                        <td className="py-3.5 px-4 font-medium text-[#282D2A]">
                          {row.featureLabel}
                        </td>
                        {plans.map((p) => (
                          <td
                            key={`${row.rowKey}-${p.slug}`}
                            className={`py-3.5 px-4 tabular-nums ${
                              p.isPopular
                                ? "bg-[#DCE5DA]/25 font-medium text-[#173D32]"
                                : "text-[#565E59]"
                            }`}
                          >
                            {row.planValues[p.slug] || "—"}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[12px] text-[#6E7671]">
                Membership durations and visit counts shown above reflect
                proposed customer care packages tailored per parent assessment
                in active locations (currently Kanpur, UP).
              </p>
            </div>
          )}
        </div>
      </section>

      {/* PART C: EVERY VISIT HAS A PURPOSE + 90-MINUTE NURSING FAQ (Dedicated /membership page) */}
      {mode === "fullpage" && (
      <section
        id="purpose"
        className="bg-[#F5F1E8] border-b border-[#DDD7CA] py-16 scroll-mt-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <div className="flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7A6336]">
              <span className="h-px w-5 bg-[#B69A65]" aria-hidden="true" />
              <span>Clear Care Boundaries</span>
            </div>
            <h2 className="font-heading text-[28px] sm:text-[34px] font-semibold text-[#173D32]">
              {settings.purposeHeading}
            </h2>
            <p className="text-[15px] text-[#565E59]">
              Families always know the difference between everyday non-clinical
              companionship and scheduled nursing support.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card className="bg-[#FFFFFF]">
              <CardContent className="p-6 sm:p-8 space-y-4">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-[#DCE5DA] text-[#173D32]">
                  <HeartHandshake className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A6336]">
                    Non-Clinical Everyday Support
                  </p>
                  <h3 className="font-heading text-[22px] font-semibold text-[#173D32]">
                    Companionship Support
                  </h3>
                </div>
                <p className="text-[14px] text-[#565E59] leading-[1.65]">
                  {settings.companionshipExplanation}
                </p>
              </CardContent>
            </Card>

            <Card className="bg-[#FFFFFF]">
              <CardContent className="p-6 sm:p-8 space-y-4">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-[#F3EBDC] text-[#7A6336]">
                  <Stethoscope className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A6336]">
                    Clinical Scope Within Guidelines
                  </p>
                  <h3 className="font-heading text-[22px] font-semibold text-[#173D32]">
                    Professional Nursing Support
                  </h3>
                </div>
                <p className="text-[14px] text-[#565E59] leading-[1.65]">
                  {settings.nursingExplanation}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Prominent 90-Minute Nursing Visit FAQ */}
          <div className="rounded-lg border border-[#B69A65]/45 bg-[#FFFFFF] p-6 sm:p-8 agapi-card-shadow">
            <div className="flex items-start gap-4">
              <div className="hidden sm:inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#F3EBDC] text-[#7A6336]">
                <HelpCircle className="h-5 w-5" />
              </div>
              <div className="space-y-2.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A6336]">
                  Common Question
                </p>
                <h3 className="font-heading text-[20px] sm:text-[22px] font-semibold text-[#173D32]">
                  {settings.ninetyMinFaqQuestion}
                </h3>
                <p className="text-[14px] sm:text-[15px] text-[#282D2A] leading-[1.65]">
                  {settings.ninetyMinFaqAnswer}
                </p>
                <p className="text-[12px] text-[#6E7671] pt-1">
                  Note: Not every medical procedure is included in every visit, and
                  AGAPI does not offer virtual or in-person doctor consultations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}
    </div>
  );
}
