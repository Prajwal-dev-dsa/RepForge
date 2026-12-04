import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import AuthLayout from '../../layouts/AuthLayout';
import PasswordInput from '../../components/forms/PasswordInput';
import PrimaryButton from '../../components/common/PrimaryButton';
import { STITCH_ASSETS } from '../../constants/assets';
import { authService } from '../../services/authService';
import { validatePassword } from '../../utils/formatters';

export default function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') || 'demo-token';

  const [form, setForm] = useState({ password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const next = {};
    const pwErr = validatePassword(form.password);
    if (pwErr) next.password = pwErr;
    if (form.confirmPassword !== form.password) next.confirmPassword = 'Passwords do not match.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    try {
      setLoading(true);
      const res = await authService.resetPassword({ token, password: form.password });
      setSuccessMsg(res.message);
    } catch (err) {
      setErrors({ password: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout heroImage={STITCH_ASSETS.loginHero}>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-headline-lg text-primary">Reset Password</h1>
          <p className="text-body-md text-on-surface-variant mt-1">
            Choose a strong new password for your RepForge account.
          </p>
        </div>

        {successMsg && (
          <div className="p-4 rounded-lg bg-secondary-container/20 border border-secondary/40 text-secondary text-body-md">
            {successMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <PasswordInput
            id="reset-password"
            label="New Password"
            placeholder="Minimum 8 characters"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            error={errors.password}
            required
          />
          <PasswordInput
            id="reset-confirm-password"
            label="Confirm New Password"
            placeholder="Re-enter new password"
            value={form.confirmPassword}
            onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
            error={errors.confirmPassword}
            required
          />
          <PrimaryButton type="submit" loading={loading} className="w-full">
            Update Password
          </PrimaryButton>
        </form>

        <p className="text-body-md text-on-surface-variant text-center">
          <Link to="/login" className="text-primary-container font-semibold hover:underline">
            Return to Login
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
