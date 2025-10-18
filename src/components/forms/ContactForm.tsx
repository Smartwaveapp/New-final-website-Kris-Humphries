"use client";

import { useMemo, useState } from "react";
import CTAButton from "@/components/ui/CTAButton";
import { locations } from "@/data";
import Form from "./Form";
import FormButtonRow from "./FormButtonRow";
import FormField from "./FormField";
import FormSuccessMessage from "./FormSuccessMessage";
import SelectInput from "./SelectInput";
import TextAreaInput from "./TextAreaInput";
import TextInput from "./TextInput";
import styles from "./forms.module.css";

type FormErrors = Partial<Record<"name" | "email" | "topic" | "message", string>>;

const topics = [
  { value: "partnership", label: "Partnership inquiry" },
  { value: "grantmaking", label: "Grantmaking & programs" },
  { value: "volunteer", label: "Volunteer & mentorship" },
  { value: "press", label: "Press & speaking" },
];

const isEmail = (value: string) =>
  /^[\w.!#$%&'*+/=?`{|}~^-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(value.trim());

const ContactForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [topic, setTopic] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const locationOptions = useMemo(() => {
    return locations.flatMap((country) =>
      country.states.map((state) => ({
        value: `${state.name}, ${country.country}`,
        label: `${state.name}, ${country.country}`,
      })),
    );
  }, []);

  const validate = () => {
    const nextErrors: FormErrors = {};

    if (!name.trim()) {
      nextErrors.name = "Please share your name.";
    }

    if (!email.trim() || !isEmail(email)) {
      nextErrors.email = "Enter a valid email.";
    }

    if (!topic) {
      nextErrors.topic = "Choose a topic so we can route your note.";
    }

    if (!message.trim()) {
      nextErrors.message = "Tell us a bit more about what you need.";
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const selectedTopic = topics.find((item) => item.value === topic)?.label ?? "General inquiry";

      const response = await fetch("/api/form", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          subject: `Humphries Foundation ${selectedTopic}`,
          name,
          email,
          organization,
          location,
          message,
          topic,
        }),
      });

      if (!response.ok) {
        throw new Error("Unable to send your message just yet.");
      }

      setIsSuccess(true);
    } catch (submissionError) {
      setErrors((prev) => ({
        ...prev,
        message: submissionError instanceof Error ? submissionError.message : "Unexpected error",
      }));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <FormSuccessMessage
        title="Thank you for reaching out!"
        description="A member of the Humphries Foundation team will respond within two business days."
      />
    );
  }

  return (
    <Form onSubmit={handleSubmit} className={styles.fieldGroup}>
      <div className={styles.fieldRow}>
        <FormField label="Full name" htmlFor="contact-name" required error={errors.name}>
          <TextInput
            id="contact-name"
            name="name"
            placeholder="Amelia Rivera"
            value={name}
            onChange={(event) => setName(event.target.value)}
            hasError={Boolean(errors.name)}
            required
          />
        </FormField>
        <FormField label="Email" htmlFor="contact-email" required error={errors.email}>
          <TextInput
            id="contact-email"
            name="email"
            type="email"
            placeholder="amelia@example.org"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            hasError={Boolean(errors.email)}
            required
          />
        </FormField>
      </div>

      <div className={styles.fieldRow}>
        <FormField label="Organization" htmlFor="contact-organization">
          <TextInput
            id="contact-organization"
            name="organization"
            placeholder="Community Health Network"
            value={organization}
            onChange={(event) => setOrganization(event.target.value)}
          />
        </FormField>
        <FormField label="Where are you based?" htmlFor="contact-location">
          <SelectInput
            id="contact-location"
            name="location"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
          >
            <option value="">Select a location</option>
            {locationOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </SelectInput>
        </FormField>
      </div>

      <div className={styles.fieldRow}>
        <FormField label="I’d like to discuss" htmlFor="contact-topic" required error={errors.topic}>
          <SelectInput
            id="contact-topic"
            name="topic"
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
            hasError={Boolean(errors.topic)}
            required
          >
            <option value="">Choose a topic</option>
            {topics.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </SelectInput>
        </FormField>
      </div>

      <FormField label="Share your vision" htmlFor="contact-message" required error={errors.message}>
        <TextAreaInput
          id="contact-message"
          name="message"
          placeholder="We’re looking to co-design a mobile clinic model for Kiambu County..."
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          hasError={Boolean(errors.message)}
          required
        />
      </FormField>

      <FormButtonRow>
        <CTAButton
          type="submit"
          label={isSubmitting ? "Sending..." : "Send message"}
          disabled={isSubmitting}
        />
        <span style={{ color: "var(--neutral-500)", fontSize: "0.9rem" }}>
          We’ll confirm receipt instantly via email.
        </span>
      </FormButtonRow>
    </Form>
  );
};

export default ContactForm;
