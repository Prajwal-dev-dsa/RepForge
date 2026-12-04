import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import FormInput from '../../components/forms/FormInput';
import PasswordInput from '../../components/forms/PasswordInput';
import PrimaryButton from '../../components/common/PrimaryButton';
import { STITCH_ASSETS } from '../../constants/assets';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import { userService } from '../../services/userService';
import { validatePassword } from '../../utils/formatters';

export default function MyProfilePage() {
  const { user, updateLocalUser, logout } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [profile, setProfile] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
  });
  const [savingProfile, setSavingProfile] = useState(false);

  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [pwError, setPwError] = useState('');
  const [savingPw, setSavingPw] = useState(false);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (profile.name.trim().length < 2) {
      addToast({ type: 'error', title: 'Validation Error', message: 'Name is too short.' });
      return;
    }
    try {
      setSavingProfile(true);
      const updatedUser = await userService.updateProfile(profile);
      updateLocalUser(updatedUser);
      addToast({ type: 'success', title: 'Profile Updated', message: 'Your profile has been saved.' });
    } catch (err) {
      addToast({ type: 'error', title: 'Update Failed', message: err.message });
    } finally {
      setSavingProfile(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    const err = validatePassword(passwords.newPassword);
    if (err) {
      setPwError(err);
      return;
    }
    if (passwords.newPassword !== passwords.confirmPassword) {
      setPwError('New passwords do not match.');
      return;
    }
    try {
      setPwError('');
      setSavingPw(true);
      const res = await userService.changePassword(passwords);
      addToast({ type: 'success', title: 'Password Updated', message: res.message });
      await logout();
      navigate('/login', { replace: true });
    } catch (error) {
      setPwError(error.message || 'Unable to update password.');
    } finally {
      setSavingPw(false);
    }
  };

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="ACCOUNT"
        title="My Profile"
        subtitle="Manage your personal information and password security."
      />

      {/* Profile Header Card */}
      <div className="bg-surface-container border border-outline-variant rounded-xl p-6 flex flex-col sm:flex-row items-center gap-5">
        <img
          src={STITCH_ASSETS.profileAvatar}
          alt={user?.name || 'Member avatar'}
          className="w-20 h-20 rounded-full object-cover border-2 border-primary-container"
        />
        <div className="text-center sm:text-left">
          <h2 className="font-display text-headline-md text-primary">{user?.name}</h2>
          <p className="text-body-md text-on-surface-variant">{user?.email}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Edit Profile */}
        <form
          onSubmit={handleSaveProfile}
          className="bg-surface-container border border-outline-variant rounded-xl p-6 space-y-4"
        >
          <h3 className="font-display text-headline-sm text-primary pb-3 border-b border-outline-variant">
            Personal Details
          </h3>
          <FormInput
            id="profile-name"
            label="Full Name"
            value={profile.name}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
            required
          />
          <FormInput
            id="profile-email"
            label="Email Address"
            value={user?.email || ''}
            disabled
            helperText="Email cannot be changed directly."
          />
          <FormInput
            id="profile-phone"
            label="Phone Number"
            placeholder="+91 98765 43210"
            value={profile.phone}
            onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
          />
          <PrimaryButton type="submit" loading={savingProfile}>
            Save Changes
          </PrimaryButton>
        </form>

        {/* Change Password */}
        <form
          onSubmit={handleChangePassword}
          className="bg-surface-container border border-outline-variant rounded-xl p-6 space-y-4"
        >
          <h3 className="font-display text-headline-sm text-primary pb-3 border-b border-outline-variant">
            Change Password
          </h3>
          {pwError && (
            <div className="p-3 rounded-lg bg-error-container/25 border border-error/40 text-error text-body-sm">
              {pwError}
            </div>
          )}
          <PasswordInput
            id="current-pw"
            label="Current Password"
            value={passwords.currentPassword}
            onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
            required
          />
          <PasswordInput
            id="new-pw"
            label="New Password"
            value={passwords.newPassword}
            onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
            required
          />
          <PasswordInput
            id="confirm-pw"
            label="Confirm New Password"
            value={passwords.confirmPassword}
            onChange={(e) => setPasswords({ ...passwords, confirmPassword: e.target.value })}
            required
          />
          <PrimaryButton type="submit" loading={savingPw}>
            Update Password
          </PrimaryButton>
        </form>
      </div>
    </div>
  );
}
