import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/section-header";
import { publicEnv } from "@/lib/env";

const DEV_SAMPLE_TESTIMONIALS = [
  {
    id: "sample-1",
    quote:
      "[Sample Placeholder] Having structured updates after my father's physiotherapy visits in Swaroop Nagar gave our family real peace of mind from Bengaluru.",
    attribution: "Sample Family Profile",
    role: "Out-of-City Daughter · Physiotherapy at Home",
  },
  {
    id: "sample-2",
    quote:
      "[Sample Placeholder] Knowing someone vetted and respectful checks in on my mother for evening walks and conversation makes daily distance easier.",
    attribution: "Sample Family Profile",
    role: "NRI Son · Elderly Companionship",
  },
  {
    id: "sample-3",
    quote:
      "[Sample Placeholder] Morning sample collection at home saved my parents an exhausting clinic wait, and the digital update reached us the same day.",
    attribution: "Sample Family Profile",
    role: "Kanpur Household · Pathology Collection",
  },
];

/**
 * Strictly gated by NEXT_PUBLIC_ENABLE_DEV_SAMPLE_CONTENT in non-production only.
 * Never fabricates customer reviews in production.
 */
export function SampleTestimonialsSection() {
  if (!publicEnv.isDevSampleEnabled) {
    return null;
  }

  return (
    <section className="bg-[#DCE5DA]/45 border-t border-[#DDD7CA] py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col items-center gap-3">
          <Badge variant="warning">
            Development Preview Only — Hidden in Production
          </Badge>
          <SectionHeader
            eyebrow="Family Perspectives"
            title="Voices From Families We Serve"
            description="Layout preview for post-visit reviews. Only verified customer feedback appears in production."
          />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {DEV_SAMPLE_TESTIMONIALS.map((item) => (
            <Card key={item.id} className="border-dashed border-[#B69A65]/60">
              <CardContent className="p-6 flex h-full flex-col justify-between space-y-5">
                <p className="text-[14px] text-[#282D2A] leading-[1.65] italic">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="border-t border-[#E8E3D9] pt-3">
                  <p className="text-[13px] font-semibold text-[#173D32]">
                    {item.attribution}
                  </p>
                  <p className="text-[12px] text-[#6E7671]">{item.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
