"use client";

import { useMemo, useState } from "react";
import CTAButton from "@/components/ui/CTAButton";
import FormField from "@/components/forms/FormField";
import TextInput from "@/components/forms/TextInput";
import SelectInput from "@/components/forms/SelectInput";
import { contentCards } from "@/data";
import { createDonationConfirmationLink } from "@/lib/whatsapp";
import styles from "./DonationConfirmationCard.module.css";

const SUPPORT_WHATSAPP_NUMBER = "+12025550133";

const currencyOptions = [
  { value: "USD", label: "USD" },
  { value: "KES", label: "KES" },
  { value: "INR", label: "INR" },
];

const DonationConfirmationCard = () => {
  const [donorName, setDonorName] = useState("");
  const [amount, setAmount] = useState("500");
  const [currency, setCurrency] = useState("USD");
  const [programSlug, setProgramSlug] = useState(contentCards[0]?.title ?? "");

  const programOptions = useMemo(
    () => contentCards.map((card) => ({ value: card.title, label: card.title })),
    [],
  );

  const numericAmount = Number.parseFloat(amount.replace(/[^0-9.]/g, ""));
  const whatsappLink = createDonationConfirmationLink({
    phoneNumber: SUPPORT_WHATSAPP_NUMBER,
    donorName: donorName.trim() || undefined,
    amount: Number.isNaN(numericAmount) ? undefined : numericAmount,
    currency,
    programName: programSlug || undefined,
  });

  return (
    <aside className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.title}>Confirm donations with a WhatsApp receipt</h3>
        <p className={styles.subtitle}>
          Personalize your thank-you message and send supporters a direct WhatsApp confirmation with next steps.
        </p>
      </div>

      <div className={styles.formRow}>
        <FormField label="Supporter name" htmlFor="donation-name">
          <TextInput
            id="donation-name"
            name="donation-name"
            placeholder="Jordan Williams"
            value={donorName}
            onChange={(event) => setDonorName(event.target.value)}
          />
        </FormField>
        <FormField label="Contribution" htmlFor="donation-amount">
          <TextInput
            id="donation-amount"
            name="donation-amount"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
          />
        </FormField>
        <FormField label="Currency" htmlFor="donation-currency">
          <SelectInput
            id="donation-currency"
            name="donation-currency"
            value={currency}
            onChange={(event) => setCurrency(event.target.value)}
          >
            {currencyOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </SelectInput>
        </FormField>
      </div>

      <FormField label="Program" htmlFor="donation-program">
        <SelectInput
          id="donation-program"
          name="donation-program"
          value={programSlug}
          onChange={(event) => setProgramSlug(event.target.value)}
        >
          {programOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </SelectInput>
      </FormField>

      <CTAButton label="Open WhatsApp confirmation" href={whatsappLink} isExternal variant="secondary" />
      <span className={styles.helper}>We’ll generate a pre-filled WhatsApp message using these details.</span>
    </aside>
  );
};

export default DonationConfirmationCard;
