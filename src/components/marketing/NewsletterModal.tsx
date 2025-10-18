"use client";

import { useEffect, useState } from "react";
import CTAButton from "@/components/ui/CTAButton";
import Form from "@/components/forms/Form";
import FormButtonRow from "@/components/forms/FormButtonRow";
import FormField from "@/components/forms/FormField";
import FormSuccessMessage from "@/components/forms/FormSuccessMessage";
import TextInput from "@/components/forms/TextInput";
import { createNewsletterWelcomeLink } from "@/lib/whatsapp";
import styles from "./NewsletterModal.module.css";

type NewsletterModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

const SUPPORT_WHATSAPP_NUMBER = "+12025550133";

const NewsletterModal = ({ isOpen, onClose }: NewsletterModalProps) => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setIsSubmitting(false);
      setError(null);
      setIsSuccess(false);
      setEmail("");
      setName("");
    }
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const isValidEmail = (value: string) =>
    /^[\w.!#$%&'*+/=?`{|}~^-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(value.trim());

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!isValidEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, name }),
      });

      if (!response.ok) {
        throw new Error("Unable to subscribe at this time");
      }

      setIsSuccess(true);
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : "Unexpected error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappLink = createNewsletterWelcomeLink({
    phoneNumber: SUPPORT_WHATSAPP_NUMBER,
    supporterName: name.trim() || undefined,
  });

  return (
    <div className={styles.overlay} role="dialog" aria-modal aria-labelledby="newsletter-modal-title">
      <div className={styles.modal}>
        <button type="button" className={styles.closeButton} onClick={onClose} aria-label="Close modal">
          <CloseIcon />
        </button>

        <div className={styles.header}>
          <h3 id="newsletter-modal-title" className={styles.title}>
            Join the impact briefing
          </h3>
          <p className={styles.subtitle}>
            Subscribe for monthly stories, data insights, and invitations to co-create new programs.
          </p>
        </div>

        {isSuccess ? (
          <>
            <FormSuccessMessage
              title="You're on the list!"
              description="We'll share our next impact briefing soon. You can request a welcome kit via WhatsApp."
            />
            <CTAButton label="Confirm via WhatsApp" href={whatsappLink} isExternal variant="secondary" />
          </>
        ) : (
          <Form onSubmit={handleSubmit} noStyling className={styles.formBody}>
            <div className={styles.header} style={{ marginBottom: 0 }}>
              <h4 className={styles.title} style={{ fontSize: "1.25rem" }}>
                Tell us where to send your updates
              </h4>
            </div>
            <div className={styles.fieldGroup}>
              <FormField label="Full name" htmlFor="newsletter-name" hint="Helps us personalize your updates">
                <TextInput
                  id="newsletter-name"
                  name="name"
                  placeholder="Jordan Williams"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />
              </FormField>
              <FormField
                label="Email address"
                htmlFor="newsletter-email"
                required
                error={error ?? undefined}
              >
                <TextInput
                  id="newsletter-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  hasError={Boolean(error)}
                  required
                />
              </FormField>
            </div>
            <FormButtonRow>
              <CTAButton
                label={isSubmitting ? "Joining..." : "Join the newsletter"}
                type="submit"
                disabled={isSubmitting}
                variant="primary"
              />
              <CTAButton label="Not now" type="button" variant="ghost" onClick={onClose} />
            </FormButtonRow>
          </Form>
        )}
      </div>
    </div>
  );
};

const CloseIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden fill="none">
    <path d="M13.5 4.5l-9 9m0-9l9 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export default NewsletterModal;
