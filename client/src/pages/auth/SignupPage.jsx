import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import AuthLayout from '../../layouts/AuthLayout';
import FormInput from '../../components/forms/FormInput';
import PasswordInput from '../../components/forms/PasswordInput';
import PrimaryButton from '../../components/common/PrimaryButton';
import { STITCH_ASSETS } from '../../constants/assets';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import { validateEmail, validatePassword } from '../../utils/formatters';

export default function SignupPage() {
  const [searchParams] = useSearchParams();
  const redirectTarget = searchParams.get('redirect');
  const navigate = useNavigate();
  const { register } = useAuth();
  const { addToast } = useToast();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Full name must be at least 2 characters.';
    if (!validateEmail(form.email)) next.email = 'Please enter a valid email address.';
    const pwErr = validatePassword(form.password);
    if (pwErr) next.password = pwErr;
    if (form.confirmPassword !== form.password) {
      next.confirmPassword = 'Passwords do not match.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      setLoading(true);
      setServerError('');
      await register({
        name: form.name,
        email: form.email,
        password: form.password,
      });
      addToast({
        type: 'success',
        title: 'Account Created (Demo)',
        message: 'Welcome to RepForge!',
      });
      navigate(redirectTarget || '/dashboard', { replace: true });
    } catch (err) {
      setServerError(err.message || 'Unable to create account.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      heroImage={STITCH_ASSETS.signupHero}
      eyebrow="JOIN REPFORGE"
      heroTitle="START YOUR TRAINING JOURNEY."
      heroSubtitle="Create your member account to select a pass, verify payments securely, and track your gym membership."
    >
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-headline-lg text-primary">Create Account</h1>
          <p className="text-body-md text-on-surface-variant mt-1">
            Register as a RepForge member in under a minute.
          </p>
        </div>

        {serverError && (
          <div className="p-3.5 rounded-lg bg-error-container/25 border border-error/40 text-error text-body-md">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <FormInput
            id="signup-name"
            label="Full Name"
            placeholder="Alex Mercer"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            error={errors.name}
            required
          />

          <FormInput
            id="signup-email"
            type="email"
            label="Email Address"
            placeholder="alex@example.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            error={errors.email}
            required
          />

          <PasswordInput
            id="signup-password"
            label="Password"
            placeholder="Minimum 8 characters"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            error={errors.password}
            helperText="Use at least 8 characters."
            required
          />

          <PasswordInput
            id="signup-confirm-password"
            label="Confirm Password"
            placeholder="Re-enter your password"
            value={form.confirmPassword}
            onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
            error={errors.confirmPassword}
            required
          />

          <PrimaryButton type="submit" loading={loading} className="w-full">
            Create Member Account
          </PrimaryButton>
        </form>

        <p className="text-body-md text-on-surface-variant text-center">
          Already have an account?{' '}
          <Link
            to={redirectTarget ? `/login?redirect=${encodeURIComponent(redirectTarget)}` : '/login'}
            className="text-primary-container font-semibold hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
