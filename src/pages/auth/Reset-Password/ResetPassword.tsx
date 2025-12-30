import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Eye, EyeOff } from 'lucide-react';
import RightSideScreen from '../../../../public/bgimage.jpg';
import { authService } from '../../../services/authService';

interface FormErrors {
  password?: string;
  confirmPassword?: string;
  api?: string;
}

export const ResetPasswordPage: React.FC = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // ✅ Get token from URL
  const token = searchParams.get('token');

  /* ------------------------ Validation (UI ONLY) ------------------------ */
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!token) {
      newErrors.api = 'Invalid or expired reset link.';
    }

    if (!password.trim()) {
      newErrors.password = 'Password is required.';
    }

    if (!confirmPassword.trim()) {
      newErrors.confirmPassword = 'Confirm password is required.';
    }

    if (password && confirmPassword && password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /* ------------------------ Submit ------------------------ */
  const handleSubmit = async () => {
    if (!validateForm()) return;

    try {
      setIsLoading(true);
      setErrors({});

      // ✅ Correct API call
      await authService.resetPassword(token as string, password);

      setIsSuccess(true);
    } catch (err: any) {
      setErrors({
        api: err?.message || 'Failed to reset password.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToLogin = () => {
    navigate('/login');
  };

  return (
    <div className="w-full min-h-screen flex flex-col lg:flex-row bg-white">
      {/* Logo */}
      <div className="absolute left-6 z-10">
        <img
          src="/bilogo.png"
          alt="Brain Inventory Logo"
          className="h-40 w-auto object-contain"
        />
      </div>

      {/* Left Section */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-8 py-20 lg:py-12 bg-gradient-to-br from-gray-50 to-white">
        <div className="w-full max-w-md pt-8">
          {!isSuccess ? (
            <>
              <div className="mb-10 pt-10">
                <h1 className="text-3xl font-bold text-gray-900 mb-1 ">
                  Reset Password
                </h1>
                <p className="text-sm text-gray-600">
                  Enter and confirm your new password.
                </p>
              </div>

              {errors.api && (
                <p className="mb-4 text-sm text-red-600">{errors.api}</p>
              )}

              <div className="space-y-5">
                {/* New Password */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    New Password
                  </label>

                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className={`w-full px-4 py-3 pr-11 rounded-lg border ${
                        errors.password
                          ? 'border-red-300 bg-red-50'
                          : 'border-gray-300'
                      } focus:ring-2 focus:ring-indigo-500 outline-none`}
                      placeholder="Enter new password"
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
                    <p className="mt-1 text-sm text-red-600">
                      {errors.password}
                    </p>
                  )}
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Confirm Password
                  </label>

                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className={`w-full px-4 py-3 rounded-lg border ${
                      errors.confirmPassword
                        ? 'border-red-300 bg-red-50'
                        : 'border-gray-300'
                    } focus:ring-2 focus:ring-indigo-500 outline-none`}
                    placeholder="Confirm new password"
                  />

                  {errors.confirmPassword && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.confirmPassword}
                    </p>
                  )}
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={isLoading}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3.5 rounded-lg disabled:opacity-50"
                >
                  {isLoading ? 'Updating...' : 'Reset Password'}
                </button>
              </div>

              <div className="mt-6 text-center">
                <button
                  onClick={handleBackToLogin}
                  className="inline-flex items-center text-indigo-600 hover:text-indigo-700 text-sm font-medium"
                >
                  <ArrowLeft size={16} className="mr-1" />
                  Back to Login
                </button>
              </div>
            </>
          ) : (
            /* ---------------- Success State ---------------- */
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
                <CheckCircle className="text-green-600" size={40} />
              </div>

              <h1 className="text-3xl font-bold text-gray-900 mb-3">
                Password Updated
              </h1>

              <p className="text-gray-600 mb-6">
                Your password has been reset successfully.
              </p>

              <button
                onClick={handleBackToLogin}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3.5 rounded-lg"
              >
                Back to Login
              </button>
            </div>
          )}

          <p className="text-center text-xs mt-8 text-gray-500">
            © 2025 Brain Inventory. All rights reserved.
          </p>
        </div>
      </div>

      {/* Right Image */}
      <div className="hidden lg:flex w-1/2 bg-white overflow-hidden">
        <img
          src={RightSideScreen}
          alt="Reset Password"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};
