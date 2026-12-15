import { Quote } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/ui/section-header";
import { publicEnv } from "@/lib/env";

const DEV_SAMPLE_TESTIMONIALS = [
  {
    id: "sample-1",
    quote:
      "[Sample Placeholder] Having structured updates after my father's physiotherapy visits in Swaroop Nagar gave our family real peace of mind from Bengaluru.",
    attribution: "Sample Family Profile",
    role: "Out-of-City Daughter · Physiotherapy",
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
    role: "Kanpur Household · Pathology",
  },
];

/**
 * Strictly obeys AGAPI authenticity rules:
 * Never displays fabricated customer reviews on the live production website.
 * Uses DESIGN.md testimonial-card (3-up #ffffff 16px shadow-level-3 cards + 59px #fdedf3 avatar disc).
 */
export function SampleTestimonialsSection() {
  if (!publicEnv.isDevSampleEnabled) {
    return null;
  }

  return (
    <section className="py-16 bg-[#ffffff] border-t border-[#e7e7e9]">
      <div className="mx-auto max-w-[1152px] px-4 sm:px-6 space-y-10">
        <div className="flex flex-col items-center gap-3">
          <Badge variant="warning">
            Dev Preview Only — Hidden in Production Until Real Reviews Exist
          </Badge>
          <SectionHeader
            eyebrow="Family Stories"
            title="Voices From Families We Serve"
            description="Layout preview for post-visit reviews. Only real customer reviews appear once approved for publication."
          />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {DEV_SAMPLE_TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="rounded-[16px] bg-[#ffffff] p-[32px] shadow-level-3 border border-[#e7e7e9]/70 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <Quote className="h-6 w-6 text-[#ea4c89]" />
                <p className="text-[16px] font-normal leading-[22px] text-[#000000]">
                  {item.quote}
                </p>
              </div>

              <div className="flex items-center gap-3.5 pt-2">
                <div className="h-[59px] w-[59px] shrink-0 rounded-full bg-[#fdedf3] flex items-center justify-center text-[14px] font-bold text-[#ea4c89]">
                  AG
                </div>
                <div>
                  <p className="text-[14px] font-bold text-[#0d0c22]">
                    {item.attribution}
                  </p>
                  <p className="text-[12px] text-[#98959f]">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
