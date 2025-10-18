"use client";

import { useState } from "react";
import NewsletterBanner from "./NewsletterBanner";
import NewsletterModal from "./NewsletterModal";

type NewsletterExperienceProps = {
  defaultOpen?: boolean;
};

const NewsletterExperience = ({ defaultOpen = false }: NewsletterExperienceProps) => {
  const [isBannerVisible, setIsBannerVisible] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(defaultOpen);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const dismissBanner = () => {
    setIsBannerVisible(false);
  };

  return (
    <>
      {isBannerVisible && <NewsletterBanner onRequestOpen={openModal} onDismiss={dismissBanner} />}
      <NewsletterModal isOpen={isModalOpen} onClose={closeModal} />
    </>
  );
};

export default NewsletterExperience;
