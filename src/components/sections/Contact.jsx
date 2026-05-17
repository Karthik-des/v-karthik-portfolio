import { useState } from 'react';
import toast from 'react-hot-toast';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { HiCalendarDays, HiPaperAirplane } from 'react-icons/hi2';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { ProfileAvatar } from '../ui/ProfileAvatar';
import { MagneticButton } from '../ui/MagneticButton';
import { personal } from '../../data/portfolio';
import { sendContactEmail } from '../../utils/email';
import { useGsapReveal } from '../../hooks/useGsapReveal';

export function Contact() {
  const revealRef = useGsapReveal();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(null);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email';
    if (!form.message.trim()) e.message = 'Message is required';
    else if (form.message.length < 10) e.message = 'Message must be at least 10 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      await sendContactEmail(form);
      toast.success("Message sent! I'll get back to you soon.");
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      toast.error(err.message || 'Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { id: 'name', label: 'Your Name', type: 'text' },
    { id: 'email', label: 'Your Email', type: 'email' },
    { id: 'message', label: 'Your Message', type: 'textarea' },
  ];

  return (
    <section id="contact" className="section-padding section-surface relative">
      <div ref={revealRef} className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          label="Contact"
          title="Let's build something extraordinary"
          subtitle="Available for full-time roles, freelance projects, and collaborations."
        />

        <div className="grid lg:grid-cols-5 gap-12">
          <div data-reveal className="lg:col-span-2 space-y-8">
            <div className="flex justify-center lg:justify-start">
              <ProfileAvatar size="sm" showBadge={false} />
            </div>

            <GlassCard className="p-6">
              <div className="flex items-center gap-3">
                <span
                  className={`w-3 h-3 rounded-full shrink-0 ${personal.available ? 'bg-emerald-500 animate-pulse' : 'bg-zinc-500'}`}
                />
                <span className="text-sm text-theme-primary font-medium">
                  {personal.available ? 'Available for opportunities' : 'Currently unavailable'}
                </span>
              </div>
              <p className="mt-4 text-theme-secondary text-sm leading-relaxed">
                Reach out for project inquiries, collaborations, or just to say hello. I typically
                respond within 24 hours.
              </p>
            </GlassCard>

            <div className="flex gap-4">
              {[
                { icon: FaGithub, href: personal.github },
                { icon: FaLinkedin, href: personal.linkedin },
                { icon: FaEnvelope, href: `mailto:${personal.email}` },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 glass rounded-xl flex items-center justify-center text-theme-muted hover:text-theme-heading hover:scale-110 transition-all"
                >
                  <Icon />
                </a>
              ))}
            </div>

            <MagneticButton variant="secondary" href={personal.calendly}>
              <HiCalendarDays className="w-5 h-5" /> Schedule on Calendly
            </MagneticButton>

            <p className="text-sm text-theme-muted">
              <span className="text-theme-secondary">Email:</span>{' '}
              <a href={`mailto:${personal.email}`} className="text-theme-accent hover:underline">
                {personal.email}
              </a>
            </p>
          </div>

          <GlassCard data-reveal className="lg:col-span-3 p-8">
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              {fields.map((field) => (
                <div key={field.id} className="relative">
                  <label
                    htmlFor={field.id}
                    className={`absolute left-4 transition-all duration-300 pointer-events-none z-10 ${
                      focused === field.id || form[field.id]
                        ? 'top-2 text-xs text-theme-accent font-medium'
                        : 'top-4 text-sm text-theme-muted'
                    }`}
                  >
                    {field.label}
                  </label>
                  {field.type === 'textarea' ? (
                    <textarea
                      id={field.id}
                      rows={5}
                      value={form[field.id]}
                      onChange={(e) => setForm({ ...form, [field.id]: e.target.value })}
                      onFocus={() => setFocused(field.id)}
                      onBlur={() => setFocused(null)}
                      className="w-full pt-8 pb-3 px-4 rounded-xl outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 resize-none text-theme-heading border border-[var(--border-subtle)] transition-all"
                      style={{ background: 'var(--input-bg)' }}
                    />
                  ) : (
                    <input
                      id={field.id}
                      type={field.type}
                      value={form[field.id]}
                      onChange={(e) => setForm({ ...form, [field.id]: e.target.value })}
                      onFocus={() => setFocused(field.id)}
                      onBlur={() => setFocused(null)}
                      className="w-full pt-8 pb-3 px-4 rounded-xl outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 text-theme-heading border border-[var(--border-subtle)] transition-all"
                      style={{ background: 'var(--input-bg)' }}
                    />
                  )}
                  {errors[field.id] && (
                    <p className="text-red-500 text-xs mt-1 font-medium">{errors[field.id]}</p>
                  )}
                </div>
              ))}

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 text-white font-medium shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all disabled:opacity-60"
                data-cursor="pointer"
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message <HiPaperAirplane className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </GlassCard>
        </div>

        <footer className="mt-24 pt-8 border-t border-[var(--border-subtle)] text-center text-sm text-theme-muted">
          <p>
            © {new Date().getFullYear()} {personal.name}. Full Stack Developer — React, Node.js &
            cinematic experiences.
          </p>
        </footer>
      </div>
    </section>
  );
}
