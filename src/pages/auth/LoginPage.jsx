import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { loginWithEmail, loginWithGoogle } from '@services/authService';
import { setUser, setUserData } from '@redux/slices/authSlice';
import { ROLES, ROUTES } from '@constants';
import Button from '@components/ui/Button';
import Input from '@components/ui/Input';

const schema = z.object({
  email:    z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const dashboardRoute = { [ROLES.DONOR]: ROUTES.DONOR_DASHBOARD, [ROLES.NGO]: ROUTES.NGO_DASHBOARD, [ROLES.VOLUNTEER]: ROUTES.VOLUNTEER_DASHBOARD, [ROLES.ADMIN]: ROUTES.ADMIN_DASHBOARD };

const LoginPage = () => {
  const dispatch  = useDispatch();
  const navigate  = useNavigate();
  const [showPw, setShowPw] = useState(false);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
  });

  const handleLogin = async (data) => {
    try {
      const { user, userData } = await loginWithEmail(data.email, data.password);
      dispatch(setUser({ uid: user.uid, email: user.email, displayName: user.displayName, photoURL: user.photoURL }));
      dispatch(setUserData({ ...userData, createdAt: null }));
      toast.success(`Welcome back, ${userData.name}!`);
      navigate(dashboardRoute[userData.role] || ROUTES.HOME);
    } catch (err) {
      toast.error(err.message || 'Login failed. Please check your credentials.');
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const { user, userData } = await loginWithGoogle();
      dispatch(setUser({ uid: user.uid, email: user.email, displayName: user.displayName, photoURL: user.photoURL }));
      dispatch(setUserData({ ...userData, createdAt: null }));
      toast.success(`Welcome, ${userData.name}!`);
      navigate(dashboardRoute[userData.role] || ROUTES.HOME);
    } catch (err) {
      toast.error(err.message || 'Google login failed.');
    }
  };

  return (
    <div>
      <h2 className="text-3xl font-black text-white mb-2">Welcome back</h2>
      <p className="text-dark-400 mb-8">Sign in to your SFSL account</p>

      {/* Google button */}
      <button
        onClick={handleGoogleLogin}
        type="button"
        className="w-full flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20
                   border border-white/20 text-white font-semibold py-3 rounded-xl mb-6
                   transition-all duration-200 hover:-translate-y-0.5"
      >
        <svg className="w-5 h-5" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
        </svg>
        Continue with Google
      </button>

      <div className="relative mb-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-dark-700" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-3 bg-dark-950 text-dark-500">or continue with email</span>
        </div>
      </div>

      <form onSubmit={handleSubmit(handleLogin)} className="space-y-4">
        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          error={errors.email?.message}
          {...register('email')}
          className="bg-dark-800 border-dark-600 text-white placeholder:text-dark-500"
        />
        <Input
          label="Password"
          type={showPw ? 'text' : 'password'}
          placeholder="••••••••"
          error={errors.password?.message}
          iconRight={
            <button type="button" onClick={() => setShowPw(!showPw)}
              className="text-dark-400 hover:text-dark-200 text-sm">{showPw ? '🙈' : '👁️'}</button>
          }
          {...register('password')}
          className="bg-dark-800 border-dark-600 text-white placeholder:text-dark-500"
        />

        <div className="flex justify-end">
          <Link to={ROUTES.FORGOT_PASSWORD} className="text-sm text-primary-400 hover:text-primary-300 transition-colors">
            Forgot password?
          </Link>
        </div>

        <Button type="submit" fullWidth loading={isSubmitting} size="lg">
          Sign In
        </Button>
      </form>

      <p className="text-center text-dark-400 text-sm mt-6">
        Don't have an account?{' '}
        <Link to={ROUTES.REGISTER} className="text-primary-400 hover:text-primary-300 font-semibold">
          Create one →
        </Link>
      </p>
    </div>
  );
};

export default LoginPage;
