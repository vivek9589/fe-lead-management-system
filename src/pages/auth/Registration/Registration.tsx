import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import RightSideScreen from '../../../../public/right-side-screen.png';

interface RegistrationFormData {
  name: string;
  email: string;
  mobileNo: string;
  password: string;
  planName: string;
  countryCode: string;
  agreeToTerms: boolean;
}

interface FormErrors {
  name?: string;
  email?: string;
  mobileNo?: string;
  password?: string;
  agreeToTerms?: string;
}

const RegistrationPage: React.FC = () => {
  const [formData, setFormData] = useState<RegistrationFormData>({
    name: '',
    email: '',
    mobileNo: '',
    password: '',
    planName: 'Free Tier (0 + GST - Total Rs.0) / $0',
    countryCode: '+91',
    agreeToTerms: false
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateMobile = (mobile: string): boolean => {
    const mobileRegex = /^[0-9]{10}$/;
    return mobileRegex.test(mobile);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSendOTP = () => {
    if (!formData.mobileNo) {
      setErrors(prev => ({ ...prev, mobileNo: 'Mobile number is required' }));
      return;
    }
    if (!validateMobile(formData.mobileNo)) {
      setErrors(prev => ({ ...prev, mobileNo: 'Please enter a valid 10-digit mobile number' }));
      return;
    }

    setOtpSent(true);
    console.log('OTP sent to:', formData.countryCode + formData.mobileNo);
    setTimeout(() => setOtpSent(false), 3000);
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.mobileNo) {
      newErrors.mobileNo = 'Mobile number is required';
    } else if (!validateMobile(formData.mobileNo)) {
      newErrors.mobileNo = 'Please enter a valid 10-digit mobile number';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) return;

    setIsLoading(true);

    setTimeout(() => {
      console.log('Registration submitted:', formData);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="w-full  min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex">
      {/* Left Side - Form */}
      <div className="lg:w-1/2 flex items-center justify-center px-6">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            {/* Logo */}
          <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center mb-4">
                <img
                  src="/bi22222.png"
                  alt="Logo"
                  className="w-15 h-15 object-contain"
                />
              </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">
                Brain Inventory
            </h1>
            <p className="text-sm text-gray-500">Lead Management System</p>
          </div>


            {/* Form */}
            <div className="space-y-5">
              {/* Row 1: Name and Mobile */}
              <div className="flex flex-col gap-6">
                {/* Name Field */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-600 mb-2">
                    NAME
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-lg border ${errors.name ? 'border-red-300 bg-red-50' : 'border-gray-300'
                      } focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all`}
                    placeholder="Your Name"
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                  )}
                </div>

                {/* Mobile Field */}
                <div className='mr-3'>
                  <label htmlFor="mobileNo" className="block text-sm font-medium text-gray-600 mb-2">
                    MOBILE NO
                  </label>
                  <div className="flex gap-2">
                    <div className="flex items-center px-3 rounded-lg border border-gray-300 bg-gray-50">
                      <span className="text-2xl mr-2">🇮🇳</span>
                      <span className="text-sm text-gray-700">+91</span>
                      <svg className="w-4 h-4 ml-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                    <input
                      type="tel"
                      id="mobileNo"
                      name="mobileNo"
                      value={formData.mobileNo}
                      onChange={handleInputChange}
                      className={`flex-1 px-4 py-3 rounded-lg border ${errors.mobileNo ? 'border-red-300 bg-red-50' : 'border-gray-300'
                        } focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all`}
                      placeholder="Mobile No"
                      maxLength={10}
                    />
                    <button
                      type="button"
                      onClick={handleSendOTP}
                      className={`px-3 py-2 text-sm rounded-lg font-medium transition-colors ${otpSent
                        ? 'bg-green-600 text-white'
                        : 'bg-black hover:bg-gray-800 text-white'
                        }`}
                    >
                      {otpSent ? 'OTP Sent!' : 'Send OTP'}
                    </button>
                  </div>
                  {errors.mobileNo && (
                    <p className="mt-1 text-sm text-red-600">{errors.mobileNo}</p>
                  )}
                </div>
              </div>

              {/* Row 2: Email and Password */}
              <div className="flex flex-col gap-6">

                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-600 mb-2">
                    EMAIL
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-lg border ${errors.email ? 'border-red-300 bg-red-50' : 'border-gray-300'
                      } focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all`}
                    placeholder="Email"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                  )}
                </div>

                {/* Password Field */}
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-600 mb-2">
                    PASSWORD
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-lg border ${errors.password ? 'border-red-300 bg-red-50' : 'border-gray-300'
                        } focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all pr-12`}
                      placeholder="••••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-1 text-sm text-red-600">{errors.password}</p>
                  )}
                </div>
              </div>

              {/* Plan Name */}
              <div>
                <label htmlFor="planName" className="block text-sm font-medium text-gray-600 mb-2">
                  PLAN NAME
                </label>
                <input
                  type="text"
                  id="planName"
                  name="planName"
                  value={formData.planName}
                  readOnly
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 text-gray-600 cursor-not-allowed outline-none"
                />
              </div>

              {/* Terms and Conditions */}
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="agreeToTerms"
                  name="agreeToTerms"
                  checked={formData.agreeToTerms}
                  onChange={handleInputChange}
                  className="mt-1 w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-2 focus:ring-indigo-500"
                />
                <label htmlFor="agreeToTerms" className="text-sm text-gray-600">
                  I agree to your{' '}
                  <button type="button" className="text-indigo-600 hover:text-indigo-700 font-medium">
                    Terms of Service
                  </button>{' '}
                  and{' '}
                  <button type="button" className="text-indigo-600 hover:text-indigo-700 font-medium">
                    Privacy Policy
                  </button>{' '}
                  and{' '}
                  <button type="button" className="text-indigo-600 hover:text-indigo-700 font-medium">
                    Refund Policy
                  </button>
                </label>
              </div>
              {errors.agreeToTerms && (
                <p className="text-sm text-red-600">{errors.agreeToTerms}</p>
              )}

              {/* Sign Up Button */}
              <div className="flex justify-center pt-4">
                <button
                  onClick={handleSubmit}
                  disabled={isLoading}
                  className="px-12 py-3 bg-black hover:bg-gray-800 text-white font-medium rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Signing Up...' : 'Sign Up'}
                </button>
              </div>
            </div>
          </div>

          {/* Footer */}
          <p className="text-center text-sm text-gray-400 mt-6">
            Copyright © Lead Management System.
          </p>
        </div>
      </div>

      {/* Right Side - Image */}
      <div className="lg:w-1/2  flex items-center justify-center ">
        <img
          src={RightSideScreen}
          alt="Auth Visual"
          className=" object-fill  h-full w-full "
        // className="max-w-full max-h-full object-contain"
        />
      </div>
    </div>
  );
};

export default RegistrationPage;