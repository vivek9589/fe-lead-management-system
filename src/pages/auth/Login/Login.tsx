import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import RightSideScreen from '../../../../public/right-side-screen.png';

interface LoginFormData {
  email: string;
  password: string;
}

interface FormErrors {
  email?: string;
  password?: string;
}

export const LoginPage: React.FC = () => {
  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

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

    if (!formData.password) {
      newErrors.password = 'Password is required.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const navigate = useNavigate();

  const handleSubmit = () => {
    if (!validateForm()) return;

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      console.log('Login submitted:', formData);
      setIsLoading(false);

      // On successful login, navigate to dashboard
      navigate('/admin/dashboard');
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <>
      <div className=" w-full   min-h-screen h-fit  bg-gradient-to-br from-gray-50 to-gray-100 flex">
        {/* Left Side - Form */}
        <div className=" lg:w-1/2 flex items-center justify-center px-6">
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

                  <div className="mb-6">
                    <h2 className="text-xl font-semibold text-gray-800 mb-2">Admin Login</h2>
                    <p className="text-sm text-gray-600">
                      Please sign-in to your account and start the Follow-Up.
                    </p>
                  </div>

                  <div className="space-y-5">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        EMAIL
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        onKeyPress={handleKeyPress}
                        className={`w-full px-4 py-3 rounded-lg border ${errors.email ? 'border-red-300 bg-red-50' : 'border-gray-300'
                          } focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all`}
                        placeholder="example@gmail.com"
                      />
                      {errors.email && (
                        <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                          PASSWORD
                        </label>
                        <button
                          type="button"
                          onClick={() => navigate('forget-password')}
                          className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
                        >
                          Forgot Password?
                        </button>
                      </div>
                      <div className="relative">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          id="password"
                          name="password"
                          value={formData.password}
                          onChange={handleInputChange}
                          onKeyPress={handleKeyPress}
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

                    <button
                      onClick={handleSubmit}
                      disabled={isLoading}
                      className="w-full bg-black hover:bg-gray-800 text-white font-medium py-3 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"

                    >
                      {isLoading ? 'Signing in...' : 'Sign in'}
                    </button>
                  </div>

                  <div className="mt-6 text-center">
                    <button
                      type="button"
                      onClick={() => navigate('/auth/register')}
                      className="text-indigo-600 hover:text-indigo-700 text-sm font-medium"
                    >
                      New on our platform? Create an account
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => console.log('Employee login clicked')}
                    className="w-full mt-4 bg-black hover:bg-gray-800 text-white font-medium py-3 rounded-lg transition-colors duration-200"
                  >
                    Employee Login
                  </button>
                </div>

                <p className="text-center text-xs text-gray-500 mt-6">
                  © 2024 Leadmanage.in. All rights reserved.
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* Right Side - Image */}
        <div className="lg:w-1/2 flex items-center justify-center ">
          <img
            src={RightSideScreen}
            alt="Auth Visual"
            className=" object-fill w-full h-full"
          // className="max-w-full max-h-full object-contain"
          />
        </div>
      </div>
    </>
  );
};
