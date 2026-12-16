"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/input";

export function BookingDetailActions({
  bookingId,
  status,
  hasReview,
}: {
  bookingId: string;
  status: string;
  hasReview: boolean;
}) {
  const router = useRouter();
  const [cancelling, setCancelling] = useState(false);
  const [cancelReason, setCancelReason] = useState("");
  const [showCancel, setShowCancel] = useState(false);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewSubmitted, setReviewSubmitted] = useState(hasReview);
  const [error, setError] = useState<string | null>(null);

  const canCancel = !["completed", "cancelled", "rejected"].includes(status);
  const canReview = status === "completed" && !reviewSubmitted;

  async function handleCancel() {
    setError(null);
    setCancelling(true);
    try {
      const res = await fetch(`/api/customer/bookings/${bookingId}/cancel`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason: cancelReason || "Cancelled by family" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to cancel booking.");
        return;
      }
      setShowCancel(false);
      router.refresh();
    } catch {
      setError("Failed to cancel booking.");
    } finally {
      setCancelling(false);
    }
  }

  async function handleReview(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmittingReview(true);
    try {
      const res = await fetch(`/api/customer/bookings/${bookingId}/review`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating, comment }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit review.");
        return;
      }
      setReviewSubmitted(true);
      router.refresh();
    } catch {
      setError("Failed to submit feedback.");
    } finally {
      setSubmittingReview(false);
    }
  }

  return (
    <div className="space-y-4">
      {error && (
        <div className="rounded-lg border border-[#E4BABA] bg-[#F9EAEA] p-3 text-sm text-[#173D32] flex items-center gap-2">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {canCancel && (
        <div className="space-y-3">
          {!showCancel ? (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setShowCancel(true)}
            >
              Request Cancellation
            </Button>
          ) : (
            <div className="rounded-lg border border-[#E4BABA] bg-[#F9EAEA]/75 p-4 space-y-3">
              <p className="text-sm font-semibold text-[#8B2E2A]">
                Cancel this booking?
              </p>
              <Textarea
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                placeholder="Reason for cancellation (optional)"
              />
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  disabled={cancelling}
                  onClick={handleCancel}
                >
                  {cancelling ? "Cancelling..." : "Confirm Cancellation"}
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowCancel(false)}
                >
                  Keep Booking
                </Button>
              </div>
            </div>
          )}
        </div>
      )}

      {canReview && (
        <form
          onSubmit={handleReview}
          className="rounded-lg border border-[#DDD7CA] bg-[#F5F1E8] p-5 space-y-3"
        >
          <p className="tracking-tight text-xl font-semibold text-[#173D32]">
            Share Feedback on This Visit
          </p>
          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                aria-label={`Rate ${star} stars`}
                className="p-1 cursor-pointer"
              >
                <Star
                  className={`h-5 w-5 ${
                    star <= rating
                      ? "fill-[#B69A65] text-[#B69A65]"
                      : "text-[#6E7671]"
                  }`}
                />
              </button>
            ))}
          </div>
          <Textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share how the care professional supported your parent..."
          />
          <Button type="submit" variant="primary" size="sm" disabled={submittingReview}>
            {submittingReview ? "Submitting..." : "Submit Feedback"}
          </Button>
        </form>
      )}

      {reviewSubmitted && (
        <div className="flex items-center gap-2 text-xs font-medium text-[#173D32]">
          <CheckCircle2 className="h-4 w-4" />
          <span>Thank you — your feedback has been recorded.</span>
        </div>
      )}
    </div>
  );
}
