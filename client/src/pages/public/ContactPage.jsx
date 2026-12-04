import { useState } from 'react';
import FormInput from '../../components/forms/FormInput';
import PrimaryButton from '../../components/common/PrimaryButton';
import { STITCH_ASSETS } from '../../constants/assets';
import { userService } from '../../services/userService';
import { validateEmail } from '../../utils/formatters';
import { useToast } from '../../hooks/useToast';

export default function ContactPage() {
  const { addToast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState('');

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Full name is required.';
    if (!validateEmail(form.email)) next.email = 'Please enter a valid email address.';
    if (!form.subject.trim()) next.subject = 'Subject is required.';
    if (form.message.trim().length < 10) {
      next.message = 'Message must be at least 10 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      setSubmitting(true);
      const res = await userService.submitContactForm(form);
      setSubmittedMessage(res.message);
      setForm({ name: '', email: '', subject: '', message: '' });
      addToast({
        type: 'success',
        title: 'Message Recorded (Demo)',
        message: res.message,
      });
    } catch (err) {
      addToast({ type: 'error', title: 'Submission Error', message: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-16">
      <div className="max-w-2xl mb-12">
        <p className="text-label-md text-primary-container uppercase tracking-widest mb-2">
          CONTACT US
        </p>
        <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-primary mb-3">
          Visit or Message RepForge
        </h1>
        <p className="text-body-lg text-on-surface-variant">
          Questions about memberships, personal training, or club hours? Send us a message below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-3 bg-surface-container border border-outline-variant rounded-xl p-6 sm:p-8 space-y-5"
        >
          {submittedMessage && (
            <div className="p-4 rounded-lg bg-secondary-container/20 border border-secondary/40 text-secondary text-body-md">
              {submittedMessage}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <FormInput
              id="contact-name"
              label="Full Name"
              placeholder="Alex Mercer"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              error={errors.name}
              required
            />
            <FormInput
              id="contact-email"
              type="email"
              label="Email Address"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              error={errors.email}
              required
            />
          </div>

          <FormInput
            id="contact-subject"
            label="Subject"
            placeholder="Membership inquiry"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            error={errors.subject}
            required
          />

          <div>
            <label htmlFor="contact-message" className="block text-label-md text-on-surface mb-1.5">
              Message <span className="text-primary-container">*</span>
            </label>
            <textarea
              id="contact-message"
              rows={5}
              placeholder="Tell us how we can help..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className={`w-full rounded-lg bg-surface-container-low border px-3.5 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-1 ${
                errors.message
                  ? 'border-rf-danger focus:border-rf-danger focus:ring-rf-danger'
                  : 'border-outline-variant focus:border-primary-container focus:ring-primary-container'
              }`}
            />
            {errors.message && <p className="mt-1.5 text-body-sm text-rf-danger">{errors.message}</p>}
          </div>

          <PrimaryButton type="submit" loading={submitting} icon="send">
            Send Message
          </PrimaryButton>
        </form>

        {/* Club Details & Map */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-surface-container border border-outline-variant rounded-xl p-6 space-y-4">
            <h2 className="font-display text-headline-sm text-primary">
              Club Details (Sample)
            </h2>
            <div className="space-y-3 text-body-md text-on-surface-variant">
              <p className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-primary-container text-[20px]">
                  location_on
                </span>
                <span>100 Feet Road, Indiranagar, Bengaluru 560038</span>
              </p>
              <p className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-primary-container text-[20px]">
                  call
                </span>
                <span>+91 80 4123 4567 (Placeholder)</span>
              </p>
              <p className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-primary-container text-[20px]">
                  mail
                </span>
                <span>hello@repforge.example</span>
              </p>
              <p className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-primary-container text-[20px]">
                  schedule
                </span>
                <span>Mon–Sat: 5 AM – 11 PM · Sun: 7 AM – 8 PM</span>
              </p>
            </div>
          </div>

          <div className="rounded-xl overflow-hidden border border-outline-variant aspect-[4/3] bg-surface-container">
            <img
              src={STITCH_ASSETS.contactMap}
              alt="RepForge Indiranagar Bengaluru location map"
              loading="lazy"
              className="w-full h-full object-cover opacity-85"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
