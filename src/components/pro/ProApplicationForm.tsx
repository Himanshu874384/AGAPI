"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2, FileUp, ShieldAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldLabel, Input, Textarea } from "@/components/ui/input";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

interface UploadedDoc {
  documentType: string;
  fileName: string;
  storagePath: string;
}

export function ProApplicationForm({
  isAuthenticated,
  authUserId,
  defaultName,
  defaultEmail,
  defaultPhone,
  kanpurAreas,
}: {
  isAuthenticated: boolean;
  authUserId?: string;
  defaultName: string;
  defaultEmail: string;
  defaultPhone: string;
  kanpurAreas: { locality_name: string; pin_code: string }[];
}) {
  const router = useRouter();
  const uniquePins = Array.from(
    new Map(kanpurAreas.map((a) => [a.pin_code, a])).values()
  );

  const [fullName, setFullName] = useState(defaultName);
  const [phone, setPhone] = useState(defaultPhone);
  const [city, setCity] = useState("Kanpur");
  const [serviceCategory, setServiceCategory] = useState("nurse");
  const [qualifications, setQualifications] = useState("");
  const [experienceYears, setExperienceYears] = useState("2");
  const [registrationNumber, setRegistrationNumber] = useState("");
  const [bio, setBio] = useState("");
  const [selectedPins, setSelectedPins] = useState<string[]>([]);
  const [availabilityNotes, setAvailabilityNotes] = useState("");
  const [bankHolder, setBankHolder] = useState("");
  const [bankLast4, setBankLast4] = useState("");
  const [bankIfsc, setBankIfsc] = useState("");

  const [docType, setDocType] = useState("aadhaar_id");
  const [documents, setDocuments] = useState<UploadedDoc[]>([]);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function togglePin(pin: string) {
    setSelectedPins((prev) =>
      prev.includes(pin) ? prev.filter((p) => p !== pin) : [...prev, pin]
    );
  }

  async function handleDocUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !authUserId) return;
    setError(null);
    setUploading(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const storagePath = `${authUserId}/${Date.now()}-${safeName}`;
      const { error: uploadErr } = await supabase.storage
        .from("professional-docs")
        .upload(storagePath, file, { upsert: false });

      if (uploadErr) {
        setError("Document upload failed. Allowed: PDF, JPG, PNG (max 10MB).");
        return;
      }

      setDocuments((prev) => [
        ...prev,
        {
          documentType: docType,
          fileName: file.name,
          storagePath,
        },
      ]);
    } catch {
      setError("Unable to upload document.");
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (selectedPins.length === 0) {
      setError("Please select at least one Kanpur PIN code you can serve.");
      return;
    }
    if (documents.length === 0) {
      setError("Please upload at least one identity or qualification document.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/pro/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          city,
          serviceCategory,
          qualifications,
          experienceYears: Number(experienceYears),
          registrationNumber: registrationNumber || undefined,
          bio: bio || undefined,
          servicePinCodes: selectedPins,
          availabilityNotes: availabilityNotes || undefined,
          bankAccountHolder: bankHolder || undefined,
          bankAccountLast4: bankLast4 || undefined,
          bankIfsc: bankIfsc || undefined,
          documents,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit application.");
        setSubmitting(false);
        return;
      }
      router.push("/pro/status");
      router.refresh();
    } catch {
      setError("Unexpected error submitting application.");
      setSubmitting(false);
    }
  }

  if (!isAuthenticated) {
    return (
      <Card className="bg-[#FFFFFF]">
        <CardContent className="p-8 text-center space-y-4">
          <h2 className="tracking-tight text-2xl font-semibold text-[#173D32]">
            Create or Sign In to Your Account First
          </h2>
          <p className="text-sm text-[#565E59] max-w-md mx-auto">
            To protect your identity and qualification documents inside private
            storage, please sign in or create an account before completing the
            Care Partner application.
          </p>
          <div className="flex justify-center gap-3">
            <Button variant="primary" asChild>
              <Link href="/login?next=/pro/apply">Sign In</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/register?next=/pro/apply">Create Account</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-[#FFFFFF]">
      <CardHeader>
        <CardTitle className="text-3xl">Care Partner Application</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="rounded-lg border border-[#E4BABA] bg-[#F9EAEA] p-3 text-sm text-[#173D32] flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="rounded-lg border border-[#B69A65]/45 bg-[#F3EBDC]/70 p-4 text-xs text-[#282D2A] flex items-start gap-2">
            <ShieldAlert className="h-4 w-4 mt-0.5 text-[#7A6336] shrink-0" />
            <span>
              Submitting this form does <strong>not</strong> make your profile
              active or verified. All documents and qualifications are reviewed by
              an AGAPI administrator before any bookings are assigned.
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <FieldLabel htmlFor="pro-name">Full Name *</FieldLabel>
              <Input
                id="pro-name"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>
            <div>
              <FieldLabel htmlFor="pro-phone">Mobile Number (+91) *</FieldLabel>
              <Input
                id="pro-phone"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="98XXXXXXXX"
              />
            </div>
            <div>
              <FieldLabel htmlFor="pro-email">Email</FieldLabel>
              <Input id="pro-email" value={defaultEmail} disabled />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <FieldLabel htmlFor="pro-cat">Service Category *</FieldLabel>
              <select
                id="pro-cat"
                value={serviceCategory}
                onChange={(e) => setServiceCategory(e.target.value)}
                className="flex h-11 w-full rounded-lg border border-[#DDD7CA] bg-[#FFFFFF] px-3 text-sm text-[#173D32]"
              >
                <option value="nurse">Nurse (Home Nursing)</option>
                <option value="physiotherapist">Physiotherapist</option>
                <option value="pathology_collector">
                  Pathology Collection Partner
                </option>
                <option value="companion">Elderly Care Companion</option>
              </select>
            </div>
            <div>
              <FieldLabel htmlFor="pro-exp">Experience (Years) *</FieldLabel>
              <Input
                id="pro-exp"
                type="number"
                min={0}
                max={60}
                required
                value={experienceYears}
                onChange={(e) => setExperienceYears(e.target.value)}
              />
            </div>
            <div>
              <FieldLabel htmlFor="pro-city">City *</FieldLabel>
              <Input
                id="pro-city"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <FieldLabel htmlFor="pro-qual">
                Qualifications / Training *
              </FieldLabel>
              <Input
                id="pro-qual"
                required
                value={qualifications}
                onChange={(e) => setQualifications(e.target.value)}
                placeholder="e.g., B.Sc. Nursing / BPT / DMLT / Caregiver Training"
              />
            </div>
            <div>
              <FieldLabel htmlFor="pro-reg">
                Council / Lab Registration Number (if applicable)
              </FieldLabel>
              <Input
                id="pro-reg"
                value={registrationNumber}
                onChange={(e) => setRegistrationNumber(e.target.value)}
                placeholder="Registration / License ID"
              />
            </div>
          </div>

          <div>
            <FieldLabel htmlFor="pro-bio">Brief Introduction</FieldLabel>
            <Textarea
              id="pro-bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Share your elder-care experience, languages spoken (Hindi/English), and approach..."
            />
          </div>

          <div className="space-y-2">
            <FieldLabel>Kanpur Service PIN Codes You Cover *</FieldLabel>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
              {uniquePins.map((area) => {
                const checked = selectedPins.includes(area.pin_code);
                return (
                  <button
                    key={area.pin_code}
                    type="button"
                    onClick={() => togglePin(area.pin_code)}
                    className={`rounded-lg border px-3 py-2 text-left text-xs transition-colors cursor-pointer tabular-nums ${
                      checked
                        ? "border-[#173D32] bg-[#F5F1E8] text-[#173D32] font-semibold"
                        : "border-[#DDD7CA] bg-[#F5F1E8] text-[#565E59]"
                    }`}
                  >
                    {area.pin_code} · {area.locality_name.split("&")[0]}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <FieldLabel htmlFor="pro-avail">
              Weekly Availability Schedule
            </FieldLabel>
            <Input
              id="pro-avail"
              value={availabilityNotes}
              onChange={(e) => setAvailabilityNotes(e.target.value)}
              placeholder="e.g., Mon–Sat, 7:00 AM to 6:00 PM"
            />
          </div>

          {/* Payout Details (Masked Last 4 Only) */}
          <div className="rounded-lg border border-[#DDD7CA] bg-[#F5F1E8] p-4 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#173D32]">
              Bank Payout Reference (optional at application)
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div>
                <FieldLabel htmlFor="bk-holder">Account Holder Name</FieldLabel>
                <Input
                  id="bk-holder"
                  value={bankHolder}
                  onChange={(e) => setBankHolder(e.target.value)}
                />
              </div>
              <div>
                <FieldLabel htmlFor="bk-last4">
                  Account Last 4 Digits Only
                </FieldLabel>
                <Input
                  id="bk-last4"
                  maxLength={4}
                  value={bankLast4}
                  onChange={(e) =>
                    setBankLast4(e.target.value.replace(/\D/g, "").slice(0, 4))
                  }
                  placeholder="1234"
                  className="tabular-nums"
                />
              </div>
              <div>
                <FieldLabel htmlFor="bk-ifsc">IFSC Code</FieldLabel>
                <Input
                  id="bk-ifsc"
                  value={bankIfsc}
                  onChange={(e) => setBankIfsc(e.target.value.toUpperCase())}
                  placeholder="SBIN0000XXX"
                />
              </div>
            </div>
          </div>

          {/* Document Uploads */}
          <div className="rounded-lg border border-[#DDD7CA] bg-[#F5F1E8] p-4 space-y-3">
            <p className="text-sm font-semibold text-[#173D32]">
              Upload Verification Documents *
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
              <select
                value={docType}
                onChange={(e) => setDocType(e.target.value)}
                aria-label="Document Type"
                className="flex h-10 rounded-lg border border-[#DDD7CA] bg-[#FFFFFF] px-3 text-xs text-[#173D32]"
              >
                <option value="aadhaar_id">Government ID (Aadhaar / Voter ID)</option>
                <option value="nursing_license">Nursing Registration / Degree</option>
                <option value="physio_degree">Physiotherapy Degree (BPT/MPT)</option>
                <option value="lab_authorization">Partner Lab Authorization</option>
                <option value="certificate">Caregiving Certificate</option>
              </select>

              <label className="inline-flex items-center gap-2 rounded-lg border border-[#173D32] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#173D32] cursor-pointer hover:bg-[#F5F1E8]">
                <FileUp className="h-4 w-4" />
                <span>{uploading ? "Uploading..." : "Upload Document"}</span>
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png,.webp"
                  onChange={handleDocUpload}
                  className="hidden"
                />
              </label>
            </div>

            {documents.length > 0 && (
              <ul className="space-y-1.5 pt-2">
                {documents.map((doc, idx) => (
                  <li
                    key={`${doc.storagePath}-${idx}`}
                    className="flex items-center gap-2 text-xs text-[#173D32]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>
                      {doc.documentType}: {doc.fileName}
                    </span>
                    <Badge variant="sage">Uploaded</Badge>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={submitting}
          >
            {submitting
              ? "Submitting Application..."
              : "Submit Care Partner Application"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
