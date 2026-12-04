import { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../../layouts/AuthLayout';
import FormInput from '../../components/forms/FormInput';
import PrimaryButton from '../../components/common/PrimaryButton';
import { STITCH_ASSETS } from '../../constants/assets';
import { authService } from '../../services/authService';
import { validateEmail } from '../../utils/formatters';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    try {
      setError('');
      setLoading(true);
      const res = await authService.forgotPassword({ email });
      setSuccessMsg(res.message);
    } catch (err) {
      setError(err.message || 'Unable to process request.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout heroImage={STITCH_ASSETS.loginHero}>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-headline-lg text-primary">Forgot Password</h1>
          <p className="text-body-md text-on-surface-variant mt-1">
            Enter your registered email to request a password reset link.
          </p>
        </div>

        {successMsg && (
          <div className="p-4 rounded-lg bg-secondary-container/20 border border-secondary/40 text-secondary text-body-md">
            {successMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <FormInput
            id="forgot-email"
            type="email"
            label="Email Address"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={error}
            required
          />
          <PrimaryButton type="submit" loading={loading} className="w-full">
            Send Reset Link
          </PrimaryButton>
        </form>

        <p className="text-body-md text-on-surface-variant text-center">
          Remembered your password?{' '}
          <Link to="/login" className="text-primary-container font-semibold hover:underline">
            Back to Login
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
