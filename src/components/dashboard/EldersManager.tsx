"use client";

import { useState } from "react";
import { AlertCircle, Phone, Plus, ShieldAlert, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldLabel, Input, Textarea } from "@/components/ui/input";

interface ElderItem {
  id: string;
  full_name: string;
  age: number;
  gender: string | null;
  phone: string | null;
  relationship_to_customer: string;
  mobility_notes: string | null;
  care_preferences: string | null;
  emergency_contact_name: string;
  emergency_contact_phone: string;
  emergency_contact_relation: string | null;
}

export function EldersManager({ initialElders }: { initialElders: ElderItem[] }) {
  const [elders, setElders] = useState<ElderItem[]>(initialElders);
  const [showForm, setShowForm] = useState(initialElders.length === 0);
  const [fullName, setFullName] = useState("");
  const [age, setAge] = useState("70");
  const [gender, setGender] = useState("Female");
  const [phone, setPhone] = useState("");
  const [relationship, setRelationship] = useState("Mother");
  const [mobilityNotes, setMobilityNotes] = useState("");
  const [carePreferences, setCarePreferences] = useState("");
  const [emergencyName, setEmergencyName] = useState("");
  const [emergencyPhone, setEmergencyPhone] = useState("");
  const [emergencyRelation, setEmergencyRelation] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      const res = await fetch("/api/customer/elders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          age: Number(age),
          gender,
          phone: phone || undefined,
          relationshipToCustomer: relationship,
          mobilityNotes: mobilityNotes || undefined,
          carePreferences: carePreferences || undefined,
          emergencyContactName: emergencyName,
          emergencyContactPhone: emergencyPhone,
          emergencyContactRelation: emergencyRelation || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to save elderly profile.");
        return;
      }
      setElders((prev) => [data.elder, ...prev]);
      setShowForm(false);
      setFullName("");
      setPhone("");
      setMobilityNotes("");
      setCarePreferences("");
      setEmergencyName("");
      setEmergencyPhone("");
      setEmergencyRelation("");
    } catch {
      setError("Unexpected error saving profile.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="tracking-tight text-3xl font-semibold text-[#0d0c22]">
            Elderly Family Profiles
          </h1>
          <p className="text-sm text-[#524b63]">
            Add separate profiles for your mother, father, or elderly relatives so
            care notes and emergency contacts stay organized per person.
          </p>
        </div>
        <Button
          variant="primary"
          size="md"
          onClick={() => setShowForm((p) => !p)}
        >
          <Plus className="h-4 w-4" />
          <span>{showForm ? "Close Form" : "Add Elderly Member"}</span>
        </Button>
      </div>

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">New Elderly Family Profile</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="rounded-lg border border-[#f9ccdd] bg-[#fdedf3] p-3 text-sm text-[#0d0c22] flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <FieldLabel htmlFor="eld-name">Full Name *</FieldLabel>
                  <Input
                    id="eld-name"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g., Shri Arvind Tiwari"
                  />
                </div>
                <div>
                  <FieldLabel htmlFor="eld-age">Age *</FieldLabel>
                  <Input
                    id="eld-age"
                    type="number"
                    min={50}
                    max={120}
                    required
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <FieldLabel htmlFor="eld-rel">Relationship *</FieldLabel>
                  <Input
                    id="eld-rel"
                    required
                    value={relationship}
                    onChange={(e) => setRelationship(e.target.value)}
                    placeholder="Father / Mother"
                  />
                </div>
                <div>
                  <FieldLabel htmlFor="eld-gender">Gender</FieldLabel>
                  <select
                    id="eld-gender"
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="flex h-11 w-full rounded-lg border border-[#e7e7e9] bg-[#FFFFFF] px-3.5 text-sm text-[#0d0c22]"
                  >
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Other">Other</option>
                    <option value="Prefer not to say">Prefer not to say</option>
                  </select>
                </div>
                <div>
                  <FieldLabel htmlFor="eld-phone">
                    Senior&apos;s Phone (optional)
                  </FieldLabel>
                  <Input
                    id="eld-phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="98XXXXXXXX"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <FieldLabel htmlFor="eld-mob">
                    Mobility &amp; Daily Routine Notes
                  </FieldLabel>
                  <Textarea
                    id="eld-mob"
                    value={mobilityNotes}
                    onChange={(e) => setMobilityNotes(e.target.value)}
                    placeholder="e.g., Uses walker indoors, prefers morning visits"
                  />
                </div>
                <div>
                  <FieldLabel htmlFor="eld-pref">
                    Language &amp; Care Preferences
                  </FieldLabel>
                  <Textarea
                    id="eld-pref"
                    value={carePreferences}
                    onChange={(e) => setCarePreferences(e.target.value)}
                    placeholder="e.g., Prefers Hindi-speaking female caregiver"
                  />
                </div>
              </div>

              <div className="rounded-[12px] border border-[#f9ccdd] bg-[#fcf3fb]/60 p-4 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#3a3546]">
                  Mandatory Emergency Contact
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div>
                    <FieldLabel htmlFor="em-name">Contact Name *</FieldLabel>
                    <Input
                      id="em-name"
                      required
                      value={emergencyName}
                      onChange={(e) => setEmergencyName(e.target.value)}
                      placeholder="Full name"
                    />
                  </div>
                  <div>
                    <FieldLabel htmlFor="em-phone">Mobile Number *</FieldLabel>
                    <Input
                      id="em-phone"
                      required
                      value={emergencyPhone}
                      onChange={(e) => setEmergencyPhone(e.target.value)}
                      placeholder="98XXXXXXXX"
                    />
                  </div>
                  <div>
                    <FieldLabel htmlFor="em-rel">Relation</FieldLabel>
                    <Input
                      id="em-rel"
                      value={emergencyRelation}
                      onChange={(e) => setEmergencyRelation(e.target.value)}
                      placeholder="Son / Neighbour / Relative"
                    />
                  </div>
                </div>
              </div>

              <Button type="submit" variant="primary" disabled={saving}>
                {saving ? "Saving Profile..." : "Save Elderly Profile"}
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {elders.map((elder) => (
          <Card key={elder.id}>
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-[#0d0c22]" />
                  <CardTitle className="text-2xl">{elder.full_name}</CardTitle>
                </div>
                <Badge variant="sage">{elder.relationship_to_customer}</Badge>
              </div>
              <p className="text-xs text-[#6e6d7a] tabular-nums">
                Age {elder.age} {elder.gender ? `· ${elder.gender}` : ""}
              </p>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-[#524b63]">
              {elder.mobility_notes && (
                <p>
                  <strong className="text-[#0d0c22]">Mobility:</strong>{" "}
                  {elder.mobility_notes}
                </p>
              )}
              {elder.care_preferences && (
                <p>
                  <strong className="text-[#0d0c22]">Preferences:</strong>{" "}
                  {elder.care_preferences}
                </p>
              )}
              <div className="rounded-lg border border-[#e7e7e9] bg-[#faf9fb] p-3 text-xs space-y-1">
                <div className="flex items-center gap-1.5 font-semibold text-[#0d0c22]">
                  <ShieldAlert className="h-3.5 w-3.5" />
                  <span>Emergency Contact</span>
                </div>
                <p className="text-[#0d0c22]">
                  {elder.emergency_contact_name}
                  {elder.emergency_contact_relation
                    ? ` (${elder.emergency_contact_relation})`
                    : ""}
                </p>
                <p className="flex items-center gap-1 text-[#524b63] tabular-nums">
                  <Phone className="h-3 w-3" />
                  <span>{elder.emergency_contact_phone}</span>
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
