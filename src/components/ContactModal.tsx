import React, { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  initialDepartment?: string;
  onClose: () => void;
}

const DEPARTMENTS = [
  { id: 'General', email: 'hello@renemi.com' },
  { id: 'Partnerships', email: 'partners@renemi.com' },
  { id: 'Press', email: 'press@renemi.com' },
  { id: 'Careers', email: 'hr@renemi.com' },
];

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  initialDepartment = 'General',
  onClose,
}) => {
  const [department, setDepartment] = useState(initialDepartment);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [brief, setBrief] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setDepartment(initialDepartment);
  }, [initialDepartment]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeEmail =
    DEPARTMENTS.find((d) => d.id === department)?.email ?? 'hello@renemi.com';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !brief.trim()) return;
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setBrief('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Contact Renemi Studio"
      onClick={handleResetAndClose}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-3xl border border-white/15 bg-[#0c0c0d]/95 p-6 sm:p-8 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <p className="hud-text text-[11px] text-white/55 uppercase mb-2">
              Studio Dispatch
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-white display-heading">
              Start a Conversation.
            </h2>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close contact dialog"
            className="flex items-center justify-center w-10 h-10 rounded-full border border-white/15 text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 flex flex-col items-start gap-4">
            <div className="w-11 h-11 rounded-full bg-white text-black flex items-center justify-center">
              <Check className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-medium text-white mb-1">
                Inquiry received
              </h3>
              <p className="text-sm text-white/65 leading-relaxed">
                Your production brief has been routed to{' '}
                <span className="text-white">{activeEmail}</span>. Our executive
                producer will respond within one business day.
              </p>
            </div>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="mt-2 px-6 py-2.5 rounded-full bg-white text-black text-sm font-semibold hover:bg-white/90 transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label className="block text-xs text-white/55 mb-2">
                Department ({activeEmail})
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {DEPARTMENTS.map((dept) => (
                  <button
                    key={dept.id}
                    type="button"
                    onClick={() => setDepartment(dept.id)}
                    className={`px-3 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      department === dept.id
                        ? 'bg-white text-black'
                        : 'bg-white/5 text-white/70 border border-white/10 hover:text-white'
                    }`}
                  >
                    {dept.id}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs text-white/55 mb-1.5"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Elena Vance"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/50"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs text-white/55 mb-1.5"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="elena@studio.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/50"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-brief"
                className="block text-xs text-white/55 mb-1.5"
              >
                Project Scope & Timeline
              </label>
              <textarea
                id="contact-brief"
                rows={3}
                required
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                placeholder="Tell us about your film, campaign, or editorial shoot..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/50 resize-none"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="px-5 py-2.5 rounded-full text-sm text-white/70 hover:text-white transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-white text-black text-sm font-semibold hover:bg-white/90 transition-colors cursor-pointer"
              >
                Send Brief
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
