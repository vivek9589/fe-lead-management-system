import React, { useState } from 'react';
import { X, Save } from 'lucide-react';
import type { EditUserFormData, User } from '../../../types';

interface EditUserModalProps {
  user: User;
  onClose: () => void;
  onSave: (user: User) => void;
}

export const EditUserModal: React.FC<EditUserModalProps> = ({
  user,
  onClose,
  onSave,
}) => {
  const [formData, setFormData] = useState<EditUserFormData>({
    name: user.name,
    email: user.email ?? '',
    role: user.role ?? 'Sales User',
    isActive: user.isActive ?? true,
    salesTarget: {
      monthlyTarget: user.salesTarget?.monthlyTarget,
      quarterlyTarget: user.salesTarget?.quarterlyTarget,
      targetMonth: user.salesTarget?.targetMonth,
      targetYear: user.salesTarget?.targetYear,
      yearlyTarget: user.salesTarget?.yearlyTarget,
    },
  });


  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    monthlyTarget?: string;
  }>({});

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === 'target') return;
    setFormData(prev => ({
      ...prev,
      [name]:
        name === 'role'
          ? (value as EditUserFormData['role'])
          : value,
    }));

    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleStatusToggle = () => {
    setFormData(prev => ({ ...prev, isActive: !prev.isActive }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate
    const newErrors: { name?: string; email?: string; monthlyTarget?: string; } = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (
      formData.salesTarget?.monthlyTarget !== undefined &&
      formData.salesTarget?.monthlyTarget < 0
    ) {
      newErrors.monthlyTarget = 'Monthly target must be 0 or greater';
    }



    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Save
    const updatedUser: User = {
      ...user,
      name: formData.name,
      email: formData.email,
      role: formData.role,
      isActive: formData.isActive,
      salesTarget: {
        ...user.salesTarget,
        monthlyTarget: formData.salesTarget?.monthlyTarget,
        yearlyTarget: formData.salesTarget?.yearlyTarget,
      },
    };

    onSave(updatedUser);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-xl font-semibold text-gray-900">Edit User</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none ${errors.name ? 'border-red-300 bg-red-50' : 'border-gray-300'
                }`}
              placeholder="Enter full name"
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-600">{errors.name}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none ${errors.email ? 'border-red-300 bg-red-50' : 'border-gray-300'
                }`}
              placeholder="user@example.com"
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-600">{errors.email}</p>
            )}
          </div>

          <div className="">
              <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">
                Role
              </label>
              <select
                id="role"
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              >
                <option value="Admin">Admin</option>
                <option value="Sales User">Sales User</option>
              </select>
            </div>
          <div className="flex gap-4">
            {/* Target */}
            <div className="flex-1">

              <label
                htmlFor="target"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Yearly Target
              </label>

              <input
                type="number"
                id="yearlyTarget"
                name="yearlyTarget"
                value={formData.salesTarget?.yearlyTarget ?? ''}
                onChange={(e) => {
                  const value = e.target.value;

                  setFormData((prev) => ({
                    ...prev,
                    salesTarget: {
                      ...prev.salesTarget,
                      yearlyTarget: value === '' ? undefined : Number(value),
                    },
                  }));

                  if (errors.monthlyTarget) {
                    setErrors((prev) => ({ ...prev, monthlyTarget: undefined }));
                  }
                }}
                className={`w-full px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 ${errors.monthlyTarget ? 'border-red-300 bg-red-50' : 'border-gray-300'
                  }`}
                placeholder="Enter yearly target"
                min={0}
              />



              {errors.monthlyTarget && (
                <p className="mt-1 text-sm text-red-600">{errors.monthlyTarget}</p>
              )}
            </div>
            <div className="flex-1">

              <label
                htmlFor="target"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Monthly Target
              </label>

              <input
                type="number"
                id="monthlyTarget"
                name="monthlyTarget"
                value={formData.salesTarget?.monthlyTarget ?? ''}
                onChange={(e) => {
                  const value = e.target.value;

                  setFormData((prev) => ({
                    ...prev,
                    salesTarget: {
                      ...prev.salesTarget,
                      monthlyTarget: value === '' ? undefined : Number(value),
                    },
                  }));

                  if (errors.monthlyTarget) {
                    setErrors((prev) => ({ ...prev, monthlyTarget: undefined }));
                  }
                }}
                className={`w-full px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 ${errors.monthlyTarget ? 'border-red-300 bg-red-50' : 'border-gray-300'
                  }`}
                placeholder="Enter monthly target"
                min={0}
              />



              {errors.monthlyTarget && (
                <p className="mt-1 text-sm text-red-600">{errors.monthlyTarget}</p>
              )}
            </div>

            
            
          </div>
          {/* Status Toggle */}
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="text-sm font-medium text-gray-900">Active Status</p>
              <p className="text-xs text-gray-600">
                {formData.isActive ? 'User can access the system' : 'User access is disabled'}
              </p>
            </div>
            <button
              type="button"
              onClick={handleStatusToggle}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${formData.isActive ? 'bg-green-600' : 'bg-gray-300'
                }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${formData.isActive ? 'translate-x-6' : 'translate-x-1'
                  }`}
              />
            </button>
          </div>

          {/* Footer */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <Save size={16} />
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};