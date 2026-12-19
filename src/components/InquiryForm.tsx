import { consultationSource, isSitePreview } from "@/lib/consultationTracking";
import { useId, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

interface InquiryFormProps {
  formType: string;
  pageSource: string;
  heading?: string;
  subheading?: string;
  fields?: ("name" | "email" | "phone" | "message")[];
  messagePlaceholder?: string;
  messageLabel?: string;
  submitLabel?: string;
}

const InquiryForm = ({
  formType,
  pageSource,
  heading = "Get in Touch",
  subheading,
  fields = ["name", "email", "phone", "message"],
  messagePlaceholder,
  messageLabel = "Message",
  submitLabel = "Submit",
}: InquiryFormProps) => {
  const formId = useId();
  const [formState, setFormState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [contactConsent, setContactConsent] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);
  const hasPhone = fields.includes("phone") && phone.trim().length > 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot || formState === "submitting" || formState === "success") return;
    if (isSitePreview) {
      setFormState("success");
      return;
    }
    setFormState("submitting");

    try {
      const { data, error } = await supabase.functions.invoke("send-contact-email", {
        body: {
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim() || undefined,
          message: [
            fields.includes("message") ? message.trim() : "Please contact me to arrange a consultation.",
            hasPhone
              ? `\n\nPhone consent (${new Date().toISOString()}): calls and texts about this request and appointments: ${contactConsent ? "YES" : "NO"}. Occasional offers and updates by text: ${marketingConsent ? "YES" : "NO"}.`
              : "",
          ].join(""),
          formType,
          pageSource,
          pageUrl: window.location.origin + window.location.pathname,
          acquisitionSource: formType === "Consultation Request" ? consultationSource() : undefined,
          honeypot,
        },
      });

      if (error) throw error;
      if (!data?.success) throw new Error(data?.error || "Failed to send");

      setFormState("success");
    } catch (err) {
      console.error("Form submission error:", err);
      setFormState("error");
    }
  };

  if (formState === "success") {
    return (
      <div className="text-center py-16">
        <h3 className="font-display text-2xl md:text-3xl font-light text-navy mb-4">
          Thank You
        </h3>
        <p className="font-body text-sm text-charcoal-light font-light leading-relaxed">
          {isSitePreview ? "Preview only. No request was sent." : formType === "Consultation Request"
            ? "Your request has been sent. The office will contact you to arrange an appointment."
            : "Your message was sent to Dr. Parmar’s inquiry inbox. This does not confirm an appointment."}
        </p>
      </div>
    );
  }

  return (
    <div>
      {heading && (
        <h3 className="font-display text-xl md:text-2xl font-light text-navy mb-2">{heading}</h3>
      )}
      {subheading && (
        <p className="font-body text-xs text-charcoal-light font-light tracking-wide mb-8">
          {subheading}
        </p>
      )}

      {fields.includes("message") ? <p className="font-body text-xs text-charcoal-light leading-relaxed mb-6">This message goes to Dr. Parmar’s inquiry inbox; it does not book an appointment. For scheduling and fees, <a href="/contact" className="text-navy underline">contact your preferred practice</a>. Please do not include medical records or sensitive clinical details here.</p> : <p className="mb-6 font-body text-sm text-charcoal-light">The office will contact you to arrange a time. For a faster response, <a className="whitespace-nowrap text-navy underline" href="tel:+16095851616">call (609) 585-1616</a>.</p>}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Honeypot */}
        <div className="absolute opacity-0 pointer-events-none" aria-hidden="true" tabIndex={-1}>
          <input
            type="text"
            name="website"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            autoComplete="off"
            tabIndex={-1}
          />
        </div>

        {fields.includes("name") && (
          <div>
            <label htmlFor={`${formId}-name`} className="font-body text-xs tracking-[0.08em] uppercase text-charcoal-light block mb-3">
              Full Name
            </label>
            <input
              id={`${formId}-name`}
              autoComplete="name"
              type="text"
              required
              maxLength={100}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-transparent border-b border-divider py-3 font-body text-sm text-charcoal font-light focus:outline-none focus:border-navy transition-colors"
            />
          </div>
        )}

        {fields.includes("email") && (
          <div>
            <label htmlFor={`${formId}-email`} className="font-body text-xs tracking-[0.08em] uppercase text-charcoal-light block mb-3">
              Email Address
            </label>
            <input
              id={`${formId}-email`}
              type="email"
              autoComplete="email"
              required
              maxLength={255}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent border-b border-divider py-3 font-body text-sm text-charcoal font-light focus:outline-none focus:border-navy transition-colors"
            />
          </div>
        )}

        {fields.includes("phone") && (
          <div>
            <label htmlFor={`${formId}-phone`} className="font-body text-xs tracking-[0.08em] uppercase text-charcoal-light block mb-3">
              Phone number (optional)
            </label>
            <input
              id={`${formId}-phone`}
              type="tel"
              autoComplete="tel"
              maxLength={20}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-transparent border-b border-divider py-3 font-body text-sm text-charcoal font-light focus:outline-none focus:border-navy transition-colors"
            />
          </div>
        )}

        {hasPhone && (
          <fieldset className="space-y-3 border-0 p-0">
            <legend className="sr-only">Phone and text consent</legend>
            <label className="flex cursor-pointer items-start gap-3 font-body text-xs leading-relaxed text-charcoal-light">
              <input
                type="checkbox"
                required={hasPhone}
                checked={contactConsent}
                onChange={(e) => setContactConsent(e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 accent-[hsl(var(--navy))]"
              />
              <span>
                I agree that Meraki, the practice of Dr. Akshay Parmar, may call or text me at the number above about this request and my appointments.{hasPhone ? " Required when you give a phone number." : ""}
              </span>
            </label>
            <label className="flex cursor-pointer items-start gap-3 font-body text-xs leading-relaxed text-charcoal-light">
              <input
                type="checkbox"
                checked={marketingConsent}
                onChange={(e) => setMarketingConsent(e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 accent-[hsl(var(--navy))]"
              />
              <span>Optional: also text me occasional offers and practice updates. This is not required to book.</span>
            </label>
            <p className="font-body text-[11px] leading-relaxed text-charcoal-light/80">
              Message and data rates may apply. Message frequency varies. Reply STOP to opt out or HELP for help. Texts may be sent with automated technology. Your mobile number is never shared with third parties for marketing.
            </p>
          </fieldset>
        )}

        {fields.includes("message") && (
          <div>
            <label htmlFor={`${formId}-message`} className="font-body text-xs tracking-[0.08em] uppercase text-charcoal-light block mb-3">
              {messageLabel}
            </label>
            <textarea
              id={`${formId}-message`}
              rows={4}
              required
              maxLength={2000}
              placeholder={messagePlaceholder}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full bg-transparent border-b border-divider py-3 font-body text-sm text-charcoal font-light focus:outline-none focus:border-navy transition-colors resize-none"
            />
          </div>
        )}

        {formState === "error" && (
          <p className="font-body text-sm text-red-600 font-light">
            Something went wrong. Please email{" "}
            <a href="mailto:drparmardds@gmail.com" className="underline">drparmardds@gmail.com</a>
          </p>
        )}

        <button
          type="submit"
          disabled={formState === "submitting"}
          className="inline-block px-12 py-4 border border-navy text-navy font-body text-xs tracking-[0.12em] uppercase transition-all duration-300 hover:bg-navy hover:text-primary-foreground mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {formState === "submitting" ? "Sending..." : submitLabel}
        </button>
      </form>
    </div>
  );
};

export default InquiryForm;
