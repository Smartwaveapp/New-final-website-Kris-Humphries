'use client';

import { ChangeEvent, FormEvent, useMemo, useState } from 'react';
import styles from './SponsorshipInquiryForm.module.css';

type SponsorshipInquiryFormProps = {
  tiers: Array<{
    name: string;
    value: string;
  }>;
};

type FormState = {
  companyName: string;
  contactName: string;
  email: string;
  website: string;
  tierInterest: string;
  message: string;
};

const initialState: FormState = {
  companyName: '',
  contactName: '',
  email: '',
  website: '',
  tierInterest: '',
  message: ''
};

export default function SponsorshipInquiryForm({ tiers }: SponsorshipInquiryFormProps) {
  const [formState, setFormState] = useState<FormState>(initialState);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const tierOptions = useMemo(() => [...tiers, { name: 'Custom Collaboration', value: 'Custom' }], [tiers]);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    setFormState((previous) => ({ ...previous, [name]: value }));
    if (status !== 'idle') {
      setStatus('idle');
      setErrorMessage('');
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch('/api/sponsorship-inquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formState)
      });

      const payload = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(payload?.error ?? 'We were unable to send your inquiry. Please try again.');
      }

      setStatus('success');
      setFormState(initialState);
    } catch (error) {
      setStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'We were unable to send your inquiry. Please try again.');
    }
  };

  const isSubmitting = status === 'loading';

  return (
    <form className={styles.form} onSubmit={handleSubmit} aria-describedby="sponsorship-form-feedback">
      <div className={styles.fieldGroup}>
        <div className={styles.doubleField}>
          <label className={styles.label}>
            Company name
            <input
              className={styles.input}
              type="text"
              name="companyName"
              value={formState.companyName}
              onChange={handleChange}
              required
              autoComplete="organization"
            />
          </label>
          <label className={styles.label}>
            Primary contact
            <input
              className={styles.input}
              type="text"
              name="contactName"
              value={formState.contactName}
              onChange={handleChange}
              required
              autoComplete="name"
            />
          </label>
        </div>
        <div className={styles.doubleField}>
          <label className={styles.label}>
            Email
            <input
              className={styles.input}
              type="email"
              name="email"
              value={formState.email}
              onChange={handleChange}
              required
              autoComplete="email"
            />
          </label>
          <label className={styles.label}>
            Company website <span className={styles.hint}>(optional)</span>
            <input
              className={styles.input}
              type="url"
              name="website"
              placeholder="https://"
              value={formState.website}
              onChange={handleChange}
              autoComplete="url"
            />
          </label>
        </div>
        <label className={styles.label}>
          Interested tier
          <select
            className={styles.select}
            name="tierInterest"
            value={formState.tierInterest}
            onChange={handleChange}
            required
          >
            <option value="" disabled>
              Select a tier
            </option>
            {tierOptions.map((tier) => (
              <option key={tier.value} value={tier.value}>
                {tier.name}
              </option>
            ))}
          </select>
        </label>
        <label className={styles.label}>
          Partnership goals
          <span className={styles.hint}>
            Tell us about the impact you hope to create, areas of focus, or questions for our partnerships team.
          </span>
          <textarea
            className={styles.textarea}
            name="message"
            value={formState.message}
            onChange={handleChange}
            required
            maxLength={2000}
          />
        </label>
      </div>
      <div className={styles.actions}>
        <button className={styles.submitButton} type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Sending inquiry…' : 'Submit sponsorship inquiry'}
        </button>
        <p
          id="sponsorship-form-feedback"
          className={`${styles.feedback} ${
            status === 'success' ? styles.feedbackSuccess : status === 'error' ? styles.feedbackError : ''
          }`}
          aria-live="polite"
        >
          {status === 'success' && 'Thank you! Our partnerships team will be in touch within two business days.'}
          {status === 'error' && (errorMessage || 'We were unable to send your inquiry. Please try again later.')}
        </p>
      </div>
    </form>
  );
}
