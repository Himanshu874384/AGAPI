"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  FileUp,
  Info,
  MapPin,
  Plus,
  UserCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldLabel, Input, Textarea } from "@/components/ui/input";
import { CityInterestForm } from "@/components/public/CityInterestForm";
import {
  COMMON_INDIAN_EXPANSION_CITIES,
  evaluateServiceAvailability,
} from "@/config/cities";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { formatINR } from "@/lib/utils";

export interface WizardService {
  id: string;
  slug: string;
  name: string;
  category_type: string;
  short_description: string;
  scope_disclaimer: string;
  requires_prescription_optional: boolean;
  pricing: {
    id: string;
    tier_name: string;
    duration_minutes: number;
    price_paise: number;
    is_indicative: boolean;
  }[];
}

export interface WizardElder {
  id: string;
  full_name: string;
  age: number;
  relationship_to_customer: string;
  emergency_contact_name: string;
  emergency_contact_phone: string;
}

export interface WizardAddress {
  id: string;
  label: string;
  address_line_1: string;
  city: string;
  pin_code: string;
}

export interface WizardServiceArea {
  id: string;
  locality_name: string;
  pin_code: string;
}

interface BookingWizardProps {
  services: WizardService[];
  serviceAreas: WizardServiceArea[];
  initialServiceSlug?: string;
  isAuthenticated: boolean;
  authUserId?: string;
  initialElders: WizardElder[];
  initialAddresses: WizardAddress[];
}

const TIME_SLOTS = [
  "Morning (7:00 AM – 10:00 AM)",
  "Mid-Morning (10:00 AM – 1:00 PM)",
  "Afternoon (2:00 PM – 5:00 PM)",
  "Evening (5:00 PM – 8:00 PM)",
  "Day Shift (8:00 AM – 8:00 PM)",
];

