// src/components/layout/NewsletterForm.jsx
'use client';

import { useState } from 'react';

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setEmail('');
    }, 1000);
  };

  if (status === 'success') {
    return (
      <div className="bg-[var(--color-sage)]/10 border border-[var(--color-sage)] p-4 rounded-sm">
        <p className="text-sm text-[var(--color-charcoal)]">Thank you for subscribing!</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email address"
        required
        className="w-full px-4 py-3 bg-white/10 border border-gray-700 rounded-none text-white placeholder-gray-500 focus:outline-none focus:border-[var(--color-sage)] transition-colors"
      />
      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full px-4 py-3 bg-[var(--color-sage)] text-white font-medium hover:bg-[var(--color-sage-dark)] transition-colors duration-300 disabled:opacity-50"
      >
        {status === 'submitting' ? 'Subscribing...' : 'Subscribe'}
      </button>
    </form>
  );
}