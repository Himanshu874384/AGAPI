"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FieldLabel, Input, Textarea } from "@/components/ui/input";

export function ContactForm({ initialPlan }: { initialPlan?: string }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("general_query");
  const [bookingRef, setBookingRef] = useState("");
  const [message, setMessage] = useState(
    initialPlan
      ? `I would like to enquire about the ${initialPlan} membership plan for my parent.`
      : ""
  );
  const [status, setStatus] = useState<
    "idle" | "submitting" | "submitted" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim() || !phone.trim() || !message.trim()) {
      setStatus("error");
      setErrorMsg("Please fill in your name, phone number, and message.");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim() || undefined,
          requestType: topic,
          bookingReference: bookingRef.trim() || undefined,
          message: message.trim(),
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Unable to submit your request right now.");
      }

      setStatus("submitted");
      setName("");
      setPhone("");
      setEmail("");
      setBookingRef("");
      setMessage("");
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    }
  }

  if (status === "submitted") {
    return (
      <div className="rounded-md border border-[#C6D3C3] bg-[#DCE5DA]/60 p-6 space-y-3">
        <div className="flex items-center gap-2 text-[#173D32] font-semibold text-[15px]">
          <CheckCircle2 className="h-5 w-5" />
          <span>Thank you — your message has been received</span>
        </div>
        <p className="text-[14px] text-[#282D2A] leading-[1.6]">
          Our Kanpur coordination team will review your inquiry and follow up
          using the contact details you shared.
        </p>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setStatus("idle")}
        >
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {status === "error" && errorMsg && (
        <div className="rounded-md border border-[#E4BABA] bg-[#F9EAEA] p-3 text-[13px] text-[#8B2E2A] flex items-center gap-2">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <FieldLabel htmlFor="contact-name">Your Full Name *</FieldLabel>
          <Input
            id="contact-name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Ananya Sharma"
          />
        </div>
        <div>
          <FieldLabel htmlFor="contact-phone">
            Phone / WhatsApp Number *
          </FieldLabel>
          <Input
            id="contact-phone"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXXXXXXX"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <FieldLabel htmlFor="contact-email">Email Address</FieldLabel>
          <Input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </div>
        <div>
          <FieldLabel htmlFor="contact-topic">Inquiry Topic</FieldLabel>
          <select
            id="contact-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="flex h-11 w-full rounded-md border border-[#C9C1B2] bg-[#FFFFFF] px-3.5 text-[14px] text-[#282D2A] focus-visible:border-[#173D32] focus-visible:outline-none"
          >
            <option value="general_query">General Care Inquiry</option>
            <option value="booking_help">Booking Assistance</option>
            <option value="cancellation">Cancellation / Reschedule</option>
            <option value="feedback">Feedback or Concern</option>
          </select>
        </div>
      </div>

      <div>
        <FieldLabel htmlFor="contact-ref">
          Booking Reference ID (optional)
        </FieldLabel>
        <Input
          id="contact-ref"
          value={bookingRef}
          onChange={(e) => setBookingRef(e.target.value)}
          placeholder="e.g., AGP-KNP-..."
        />
      </div>

      <div>
        <FieldLabel htmlFor="contact-message">
          How can we help your family? *
        </FieldLabel>
        <Textarea
          id="contact-message"
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share your parent's Kanpur locality, preferred service, or question..."
        />
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        disabled={status === "submitting"}
        className="w-full sm:w-auto"
      >
        {status === "submitting" ? "Sending..." : "Submit Support Request"}
      </Button>
    </form>
  );
}
