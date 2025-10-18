type WhatsAppMessageInput = {
  message: string;
  phoneNumber: string;
};

export const createWhatsAppLink = ({
  message,
  phoneNumber,
}: WhatsAppMessageInput) => {
  const sanitizedNumber = phoneNumber.replace(/[^+\d]/g, "");
  const encodedMessage = encodeURIComponent(message.trim());

  return `https://wa.me/${sanitizedNumber.replace(/^\+/, "")}?text=${encodedMessage}`;
};

type DonationConfirmationOptions = {
  phoneNumber: string;
  donorName?: string;
  amount?: number;
  currency?: string;
  programName?: string;
};

export const createDonationConfirmationLink = ({
  phoneNumber,
  donorName,
  amount,
  currency = "USD",
  programName,
}: DonationConfirmationOptions) => {
  const formattedAmount =
    amount !== undefined
      ? new Intl.NumberFormat("en-US", {
          style: "currency",
          currency,
          maximumFractionDigits: 0,
        }).format(amount)
      : null;

  const amountDescription = formattedAmount ? `the ${formattedAmount} contribution` : "your recent contribution";

  const baseMessage = `Hello${
    donorName ? ` ${donorName}` : ""
  }! Thank you for supporting the Humphries Foundation. We have confirmed ${amountDescription}${
    programName ? ` to the ${programName}` : ""
  }. Reply if you have any questions or would like a program update.`;

  return createWhatsAppLink({ phoneNumber, message: baseMessage });
};

type NewsletterConfirmationOptions = {
  phoneNumber: string;
  supporterName?: string;
};

export const createNewsletterWelcomeLink = ({
  phoneNumber,
  supporterName,
}: NewsletterConfirmationOptions) => {
  const message = `Hi${
    supporterName ? ` ${supporterName}` : ""
  }! Welcome to the Humphries Foundation community. Tap to confirm your newsletter subscription and receive impact stories and event invitations.`;

  return createWhatsAppLink({ phoneNumber, message });
};
