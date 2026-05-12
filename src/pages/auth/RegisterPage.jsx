import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { registerWithEmail } from '@services/authService';
import { setUser, setUserData } from '@redux/slices/authSlice';
import { ROLES, ROUTES } from '@constants';
import Button from '@components/ui/Button';
import Input from '@components/ui/Input';

const schema = z.object({
  name:     z.string().min(2, 'Name must be at least 2 characters'),
  email:    z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
  role:     z.enum([ROLES.DONOR, ROLES.NGO, ROLES.VOLUNTEER]),
  phone:    z.string().optional(),
  organizationName: z.string().optional(),
}).refine((d) => d.password === d.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

const roleOptions = [
  { value: ROLES.DONOR,     label: '🍱 Food Donor',      desc: 'I have surplus food to donate' },
  { value: ROLES.NGO,       label: '🏛️ NGO / Organization', desc: 'We distribute food to communities' },
  { value: ROLES.VOLUNTEER, label: '🚴 Volunteer',        desc: 'I want to help with deliveries' },
];

const dashboardRoute = { [ROLES.DONOR]: ROUTES.DONOR_DASHBOARD, [ROLES.NGO]: ROUTES.NGO_DASHBOARD, [ROLES.VOLUNTEER]: ROUTES.VOLUNTEER_DASHBOARD };

const RegisterPage = () => {
  const dispatch  = useDispatch();
  const navigate  = useNavigate();
  const [showPw, setShowPw] = useState(false);

  const { register, handleSubmit, watch, setValue, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { role: ROLES.DONOR },
  });

  const selectedRole = watch('role');

  const onSubmit = async (data) => {
    try {
      const { user, userData } = await registerWithEmail(data);
      dispatch(setUser({ uid: user.uid, email: user.email, displayName: user.displayName, photoURL: user.photoURL }));
      dispatch(setUserData({ ...userData, createdAt: null }));
      toast.success(`Welcome to SFSL, ${userData.name}!`);
      navigate(dashboardRoute[userData.role] || ROUTES.HOME);
    } catch (err) {
      toast.error(err.message || 'Registration failed.');
    }
  };

  return (
    <div>
      <h2 className="text-3xl font-black text-white mb-2">Join SFSL</h2>
      <p className="text-dark-400 mb-6">Create your account and start making an impact</p>

      {/* Role selector */}
      <div className="mb-6">
        <p className="text-sm font-medium text-dark-300 mb-3">I am a…</p>
        <div className="grid grid-cols-1 gap-2">
          {roleOptions.map(({ value, label, desc }) => (
            <button
              key={value}
              type="button"
              onClick={() => setValue('role', value)}
              className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all duration-200
                ${selectedRole === value
                  ? 'border-primary-500 bg-primary-500/10 text-white'
                  : 'border-dark-700 bg-dark-800/50 text-dark-300 hover:border-dark-500'}`}
            >
              <span className="text-xl">{label.split(' ')[0]}</span>
              <div>
                <div className="font-semibold text-sm">{label.slice(2)}</div>
                <div className="text-xs text-dark-500">{desc}</div>
              </div>
              {selectedRole === value && <span className="ml-auto text-primary-400 text-lg">✓</span>}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <Input label="Full Name" placeholder="John Doe" error={errors.name?.message}
            {...register('name')} className="bg-dark-800 border-dark-600 text-white placeholder:text-dark-500" />
          <Input label="Phone" type="tel" placeholder="+91 9999999999" error={errors.phone?.message}
            {...register('phone')} className="bg-dark-800 border-dark-600 text-white placeholder:text-dark-500" />
        </div>

        {selectedRole === ROLES.NGO && (
          <Input label="Organization Name" placeholder="Your NGO name"
            error={errors.organizationName?.message}
            {...register('organizationName')}
            className="bg-dark-800 border-dark-600 text-white placeholder:text-dark-500" />
        )}

        <Input label="Email" type="email" placeholder="you@example.com"
          error={errors.email?.message} {...register('email')}
          className="bg-dark-800 border-dark-600 text-white placeholder:text-dark-500" />

        <div className="grid grid-cols-2 gap-4">
          <Input label="Password" type={showPw ? 'text' : 'password'} placeholder="••••••••"
            error={errors.password?.message} {...register('password')}
            className="bg-dark-800 border-dark-600 text-white placeholder:text-dark-500" />
          <Input label="Confirm Password" type={showPw ? 'text' : 'password'} placeholder="••••••••"
            error={errors.confirmPassword?.message} {...register('confirmPassword')}
            className="bg-dark-800 border-dark-600 text-white placeholder:text-dark-500" />
        </div>

        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" onChange={() => setShowPw(!showPw)}
            className="rounded border-dark-600 bg-dark-800 text-primary-500" />
          <span className="text-sm text-dark-400">Show passwords</span>
        </label>

        <Button type="submit" fullWidth loading={isSubmitting} size="lg">
          Create Account
        </Button>
      </form>

      <p className="text-center text-dark-400 text-sm mt-6">
        Already have an account?{' '}
        <Link to={ROUTES.LOGIN} className="text-primary-400 hover:text-primary-300 font-semibold">
          Sign in →
        </Link>
      </p>
    </div>
  );
};

export default RegisterPage;