export function BookingWizard({
  services,
  serviceAreas,
  initialServiceSlug,
  isAuthenticated,
  authUserId,
  initialElders,
  initialAddresses,
}: BookingWizardProps) {
  const router = useRouter();
  const defaultService =
    services.find((s) => s.slug === initialServiceSlug) ?? services[0];

  const hasSavedActiveAddress = useMemo(
    () =>
      initialAddresses.some((addr) =>
        serviceAreas.some((area) => area.pin_code === addr.pin_code)
      ),
    [initialAddresses, serviceAreas]
  );

  const [locationInput, setLocationInput] = useState(
    hasSavedActiveAddress ? initialAddresses[0]?.city || "Kanpur" : ""
  );
  const [locationStatus, setLocationStatus] = useState<
    "pending" | "eligible" | "unavailable"
  >(hasSavedActiveAddress ? "eligible" : "pending");
  const [checkedLocationLabel, setCheckedLocationLabel] = useState(
    hasSavedActiveAddress ? "Kanpur, Uttar Pradesh" : ""
  );
  const [showWaitlistForm, setShowWaitlistForm] = useState(false);

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedServiceId, setSelectedServiceId] = useState(
    defaultService?.id ?? ""
  );
  const [selectedPricingId, setSelectedPricingId] = useState(
    defaultService?.pricing[0]?.id ?? ""
  );

  const todayIST = new Date().toLocaleDateString("en-CA", {
    timeZone: "Asia/Kolkata",
  });
  const [preferredDate, setPreferredDate] = useState(todayIST);
  const [preferredTimeSlot, setPreferredTimeSlot] = useState(TIME_SLOTS[1]);

  const [elders, setElders] = useState<WizardElder[]>(initialElders);
  const [selectedElderId, setSelectedElderId] = useState(
    initialElders[0]?.id ?? ""
  );
  const [showAddElder, setShowAddElder] = useState(initialElders.length === 0);

  // Inline new elder state
  const [elderName, setElderName] = useState("");
  const [elderAge, setElderAge] = useState("70");
  const [elderRelation, setElderRelation] = useState("Mother");
  const [elderPhone, setElderPhone] = useState("");
  const [emgName, setEmgName] = useState("");
  const [emgPhone, setEmgPhone] = useState("");
  const [savingElder, setSavingElder] = useState(false);

  const [addresses, setAddresses] = useState<WizardAddress[]>(initialAddresses);
  const [selectedAddressId, setSelectedAddressId] = useState(
    initialAddresses[0]?.id ?? ""
  );
  const [showAddAddress, setShowAddAddress] = useState(
    initialAddresses.length === 0
  );

  // Inline new address state
  const [addrLabel, setAddrLabel] = useState("Parents Home");
  const [addrLine1, setAddrLine1] = useState("");
  const [addrLandmark, setAddrLandmark] = useState("");
  const [addrPin, setAddrPin] = useState("");
  const [savingAddress, setSavingAddress] = useState(false);

  // Requirements & Prescription
  const [requirementsSummary, setRequirementsSummary] = useState("");
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [prescriptionPath, setPrescriptionPath] = useState("");
  const [uploadingRx, setUploadingRx] = useState(false);
  const [consentAccepted, setConsentAccepted] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const currentService = useMemo(
    () => services.find((s) => s.id === selectedServiceId) ?? services[0],
    [services, selectedServiceId]
  );

  const currentPricing = useMemo(
    () =>
      currentService?.pricing.find((p) => p.id === selectedPricingId) ??
      currentService?.pricing[0],
    [currentService, selectedPricingId]
  );

  const currentElder = elders.find((e) => e.id === selectedElderId);
  const currentAddress = addresses.find((a) => a.id === selectedAddressId);
  const matchedPinAreas = serviceAreas.filter(
    (a) => a.pin_code === addrPin.trim()
  );

  function handleServiceSelect(service: WizardService) {
    setSelectedServiceId(service.id);
    setSelectedPricingId(service.pricing[0]?.id ?? "");
  }

  async function handleSaveElder() {
    setError(null);
    setSavingElder(true);
    try {
      const res = await fetch("/api/customer/elders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: elderName,
          age: Number(elderAge),
          relationshipToCustomer: elderRelation,
          phone: elderPhone || undefined,
          emergencyContactName: emgName,
          emergencyContactPhone: emgPhone,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to save elderly profile.");
        return;
      }
      setElders((prev) => [data.elder, ...prev]);
      setSelectedElderId(data.elder.id);
      setShowAddElder(false);
      setElderName("");
      setElderPhone("");
      setEmgName("");
      setEmgPhone("");
    } catch {
      setError("Failed to save elderly profile.");
    } finally {
      setSavingElder(false);
    }
  }

  async function handleSaveAddress() {
    setError(null);
    setSavingAddress(true);
    try {
      const res = await fetch("/api/customer/addresses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          label: addrLabel,
          addressLine1: addrLine1,
          landmark: addrLandmark || undefined,
          city: "Kanpur",
          state: "Uttar Pradesh",
          pinCode: addrPin,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to save Kanpur address.");
        return;
      }
      setAddresses((prev) => [data.address, ...prev]);
      setSelectedAddressId(data.address.id);
      setShowAddAddress(false);
      setAddrLine1("");
      setAddrLandmark("");
      setAddrPin("");
    } catch {
      setError("Failed to save address.");
    } finally {
      setSavingAddress(false);
    }
  }

  async function handlePrescriptionUpload(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];
    if (!file || !authUserId) return;
    setError(null);
    setUploadingRx(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const storagePath = `${authUserId}/${Date.now()}-${safeName}`;
      const { error: uploadError } = await supabase.storage
        .from("prescriptions")
        .upload(storagePath, file, { upsert: false });

      if (uploadError) {
        setError("Failed to upload file. Max 10MB (PDF, JPG, PNG).");
        return;
      }
      setPrescriptionPath(storagePath);
    } catch {
      setError("Unable to upload prescription.");
    } finally {
      setUploadingRx(false);
    }
  }

  async function handleSubmitBooking() {
    setError(null);
    if (!consentAccepted) {
      setError("Please accept the care coordination consent to continue.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId: currentService?.id,
          pricingId: currentPricing?.id,
          elderlyProfileId: selectedElderId,
          addressId: selectedAddressId,
          preferredDate,
          preferredTimeSlot,
          requirementsSummary,
          specialInstructions: specialInstructions || undefined,
          prescriptionStoragePath: prescriptionPath || undefined,
          consentAccepted: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit booking request.");
        setSubmitting(false);
        return;
      }
      router.push(`/book/confirmation/${data.referenceId}`);
    } catch {
      setError("Unexpected error submitting booking.");
      setSubmitting(false);
    }
  }

  const liveSeedAreas = useMemo(
    () =>
      serviceAreas.map((a) => ({
        city: "Kanpur",
        state: "Uttar Pradesh",
        localityName: a.locality_name,
        pinCode: a.pin_code,
        isActive: true,
      })),
    [serviceAreas]
  );

  function handleCheckLocation(inputOverride?: string) {
    const raw = (inputOverride ?? locationInput).trim();
    if (!raw) return;
    setError(null);
    setShowWaitlistForm(false);

    const res = evaluateServiceAvailability(raw, liveSeedAreas);
    if (res.available) {
      setLocationStatus("eligible");
      setCheckedLocationLabel(
        res.matchedAreas && res.matchedAreas.length === 1
          ? `${res.matchedCity?.city ?? "Kanpur"}, ${res.matchedCity?.state ?? "Uttar Pradesh"} (${res.matchedAreas[0].localityName} · ${res.matchedAreas[0].pinCode})`
          : `${res.matchedCity?.city ?? "Kanpur"}, ${res.matchedCity?.state ?? "Uttar Pradesh"}`
      );
      if (/^\d{6}$/.test(raw) && !addrPin) {
        setAddrPin(raw);
      }
    } else {
      setLocationStatus("unavailable");
      setCheckedLocationLabel(raw);
    }
  }

  return (
    <div className="space-y-6">
      {/* Location Eligibility Gate */}
      <Card className="bg-[#FFFFFF] border-[#DDD7CA]">
        <CardContent className="p-5 sm:p-6 space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A6336]">
                Step 0 · Service Availability Check
              </p>
              <h2 className="font-heading text-[18px] font-semibold text-[#173D32]">
                Where does your elderly family member reside?
              </h2>
            </div>

            {locationStatus === "eligible" && (
              <div className="flex items-center gap-2">
                <Badge variant="success">
                  Serving: {checkedLocationLabel}
                </Badge>
                <button
                  type="button"
                  onClick={() => {
                    setLocationStatus("pending");
                    setShowWaitlistForm(false);
                  }}
                  className="text-[12px] font-medium text-[#173D32] underline cursor-pointer"
                >
                  Change city / PIN
                </button>
              </div>
            )}
          </div>

          {locationStatus !== "eligible" && (
            <div className="space-y-4">
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <Input
                  type="text"
                  value={locationInput}
                  onChange={(e) => setLocationInput(e.target.value)}
                  placeholder="Enter city name (e.g., Kanpur, Lucknow, Delhi) or 6-digit PIN code"
                  aria-label="Enter city or 6-digit PIN code"
                  className="flex-1"
                />
                <Button
                  type="button"
                  variant="primary"
                  size="lg"
                  onClick={() => handleCheckLocation()}
                >
                  Check Availability
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-[12px]">
                <span className="text-[#6E7671]">Quick select:</span>
                <button
                  type="button"
                  onClick={() => {
                    setLocationInput("Kanpur");
                    handleCheckLocation("Kanpur");
                  }}
                  className="rounded-md border border-[#173D32]/30 bg-[#DCE5DA]/60 px-2.5 py-1 font-medium text-[#173D32] hover:bg-[#DCE5DA] cursor-pointer"
                >
                  Kanpur (Active)
                </button>
                {COMMON_INDIAN_EXPANSION_CITIES.slice(0, 4).map((city) => (
                  <button
                    key={city}
                    type="button"
                    onClick={() => {
                      setLocationInput(city);
                      handleCheckLocation(city);
                    }}
                    className="rounded-md border border-[#DDD7CA] bg-[#F5F1E8]/70 px-2.5 py-1 text-[#565E59] hover:text-[#173D32] cursor-pointer"
                  >
                    {city}
                  </button>
                ))}
              </div>

              {locationStatus === "unavailable" && (
                <div className="rounded-lg border border-[#B69A65]/45 bg-[#F3EBDC]/60 p-5 space-y-4">
                  <div className="space-y-1.5">
                    <p className="font-heading text-[17px] font-semibold text-[#173D32]">
                      Not yet operational in {checkedLocationLabel}
                    </p>
                    <p className="text-[14px] text-[#282D2A] leading-[1.6]">
                      AGAPI is not operational in your city yet. We&apos;re
                      working hard to bring trusted elder care closer to your
                      family.
                    </p>
                  </div>

                  {!showWaitlistForm ? (
                    <Button
                      type="button"
                      variant="primary"
                      size="md"
                      onClick={() => setShowWaitlistForm(true)}
                    >
                      Express Interest in Future Availability
                    </Button>
                  ) : (
                    <CityInterestForm
                      requestedLocation={checkedLocationLabel}
                      compact
                    />
                  )}
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {locationStatus === "eligible" && (
        <>
      {/* Stepper */}
      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4 rounded-lg bg-[#FFFFFF] p-1.5 border border-[#DDD7CA]">
        {[
          { num: 1, label: "1. Service & Slot" },
          { num: 2, label: "2. Parent & Address" },
          { num: 3, label: "3. Care Notes" },
          { num: 4, label: "4. Review & Submit" },
        ].map((item) => (
          <button
            key={item.num}
            type="button"
            onClick={() => {
              if (item.num < step) setStep(item.num as 1 | 2 | 3 | 4);
            }}
            className={`rounded-md px-3.5 py-2.5 text-center text-[12px] font-semibold transition-colors ${
              step === item.num
                ? "bg-[#173D32] text-[#FFFFFF]"
                : item.num < step
                  ? "bg-[#DCE5DA]/60 border border-[#C5D4C1] text-[#173D32] cursor-pointer"
                  : "text-[#565E59]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {error && (
        <div className="rounded-lg border border-[#E4BABA] bg-[#F9EAEA] p-4 text-sm text-[#8B2E2A] flex items-start gap-2.5">
          <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* STEP 1 */}
      {step === 1 && (
        <Card className="bg-[#FFFFFF]">
          <CardHeader>
            <CardTitle>Choose a Service &amp; Preferred Appointment</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {services.map((service) => {
                const active = service.id === currentService?.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => handleServiceSelect(service)}
                    className={`rounded-lg border p-4 text-left transition-all cursor-pointer ${
                      active
                        ? "border-[#173D32] bg-[#F5F1E8] ring-1 ring-[#173D32]"
                        : "border-[#DDD7CA] bg-[#F5F1E8]/50 hover:border-[#173D32]/40"
                    }`}
                  >
                    <p className="tracking-tight text-xl font-semibold text-[#173D32]">
                      {service.name}
                    </p>
                    <p className="mt-1 text-xs text-[#565E59]">
                      {service.short_description}
                    </p>
                  </button>
                );
              })}
            </div>

            {currentService && (
              <div className="space-y-3">
                <FieldLabel>Select Duration / Option</FieldLabel>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {currentService.pricing.map((tier) => {
                    const active = tier.id === currentPricing?.id;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setSelectedPricingId(tier.id)}
                        className={`rounded-lg border p-4 text-left transition-colors cursor-pointer ${
                          active
                            ? "border-[#173D32] bg-[#FFFFFF] ring-2 ring-[#173D32]/20"
                            : "border-[#DDD7CA] bg-[#F5F1E8]/60"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-[#173D32]">
                            {tier.tier_name}
                          </span>
                          <span className="text-base font-bold text-[#173D32] tabular-nums">
                            {formatINR(tier.price_paise)}
                          </span>
                        </div>
                        <p className="text-xs text-[#6E7671] mt-1">
                          {tier.is_indicative
                            ? "Indicative Kanpur pricing — confirmed by coordinator"
                            : "Standard rate"}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <FieldLabel htmlFor="pref-date">Preferred Date *</FieldLabel>
                <div className="relative">
                  <Input
                    id="pref-date"
                    type="date"
                    min={todayIST}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="tabular-nums"
                  />
                </div>
              </div>
              <div>
                <FieldLabel htmlFor="pref-slot">Preferred Time Slot *</FieldLabel>
                <select
                  id="pref-slot"
                  value={preferredTimeSlot}
                  onChange={(e) => setPreferredTimeSlot(e.target.value)}
                  className="flex h-11 w-full rounded-lg border border-[#DDD7CA] bg-[#FFFFFF] px-3.5 text-sm text-[#173D32]"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {currentService && (
              <div className="rounded-md border border-[#B69A65]/40 bg-[#F3EBDC]/60 p-3.5 text-xs text-[#282D2A] flex items-start gap-2">
                <Info className="h-4 w-4 mt-0.5 text-[#7A6336] shrink-0" />
                <span>{currentService.scope_disclaimer}</span>
              </div>
            )}

            <div className="flex justify-end">
              <Button
                type="button"
                variant="primary"
                size="lg"
                onClick={() => {
                  setError(null);
                  setStep(2);
                }}
              >
                <span>Continue to Parent &amp; Address</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <Card className="bg-[#FFFFFF]">
          <CardHeader>
            <CardTitle>Parent Profile &amp; Kanpur Address</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {!isAuthenticated ? (
              <div className="rounded-lg border border-[#C5D4C1] bg-[#DCE5DA]/45 p-6 text-center space-y-4">
                <UserCheck className="h-8 w-8 text-[#173D32] mx-auto" />
                <div className="space-y-1">
                  <h3 className="font-heading tracking-tight text-2xl font-semibold text-[#173D32]">
                    Sign in to save your parent&apos;s profile securely
                  </h3>
                  <p className="text-sm text-[#565E59] max-w-md mx-auto">
                    Your family dashboard stores elderly profiles, emergency
                    contacts, and Kanpur addresses safely under your account.
                  </p>
                </div>
                <div className="flex flex-wrap justify-center gap-3">
                  <Button variant="primary" size="md" asChild>
                    <Link
                      href={`/login?next=${encodeURIComponent(
                        `/book?service=${currentService?.slug ?? ""}`
                      )}`}
                    >
                      Sign In
                    </Link>
                  </Button>
                  <Button variant="outline" size="md" asChild>
                    <Link
                      href={`/register?next=${encodeURIComponent(
                        `/book?service=${currentService?.slug ?? ""}`
                      )}`}
                    >
                      Create Family Account
                    </Link>
                  </Button>
                </div>
              </div>
            ) : (
              <>
                {/* Elderly Profile Selection */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <FieldLabel className="mb-0">
                      Who is this care service for? *
                    </FieldLabel>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowAddElder((p) => !p)}
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>{showAddElder ? "Cancel" : "Add Parent / Elder"}</span>
                    </Button>
                  </div>

                  {elders.length > 0 && !showAddElder && (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {elders.map((elder) => (
                        <button
                          key={elder.id}
                          type="button"
                          onClick={() => setSelectedElderId(elder.id)}
                          className={`rounded-lg border p-4 text-left cursor-pointer ${
                            selectedElderId === elder.id
                              ? "border-[#173D32] bg-[#F5F1E8] ring-1 ring-[#173D32]"
                              : "border-[#DDD7CA] bg-[#F5F1E8]/50"
                          }`}
                        >
                          <p className="font-semibold text-[#173D32]">
                            {elder.full_name} ({elder.age} yrs)
                          </p>
                          <p className="text-xs text-[#565E59]">
                            {elder.relationship_to_customer} · Emergency:{" "}
                            {elder.emergency_contact_name}
                          </p>
                        </button>
                      ))}
                    </div>
                  )}

                  {showAddElder && (
                    <div className="rounded-lg border border-[#DDD7CA] bg-[#F5F1E8] p-4 space-y-4">
                      <p className="text-sm font-semibold text-[#173D32]">
                        Add Elderly Family Member
                      </p>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <div className="sm:col-span-2">
                          <FieldLabel htmlFor="e-name">Full Name *</FieldLabel>
                          <Input
                            id="e-name"
                            value={elderName}
                            onChange={(e) => setElderName(e.target.value)}
                            placeholder="e.g., Smt. Meera Mishra"
                          />
                        </div>
                        <div>
                          <FieldLabel htmlFor="e-age">Age *</FieldLabel>
                          <Input
                            id="e-age"
                            type="number"
                            min={50}
                            max={120}
                            value={elderAge}
                            onChange={(e) => setElderAge(e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <FieldLabel htmlFor="e-rel">Relationship *</FieldLabel>
                          <Input
                            id="e-rel"
                            value={elderRelation}
                            onChange={(e) => setElderRelation(e.target.value)}
                            placeholder="Mother / Father / Grandmother"
                          />
                        </div>
                        <div>
                          <FieldLabel htmlFor="e-phone">
                            Elder&apos;s Phone (optional)
                          </FieldLabel>
                          <Input
                            id="e-phone"
                            value={elderPhone}
                            onChange={(e) => setElderPhone(e.target.value)}
                            placeholder="98XXXXXXXX"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <FieldLabel htmlFor="emg-name">
                            Emergency Contact Name *
                          </FieldLabel>
                          <Input
                            id="emg-name"
                            value={emgName}
                            onChange={(e) => setEmgName(e.target.value)}
                            placeholder="Local relative or family member"
                          />
                        </div>
                        <div>
                          <FieldLabel htmlFor="emg-phone">
                            Emergency Contact Phone *
                          </FieldLabel>
                          <Input
                            id="emg-phone"
                            value={emgPhone}
                            onChange={(e) => setEmgPhone(e.target.value)}
                            placeholder="98XXXXXXXX"
                          />
                        </div>
                      </div>
                      <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        disabled={savingElder}
                        onClick={handleSaveElder}
                      >
                        {savingElder ? "Saving..." : "Save Elder Profile"}
                      </Button>
                    </div>
                  )}
                </div>

                {/* Address Selection */}
                <div className="space-y-3 border-t border-[#DDD7CA] pt-5">
                  <div className="flex items-center justify-between">
                    <FieldLabel className="mb-0">
                      Kanpur Service Address *
                    </FieldLabel>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowAddAddress((p) => !p)}
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>
                        {showAddAddress ? "Cancel" : "Add Kanpur Address"}
                      </span>
                    </Button>
                  </div>

                  {addresses.length > 0 && !showAddAddress && (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {addresses.map((addr) => (
                        <button
                          key={addr.id}
                          type="button"
                          onClick={() => setSelectedAddressId(addr.id)}
                          className={`rounded-lg border p-4 text-left cursor-pointer ${
                            selectedAddressId === addr.id
                              ? "border-[#173D32] bg-[#F5F1E8] ring-1 ring-[#173D32]"
                              : "border-[#DDD7CA] bg-[#F5F1E8]/50"
                          }`}
                        >
                          <p className="font-semibold text-[#173D32]">
                            {addr.label}
                          </p>
                          <p className="text-xs text-[#565E59] mt-0.5">
                            {addr.address_line_1}, {addr.city} —{" "}
                            <span className="tabular-nums">{addr.pin_code}</span>
                          </p>
                        </button>
                      ))}
                    </div>
                  )}

                  {showAddAddress && (
                    <div className="rounded-lg border border-[#DDD7CA] bg-[#F5F1E8] p-4 space-y-4">
                      <p className="text-sm font-semibold text-[#173D32]">
                        Add Kanpur Service Address
                      </p>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <FieldLabel htmlFor="a-label">Address Label *</FieldLabel>
                          <Input
                            id="a-label"
                            value={addrLabel}
                            onChange={(e) => setAddrLabel(e.target.value)}
                            placeholder="Parents Home"
                          />
                        </div>
                        <div>
                          <FieldLabel htmlFor="a-pin">Kanpur PIN Code *</FieldLabel>
                          <Input
                            id="a-pin"
                            maxLength={6}
                            value={addrPin}
                            onChange={(e) =>
                              setAddrPin(e.target.value.replace(/\D/g, "").slice(0, 6))
                            }
                            placeholder="e.g., 208002"
                            className="tabular-nums"
                          />
                          {addrPin.length === 6 && (
                            <p
                              className={`text-xs mt-1 ${
                                matchedPinAreas.length > 0
                                  ? "text-[#173D32]"
                                  : "text-[#173D32]"
                              }`}
                            >
                              {matchedPinAreas.length > 0
                                ? `Active Kanpur zone: ${matchedPinAreas
                                    .map((m) => m.locality_name)
                                    .join(", ")}`
                                : "PIN code not yet active in Kanpur launch coverage."}
                            </p>
                          )}
                        </div>
                      </div>
                      <div>
                        <FieldLabel htmlFor="a-line1">
                          House No., Street &amp; Locality *
                        </FieldLabel>
                        <Input
                          id="a-line1"
                          value={addrLine1}
                          onChange={(e) => setAddrLine1(e.target.value)}
                          placeholder="e.g., 7/112 Swaroop Nagar"
                        />
                      </div>
                      <div>
                        <FieldLabel htmlFor="a-landmark">
                          Nearby Landmark (optional)
                        </FieldLabel>
                        <Input
                          id="a-landmark"
                          value={addrLandmark}
                          onChange={(e) => setAddrLandmark(e.target.value)}
                          placeholder="e.g., Near Moti Jheel Gate"
                        />
                      </div>
                      <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        disabled={savingAddress}
                        onClick={handleSaveAddress}
                      >
                        {savingAddress ? "Saving..." : "Save Address"}
                      </Button>
                    </div>
                  )}
                </div>
              </>
            )}

            <div className="flex justify-between pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep(1)}
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back</span>
              </Button>
              {isAuthenticated && (
                <Button
                  type="button"
                  variant="primary"
                  onClick={() => {
                    if (!selectedElderId || !selectedAddressId) {
                      setError(
                        "Please select or save both an elderly profile and a Kanpur address."
                      );
                      return;
                    }
                    setError(null);
                    setStep(3);
                  }}
                >
                  <span>Continue to Care Notes</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* STEP 3 */}
      {step === 3 && (
        <Card className="bg-[#FFFFFF]">
          <CardHeader>
            <CardTitle>Care Requirements &amp; Special Instructions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div>
              <FieldLabel htmlFor="req-summary">
                Service Requirements Summary *
              </FieldLabel>
              <Textarea
                id="req-summary"
                value={requirementsSummary}
                onChange={(e) => setRequirementsSummary(e.target.value)}
                placeholder="Describe what support your parent needs (e.g., post-knee surgery mobility exercises, morning fasting blood sample, or afternoon companionship and walk)..."
              />
            </div>

            <div>
              <FieldLabel htmlFor="spec-inst">
                Special Instructions (language, mobility, timings, gate entry)
              </FieldLabel>
              <Textarea
                id="spec-inst"
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                placeholder="e.g., Father prefers Hindi conversation; please ring the ground floor bell."
              />
            </div>

            {currentService?.requires_prescription_optional && (
              <div className="rounded-lg border border-[#DDD7CA] bg-[#F5F1E8] p-4 space-y-2.5">
                <FieldLabel htmlFor="rx-upload" className="mb-0">
                  Upload Doctor&apos;s Prescription / Test Order (optional)
                </FieldLabel>
                <p className="text-xs text-[#6E7671]">
                  Stored securely in a private bucket accessible only to you,
                  operations admins, and your assigned care professional.
                </p>
                <div className="flex items-center gap-3">
                  <label className="inline-flex items-center gap-2 rounded-lg border border-[#173D32] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-[#173D32] cursor-pointer hover:bg-[#F5F1E8]">
                    <FileUp className="h-4 w-4" />
                    <span>{uploadingRx ? "Uploading..." : "Choose File"}</span>
                    <input
                      id="rx-upload"
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png,.webp"
                      onChange={handlePrescriptionUpload}
                      className="hidden"
                    />
                  </label>
                  {prescriptionPath && (
                    <Badge variant="success">Prescription uploaded securely</Badge>
                  )}
                </div>
              </div>
            )}

            <label className="flex items-start gap-2.5 rounded-lg border border-[#DDD7CA] bg-[#F5F1E8] p-4 text-xs text-[#565E59] leading-relaxed cursor-pointer">
              <input
                type="checkbox"
                checked={consentAccepted}
                onChange={(e) => setConsentAccepted(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#173D32]"
              />
              <span>
                I confirm I am authorized to coordinate care for{" "}
                <strong>{currentElder?.full_name}</strong>, understand that AGAPI
                does not provide doctor consultations, and consent to sharing these
                visit requirements with AGAPI operations and the assigned verified
                care professional.
              </span>
            </label>

            <div className="flex justify-between pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep(2)}
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back</span>
              </Button>
              <Button
                type="button"
                variant="primary"
                onClick={() => {
                  if (requirementsSummary.trim().length < 10) {
                    setError(
                      "Please share at least a brief description of your requirements."
                    );
                    return;
                  }
                  if (!consentAccepted) {
                    setError("Please confirm care coordination consent.");
                    return;
                  }
                  setError(null);
                  setStep(4);
                }}
              >
                <span>Review Booking</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* STEP 4 */}
      {step === 4 && (
        <Card className="bg-[#FFFFFF]">
          <CardHeader>
            <CardTitle>Review Your Booking Request</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="grid grid-cols-1 gap-4 rounded-lg border border-[#DDD7CA] bg-[#F5F1E8] p-5 sm:grid-cols-2 text-sm">
              <div>
                <p className="text-xs text-[#6E7671]">Service &amp; Tier</p>
                <p className="font-semibold text-[#173D32]">
                  {currentService?.name}
                </p>
                <p className="text-xs text-[#565E59]">
                  {currentPricing?.tier_name}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#6E7671]">Indicative Amount</p>
                <p className="text-lg font-bold text-[#173D32] tabular-nums">
                  {currentPricing ? formatINR(currentPricing.price_paise) : "—"}
                </p>
              </div>
              <div className="flex items-start gap-2">
                <Calendar className="h-4 w-4 mt-0.5 text-[#173D32]" />
                <div>
                  <p className="text-xs text-[#6E7671]">Preferred Schedule</p>
                  <p className="font-medium text-[#173D32] tabular-nums">
                    {preferredDate} · {preferredTimeSlot}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-[#173D32]" />
                <div>
                  <p className="text-xs text-[#6E7671]">
                    Parent &amp; Kanpur Address
                  </p>
                  <p className="font-medium text-[#173D32]">
                    {currentElder?.full_name} ({currentElder?.age} yrs)
                  </p>
                  <p className="text-xs text-[#565E59]">
                    {currentAddress?.address_line_1}, {currentAddress?.city}{" "}
                    {currentAddress?.pin_code}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-[#C9C1B2] bg-[#F5F1E8] p-4 text-xs text-[#173D32] flex items-start gap-2.5">
              <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0" />
              <span>
                <strong>Kanpur Launch Confirmation:</strong> Submitting this
                request sends it to our Kanpur operations team for manual review,
                slot confirmation, and assignment of an admin-verified care
                professional. No payment is charged until confirmation.
              </span>
            </div>

            <div className="flex justify-between pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep(3)}
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back</span>
              </Button>
              <Button
                type="button"
                variant="primary"
                size="lg"
                disabled={submitting}
                onClick={handleSubmitBooking}
              >
                {submitting ? "Submitting Request..." : "Submit Booking Request"}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
        </>
      )}
    </div>
  );
}
