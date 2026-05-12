import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { useAuth } from '@hooks/useAuth';
import { updateUserProfile, uploadAvatar } from '@services/userService';
import { setUserData } from '@redux/slices/authSlice';
import Button from '@components/ui/Button';
import Input from '@components/ui/Input';

const schema = z.object({
  name:  z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().optional(),
  organizationName: z.string().optional(),
});

const ProfilePage = () => {
  const dispatch    = useDispatch();
  const { userData, user } = useAuth();
  const [uploading, setUploading] = useState(false);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name:  userData?.name || '',
      phone: userData?.phone || '',
      organizationName: userData?.organizationName || '',
    },
  });

  const onSubmit = async (data) => {
    try {
      await updateUserProfile(user.uid, data);
      dispatch(setUserData({ ...userData, ...data }));
      toast.success('Profile updated!');
    } catch {
      toast.error('Failed to update profile');
    }
  };

  const handleAvatarChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadAvatar(user.uid, file);
      dispatch(setUserData({ ...userData, photoURL: url }));
      toast.success('Avatar updated!');
    } catch {
      toast.error('Failed to upload avatar');
    } finally { setUploading(false); }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h2 className="text-2xl font-bold text-dark-900 dark:text-white">Profile Settings</h2>

      {/* Avatar */}
      <div className="bg-white dark:bg-dark-800 rounded-2xl border border-dark-100 dark:border-dark-700 p-6">
        <h3 className="font-bold text-dark-900 dark:text-white mb-4">Profile Photo</h3>
        <div className="flex items-center gap-6">
          <div className="relative">
            {userData?.photoURL ? (
              <img src={userData.photoURL} alt="Avatar"
                className="w-20 h-20 rounded-2xl object-cover border-4 border-primary-100 dark:border-primary-900/30" />
            ) : (
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-3xl font-bold">
                {userData?.name?.[0]?.toUpperCase() || 'U'}
              </div>
            )}
          </div>
          <label className="cursor-pointer">
            <input type="file" accept="image/*" onChange={handleAvatarChange} className="hidden" />
            <Button type="button" variant="secondary" size="sm" loading={uploading}>
              {uploading ? 'Uploading…' : 'Change Photo'}
            </Button>
          </label>
        </div>
      </div>

      {/* Profile form */}
      <form onSubmit={handleSubmit(onSubmit)}
        className="bg-white dark:bg-dark-800 rounded-2xl border border-dark-100 dark:border-dark-700 p-6 space-y-5">
        <h3 className="font-bold text-dark-900 dark:text-white">Personal Information</h3>
        <Input label="Full Name" error={errors.name?.message} required {...register('name')} />
        <Input label="Email" type="email" value={userData?.email || ''} readOnly
          className="opacity-60 cursor-not-allowed" hint="Email cannot be changed" />
        <Input label="Phone" type="tel" placeholder="+91 9999999999" {...register('phone')} />
        {(userData?.role === 'ngo') && (
          <Input label="Organization Name" {...register('organizationName')} />
        )}

        <div className="flex items-center gap-3 pt-2">
          <span className="text-sm text-dark-500">Role:</span>
          <span className="bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 px-3 py-1 rounded-full text-sm font-semibold capitalize">
            {userData?.role}
          </span>
          {userData?.verified && (
            <span className="text-green-500 text-sm font-semibold flex items-center gap-1">✅ Verified</span>
          )}
        </div>

        <Button type="submit" loading={isSubmitting}>Save Changes</Button>
      </form>
    </div>
  );
};

export default ProfilePage;
