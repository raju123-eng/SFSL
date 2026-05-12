import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { resetPassword } from '@services/authService';
import { ROUTES } from '@constants';
import Button from '@components/ui/Button';
import Input from '@components/ui/Input';

const schema = z.object({
  email: z.string().email('Enter a valid email address'),
});

const ForgotPasswordPage = () => {
  const [sent, setSent] = React.useState(false);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async ({ email }) => {
    try {
      await resetPassword(email);
      setSent(true);
      toast.success('Password reset email sent!');
    } catch (err) {
      toast.error(err.message || 'Failed to send reset email.');
    }
  };

  return (
    <div>
      <h2 className="text-3xl font-black text-white mb-2">Reset Password</h2>
      <p className="text-dark-400 mb-8">
        {sent ? "Check your inbox for the reset link." : "Enter your email and we'll send you a reset link."}
      </p>

      {!sent ? (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Email Address"
            type="email"
            placeholder="you@example.com"
            error={errors.email?.message}
            {...register('email')}
            className="bg-dark-800 border-dark-600 text-white placeholder:text-dark-500"
          />
          <Button type="submit" fullWidth loading={isSubmitting} size="lg">
            Send Reset Link
          </Button>
        </form>
      ) : (
        <div className="bg-primary-500/10 border border-primary-500/30 rounded-2xl p-6 text-center">
          <div className="text-4xl mb-3">📬</div>
          <p className="text-primary-300 font-semibold">Email sent successfully!</p>
          <p className="text-dark-400 text-sm mt-2">
            Check your spam folder if you don't see it within a few minutes.
          </p>
        </div>
      )}

      <p className="text-center text-dark-400 text-sm mt-6">
        <Link to={ROUTES.LOGIN} className="text-primary-400 hover:text-primary-300 font-semibold">
          ← Back to Sign In
        </Link>
      </p>
    </div>
  );
};

export default ForgotPasswordPage;
