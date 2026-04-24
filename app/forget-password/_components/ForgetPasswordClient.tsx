"use client"
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { forgotPasswordAction, verifyResetCodeAction, resetPasswordAction } from '../forget-password.actions';
import { FiMail, FiKey, FiLock, FiShield, FiEye, FiEyeOff } from 'react-icons/fi';
import { FaCheck } from 'react-icons/fa';

const emailSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

const codeSchema = z.object({
  resetCode: z.string().min(4, 'Code must be at least 4 characters long').max(10, 'Code too long'),
});

const passwordSchema = z.object({
  newPassword: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string().min(6, 'Password must be at least 6 characters'),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export default function ForgetPasswordClient() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);


  const emailForm = useForm({ resolver: zodResolver(emailSchema), defaultValues: { email: '' } });
  const codeForm = useForm({ resolver: zodResolver(codeSchema), defaultValues: { resetCode: '' } });
  const passwordForm = useForm({ resolver: zodResolver(passwordSchema), defaultValues: { newPassword: '', confirmPassword: '' } });

  const onEmailSubmit = async (data: { email: string }) => {
    setIsLoading(true);
    const res = await forgotPasswordAction(data.email);
    setIsLoading(false);
    
    if (res.status === 'success') {
      setEmail(data.email);
      toast.success(res.data?.message || 'Reset code sent to your email!', { position: 'top-center' });
      setStep(2);
    } else {
      toast.error(res.data?.message || res.message || 'Failed to send reset code');
    }
  };

  const onCodeSubmit = async (data: { resetCode: string }) => {
    setIsLoading(true);
    const res = await verifyResetCodeAction(data.resetCode);
    setIsLoading(false);

    if (res.status === 'success' && res.data?.status === 'Success') {
      toast.success('Code verified successfully!', { position: 'top-center' });
      setStep(3);
    } else {
      toast.error(res.data?.message || res.message || 'Invalid verification code');
    }
  };

  const onPasswordSubmit = async (data: any) => {
    setIsLoading(true);
    const res = await resetPasswordAction(email, data.newPassword);
    setIsLoading(false);

    if (res.status === 'success') {
      toast.success('Password reset successfully! You can now log in.', { position: 'top-center' });
      router.push('/login');
    } else {
      toast.error(res.data?.message || res.message || 'Failed to reset password');
    }
  };

  const StepperIcon = ({ currentStep, targetStep, icon: Icon }: any) => {
    const isCompleted = currentStep > targetStep;
    const isActive = currentStep === targetStep;

    let bgColor = 'bg-gray-100';
    let textColor = 'text-gray-400';

    if (isCompleted) {
      bgColor = 'bg-[#00b207]';
      textColor = 'text-white';
    } else if (isActive) {
      bgColor = 'bg-[#00b207] text-white shadow-md shadow-green-600/30 ring-4 ring-green-50';
      textColor = 'text-white';
    }

    return (
      <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${bgColor} ${textColor} relative z-10`}>
        {isCompleted ? <FaCheck size={14} /> : <Icon size={18} />}
      </div>
    );
  };

  return (
    <div className="flex flex-col md:flex-row min-h-[85vh] bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
      

      <div className="hidden md:flex md:w-1/2 bg-[#fcfcfc] border-r border-gray-100 flex-col items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-green-50 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-emerald-50 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
        
        <div className="relative mb-12 animate-in fade-in zoom-in duration-700">
           <div className="w-24 h-24 bg-white rounded-2xl shadow-xl shadow-gray-200/50 flex items-center justify-center relative z-20 border border-green-50">
             <FiLock className="w-10 h-10 text-[#00b207]" />

             <div className="absolute -bottom-6 flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#00b207]"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#00b207]"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#00b207]"></span>
             </div>
           </div>
           
           <div className="absolute -left-12 top-4 w-12 h-12 bg-white rounded-xl shadow-lg flex items-center justify-center -rotate-12 z-10 border border-gray-50">
             <FiMail className="w-5 h-5 text-gray-400" />
           </div>
           <div className="absolute -right-10 top-8 w-10 h-10 bg-white rounded-xl shadow-lg flex items-center justify-center rotate-12 z-10 border border-gray-50">
             <FiShield className="w-5 h-5 text-[#00b207]" />
           </div>
        </div>

        <div className="text-center relative z-20">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-4 tracking-tight">Reset Your Password</h2>
          <p className="text-gray-500 text-sm max-w-sm leading-relaxed mb-8">
            Don&apos;t worry, it happens to the best of us. We&apos;ll help you get back into your account in no time.
          </p>
          <div className="flex items-center justify-center gap-6 text-xs font-bold text-gray-400 uppercase tracking-widest">
            <span className="flex items-center gap-1.5"><FiMail className="text-[#00b207]" /> Email Verification</span>
            <span className="flex items-center gap-1.5"><FiShield className="text-[#00b207]" /> Secure Reset</span>
            <span className="flex items-center gap-1.5"><FiLock className="text-[#00b207]" /> Encrypted</span>
          </div>
        </div>
      </div>

      <div className="w-full md:w-1/2 p-6 md:p-14 flex flex-col justify-center animate-in slide-in-from-right-8 duration-500 fade-in">
        
        <div className="text-center mb-8">
           <h1 className="text-3xl font-black text-[#00b207] tracking-tight mb-6">FreshCart</h1>
           
           {step === 1 && (
             <>
               <h2 className="text-2xl font-bold text-gray-900 mb-2">Forgot Password?</h2>
               <p className="text-gray-500 text-sm">No worries, we&apos;ll send you a reset code</p>
             </>
           )}
           {step === 2 && (
             <>
               <h2 className="text-2xl font-bold text-gray-900 mb-2">Check Your Email</h2>
               <p className="text-gray-500 text-sm">Enter the 6-digit code sent to <span className="font-semibold text-gray-800">{email}</span></p>
             </>
           )}
           {step === 3 && (
             <>
               <h2 className="text-2xl font-bold text-gray-900 mb-2">Create New Password</h2>
               <p className="text-gray-500 text-sm">Your new password must be different from previous passwords</p>
             </>
           )}
        </div>

        <div className="flex items-center justify-center max-w-50 mx-auto mb-10 relative">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-0.5 bg-gray-100 z-0"></div>
          <div 
            className="absolute left-0 top-1/2 -translate-y-1/2 h-0.5 bg-[#00b207] z-0 transition-all duration-500"
            style={{ width: step === 1 ? '0%' : step === 2 ? '50%' : '100%' }}
          ></div>
          
          <div className="w-full flex justify-between z-10">
            <StepperIcon currentStep={step} targetStep={1} icon={FiMail} />
            <StepperIcon currentStep={step} targetStep={2} icon={FiKey} />
            <StepperIcon currentStep={step} targetStep={3} icon={FiLock} />
          </div>
        </div>

        {/* Forms Container */}
        <div className="max-w-md mx-auto w-full">
          
          {/* STEP 1 */}
          {step === 1 && (
            <form onSubmit={emailForm.handleSubmit(onEmailSubmit)} className="space-y-6 animate-in fade-in duration-300">
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-2">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                    <FiMail />
                  </div>
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    {...emailForm.register('email')}
                    className={`pl-11 w-full p-3.5 border rounded-xl focus:outline-none focus:border-[#00b207] focus:ring-1 focus:ring-[#00b207] transition bg-gray-50/50 ${emailForm.formState.errors.email ? 'border-red-500' : 'border-gray-200'}`}
                  />
                </div>
                {emailForm.formState.errors.email && <p className="text-xs text-red-500 mt-1.5 font-medium">{emailForm.formState.errors.email.message as string}</p>}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-[#00b207] hover:bg-[#009e06] text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition disabled:opacity-70 shadow-lg shadow-green-600/20 active:scale-[0.98]"
              >
                {isLoading ? 'Sending...' : 'Send Reset Code'}
              </button>

              <div className="text-center mt-6 space-y-4">
                <Link href="/login" className="text-sm font-semibold text-gray-500 hover:text-[#00b207] flex items-center justify-center gap-1.5">
                  &larr; Back to Sign In
                </Link>
                <p className="text-sm text-gray-500">
                  Remember your password? <Link href="/login" className="text-[#00b207] font-bold hover:underline">Sign In</Link>
                </p>
              </div>
            </form>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <form onSubmit={codeForm.handleSubmit(onCodeSubmit)} className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-2">Verification Code</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                    <FiShield />
                  </div>
                  <input
                    type="text"
                    placeholder="• • • • • •"
                    {...codeForm.register('resetCode')}
                    className={`pl-11 w-full p-3.5 border rounded-xl focus:outline-none focus:border-[#00b207] focus:ring-1 focus:ring-[#00b207] transition text-center tracking-[1em] font-bold text-gray-700 bg-gray-50/50 ${codeForm.formState.errors.resetCode ? 'border-red-500' : 'border-gray-200'}`}
                    maxLength={6}
                  />
                </div>
                {codeForm.formState.errors.resetCode && <p className="text-xs text-red-500 mt-1.5 font-medium">{codeForm.formState.errors.resetCode.message as string}</p>}
                
                <div className="text-center mt-3">
                  <p className="text-sm text-gray-500">
                    Didn&apos;t receive the code? <button type="button" onClick={() => emailForm.handleSubmit(onEmailSubmit)()} className="text-[#00b207] font-bold hover:underline">Resend Code</button>
                  </p>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-[#00b207] hover:bg-[#009e06] text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition disabled:opacity-70 shadow-lg shadow-green-600/20 active:scale-[0.98]"
              >
                {isLoading ? 'Verifying...' : 'Verify Code'}
              </button>

              <div className="text-center mt-6">
                <button type="button" onClick={() => setStep(1)} className="text-sm font-semibold text-gray-500 hover:text-[#00b207] flex items-center justify-center gap-1.5 w-full">
                  &larr; Change email address
                </button>
              </div>
            </form>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)} className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-gray-800 mb-2">New Password</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                      <FiLock />
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter new password"
                      {...passwordForm.register('newPassword')}
                      className={`pl-11 pr-11 w-full p-3.5 border rounded-xl focus:outline-none focus:border-[#00b207] focus:ring-1 focus:ring-[#00b207] transition bg-gray-50/50 ${passwordForm.formState.errors.newPassword ? 'border-red-500' : 'border-gray-200'}`}
                    />
                    <button 
                      type="button" 
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-[#00b207] transition"
                    >
                      {showPassword ? <FiEyeOff /> : <FiEye />}
                    </button>
                  </div>
                  {passwordForm.formState.errors.newPassword && <p className="text-xs text-red-500 mt-1.5 font-medium">{passwordForm.formState.errors.newPassword.message as string}</p>}
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-800 mb-2">Confirm Password</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                      <FiLock />
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Confirm new password"
                      {...passwordForm.register('confirmPassword')}
                      className={`pl-11 pr-11 w-full p-3.5 border rounded-xl focus:outline-none focus:border-[#00b207] focus:ring-1 focus:ring-[#00b207] transition bg-gray-50/50 ${passwordForm.formState.errors.confirmPassword ? 'border-red-500' : 'border-gray-200'}`}
                    />
                  </div>
                  {passwordForm.formState.errors.confirmPassword && <p className="text-xs text-red-500 mt-1.5 font-medium">{passwordForm.formState.errors.confirmPassword.message as string}</p>}
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-[#00b207] hover:bg-[#009e06] text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition disabled:opacity-70 shadow-lg shadow-green-600/20 active:scale-[0.98] mt-4"
              >
                {isLoading ? 'Processing...' : 'Reset Password'}
              </button>
            </form>
          )}

        </div>
      </div>

    </div>
  );
}
