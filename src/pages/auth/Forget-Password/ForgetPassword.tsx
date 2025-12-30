import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, CheckCircle } from 'lucide-react';
import { authService } from '../../../services/authService';
import { toast } from 'sonner';
import RightSideScreen from '../../../../public/bgimage.jpg';

interface ForgotPasswordFormData {
  email: string;
}

interface FormErrors {
  email?: string;
}

export const ForgotPasswordPage: React.FC = () => {
  const [formData, setFormData] = useState<ForgotPasswordFormData>({
    email: ''
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isEmailSent, setIsEmailSent] = useState(false);

  const navigate = useNavigate();

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      toast.error('Please enter a valid email address!');
      return;
    }

    setIsLoading(true);

    try {
      const response = await authService.forgotPassword(formData.email);
      
      console.log('Password reset response:', response);
      
      toast.success('Reset link sent successfully!');
      setIsEmailSent(true);
      setIsLoading(false);
      
    } catch (error) {
      const errorMessage = error instanceof Error 
        ? error.message 
        : 'Failed to send reset email. Please try again.';
      
      setErrors({ email: errorMessage });
      toast.error(errorMessage);
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  const handleBackToLogin = () => {
    navigate('/login');
  };

  const handleResendEmail = () => {
    setIsEmailSent(false);
    handleSubmit();
  };

  return (
    <div className="w-full min-h-screen flex flex-col lg:flex-row bg-white">
     
      <div className="absolute top-6 left-6 z-10">
        <img
          src="/bilogo.png"
          alt="Brain Inventory Logo"
          className="h-24 w-auto object-contain"
        />
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center px-8 py-20 lg:py-12 bg-gradient-to-br from-gray-50 to-white">
        <div className="w-full max-w-md">
          {!isEmailSent ? (
            <>
              <div className="mb-10">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  Forgot Password?
                </h1>
                <p className="text-sm text-gray-600">
                  Enter your email address and we'll send you instructions to reset your password.
                </p>
              </div>

              <div className="space-y-5">
                <div>
                  <label 
                    htmlFor="email" 
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      onKeyPress={handleKeyPress}
                      className={`w-full px-4 py-3 pl-11 rounded-lg border ${
                        errors.email 
                          ? 'border-red-300 bg-red-50' 
                          : 'border-gray-300'
                      } focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all`}
                      placeholder="example@gmail.com"
                    />
                    <Mail 
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" 
                      size={20} 
                    />
                  </div>
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                  )}
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={isLoading}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3.5 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md"
                >
                  {isLoading ? 'Sending...' : 'Send Reset Link'}
                </button>
              </div>

              <div className="mt-6 text-center">
                <button
                  type="button"
                  onClick={handleBackToLogin}
                  className="inline-flex items-center text-indigo-600 hover:text-indigo-700 text-sm font-medium transition-colors"
                >
                  <ArrowLeft size={16} className="mr-1" />
                  Back to Login
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
                  <CheckCircle className="text-green-600" size={40} />
                </div>
                <h1 className="text-3xl font-bold text-gray-900 mb-3">
                  Check Your Email
                </h1>
                <p className="text-gray-600 mb-4">
                  We've sent password reset instructions to:
                </p>
                <p className="text-lg font-semibold text-gray-900 mb-4">
                  {formData.email}
                </p>
                <p className="text-sm text-gray-500">
                  Didn't receive the email? Check your spam folder or try again.
                </p>
              </div>

              <div className="space-y-4">
                <button
                  onClick={handleResendEmail}
                  disabled={isLoading}
                  className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-3.5 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Sending...' : 'Resend Email'}
                </button>

                <button
                  onClick={handleBackToLogin}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3.5 rounded-lg transition-all duration-200 shadow-sm hover:shadow-md"
                >
                  Back to Login
                </button>
              </div>
            </>
          )}

           <p className="text-center text-xs mt-8">
            © 2025 Brain Inventory. All rights reserved.
          </p>
        </div>
      </div>

      <div className="hidden lg:flex w-1/2 bg-white overflow-hidden">
        <img
          src={RightSideScreen}
          alt="Lead Management System"
          className="w-full h-full object-cover object-center"
        />
      </div>
    </div>
  );
};