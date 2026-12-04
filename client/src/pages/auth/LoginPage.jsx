import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import AuthLayout from '../../layouts/AuthLayout';
import FormInput from '../../components/forms/FormInput';
import PasswordInput from '../../components/forms/PasswordInput';
import PrimaryButton from '../../components/common/PrimaryButton';
import { STITCH_ASSETS } from '../../constants/assets';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import { validateEmail } from '../../utils/formatters';

export default function LoginPage() {
  const [searchParams] = useSearchParams();
  const redirectTarget = searchParams.get('redirect');
  const navigate = useNavigate();
  const { login } = useAuth();
  const { addToast } = useToast();

  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const next = {};
    if (!validateEmail(form.email)) next.email = 'Please enter a valid email address.';
    if (!form.password) next.password = 'Password is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      setLoading(true);
      setServerError('');
      const user = await login({ email: form.email, password: form.password });
      addToast({ type: 'success', title: 'Signed In', message: `Welcome back, ${user.name}` });
      if (redirectTarget) {
        navigate(redirectTarget, { replace: true });
      } else {
        navigate(user.role === 'admin' ? '/admin' : '/dashboard', { replace: true });
      }
    } catch (err) {
      setServerError(err.message || 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout heroImage={STITCH_ASSETS.loginHero}>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-headline-lg text-primary">Welcome Back</h1>
          <p className="text-body-md text-on-surface-variant mt-1">
            Sign in to manage your RepForge membership.
          </p>
        </div>

        {serverError && (
          <div className="p-3.5 rounded-lg bg-error-container/25 border border-error/40 text-error text-body-md">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <FormInput
            id="login-email"
            type="email"
            label="Email Address"
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            error={errors.email}
            required
          />

          <PasswordInput
            id="login-password"
            label="Password"
            placeholder="Enter your password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            error={errors.password}
            required
          />

          <div className="flex items-center justify-end text-body-sm">
            <Link to="/forgot-password" className="text-primary-container hover:underline">
              Forgot password?
            </Link>
          </div>

          <PrimaryButton type="submit" loading={loading} className="w-full">
            Sign In
          </PrimaryButton>
        </form>

        <p className="text-body-md text-on-surface-variant text-center">
          New to RepForge?{' '}
          <Link
            to={redirectTarget ? `/signup?redirect=${encodeURIComponent(redirectTarget)}` : '/signup'}
            className="text-primary-container font-semibold hover:underline"
          >
            Create an account
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
