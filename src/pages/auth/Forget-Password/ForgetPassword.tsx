import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, CheckCircle } from 'lucide-react';
import RightSideScreen from '../../../../public/right-side-screen.png';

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

  const handleSubmit = () => {
    if (!validateForm()) return;

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      console.log('Password reset email sent to:', formData.email);
      setIsLoading(false);
      setIsEmailSent(true);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  const handleBackToLogin = () => {
    navigate('/auth/login');
  };

  return (
    <div className="w-full min-h-screen h-fit bg-gradient-to-br from-gray-50 to-gray-100 flex">
      {/* Left Side - Form */}
      <div className="lg:w-1/2 flex items-center justify-center px-6">
        <div className="w-full max-w-md">
          <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center mb-4">
                    <div className="bg-white-600 rounded-lg p-2">
                      <img
                        src="/bi22222.png"
                        alt="Logo"
                        className="w-15 h-15 object-contain"
                      />
                    </div>
                  </div>
                  <h1 className="text-2xl font-bold text-gray-900 mb-1">
                    Brain Inventroy
                  </h1>
                  <p className="text-sm text-gray-500">Lead Management System</p>
                </div>

                {!isEmailSent ? (
                  <>
                    <div className="mb-6">
                      <h2 className="text-xl font-semibold text-gray-800 mb-2">
                        Forgot Password?
                      </h2>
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
                          EMAIL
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
                        className="w-full bg-black hover:bg-gray-800 text-white font-medium py-3 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isLoading ? 'Sending...' : 'Send Reset Link'}
                      </button>
                    </div>

                    <div className="mt-6 text-center">
                      <button
                        type="button"
                        onClick={handleBackToLogin}
                        className="inline-flex items-center text-indigo-600 hover:text-indigo-700 text-sm font-medium"
                      >
                        <ArrowLeft size={16} className="mr-1" />
                        Back to Login
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="text-center mb-6">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                        <CheckCircle className="text-green-600" size={32} />
                      </div>
                      <h2 className="text-xl font-semibold text-gray-800 mb-2">
                        Check Your Email
                      </h2>
                      <p className="text-sm text-gray-600 mb-4">
                        We've sent password reset instructions to:
                      </p>
                      <p className="text-sm font-medium text-gray-900 mb-4">
                        {formData.email}
                      </p>
                      <p className="text-xs text-gray-500">
                        Didn't receive the email? Check your spam folder or try again.
                      </p>
                    </div>

                    <div className="space-y-4">
                      <button
                        onClick={() => setIsEmailSent(false)}
                        className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-3 rounded-lg transition-colors duration-200"
                      >
                        Resend Email
                      </button>

                      <button
                        onClick={handleBackToLogin}
                        className="w-full bg-black hover:bg-gray-800 text-white font-medium py-3 rounded-lg transition-colors duration-200"
                      >
                        Back to Login
                      </button>
                    </div>
                  </>
                )}
              </div>

              <p className="text-center text-xs text-gray-500 mt-6">
                © 2024 Leadmanage.in. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Image */}
      <div className="lg:w-1/2 flex items-center justify-center">
        <img
          src={RightSideScreen}
          alt="Auth Visual"
          className="object-fill w-full h-full"
        />
      </div>
    </div>
  );
};