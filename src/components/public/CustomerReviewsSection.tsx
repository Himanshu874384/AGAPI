import Link from "next/link";
import { ShieldCheck, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/section-header";
import { SampleTestimonialsSection } from "@/components/public/SampleTestimonialsSection";
import { publicEnv } from "@/lib/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";

interface PublishedReview {
  id: string;
  rating: number;
  comment: string | null;
  created_at: string;
  services_label: string;
}

export async function CustomerReviewsSection() {
  let reviews: PublishedReview[] = [];

  try {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase
      .from("reviews")
      .select("id, rating, comment, created_at")
      .eq("is_published", true)
      .not("comment", "is", null)
      .order("created_at", { ascending: false })
      .limit(3);

    reviews = (data ?? []).map((r) => ({
      id: r.id,
      rating: r.rating,
      comment: r.comment,
      created_at: r.created_at,
      services_label: "Verified AGAPI Family Visit",
    }));
  } catch {
    reviews = [];
  }

  if (reviews.length > 0) {
    return (
      <section className="bg-[#DCE5DA]/45 border-t border-[#DDD7CA] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrow="Customer Reviews"
            title="Verified Family Experiences"
            description="Feedback shared directly by families after completed home care visits."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {reviews.map((rev) => (
              <Card key={rev.id} className="bg-[#FFFFFF]">
                <CardContent className="p-6 flex h-full flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div
                      className="flex items-center gap-1"
                      aria-label={`Rated ${rev.rating} out of 5`}
                    >
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`h-4 w-4 ${
                            star <= rev.rating
                              ? "fill-[#B69A65] text-[#B69A65]"
                              : "text-[#C9C1B2]"
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-[14px] text-[#282D2A] leading-[1.65]">
                      &ldquo;{rev.comment}&rdquo;
                    </p>
                  </div>
                  <p className="border-t border-[#E8E3D9] pt-3 text-[12px] font-medium text-[#565E59]">
                    {rev.services_label}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (publicEnv.isDevSampleEnabled) {
    return <SampleTestimonialsSection />;
  }

  return (
    <section className="bg-[#DCE5DA]/40 border-t border-[#DDD7CA] py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-[#C6D3C3] bg-[#FFFFFF] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 agapi-card-shadow">
          <div className="flex items-start gap-3.5">
            <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#DCE5DA] text-[#173D32]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A6336]">
                Customer Reviews
              </p>
              <h2 className="font-heading text-[20px] font-semibold text-[#173D32]">
                Genuine Family Feedback Only
              </h2>
              <p className="text-[14px] text-[#565E59] leading-[1.6]">
                AGAPI publishes only verified reviews submitted by families
                after completed visits—never fabricated ratings or placeholders.
              </p>
            </div>
          </div>
          <Link
            href="/dashboard"
            rel="nofollow"
            className="text-[13px] font-medium text-[#173D32] hover:underline shrink-0"
          >
            Family Dashboard →
          </Link>
        </div>
      </div>
    </section>
  );
}
