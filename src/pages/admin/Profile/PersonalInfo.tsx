import React from 'react';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import { Card } from '../../../components/common/Card';
import { Input } from '../../../components/common/Input';
import { Button } from '../../../components/common/Button';
import type { AdminProfile } from '../../../types/profile';
import type { E164Number } from 'libphonenumber-js';

interface PersonalInfoProps {
  profile: AdminProfile;
  onUpdate: (data: Partial<AdminProfile>) => void;
}

type FormErrors = {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  bio?: string;
  dateOfBirth?: string;
  role?: string;
};

export const PersonalInfo: React.FC<PersonalInfoProps> = ({ profile, onUpdate }) => {
  const [isEditing, setIsEditing] = React.useState(false);

  const normalizeRole = (role?: string) => {
    if (role === 'Sales User') return 'SALES_USER';
    if (role === 'Admin') return 'ADMIN';
    return role || '';
  };

  const [formData, setFormData] = React.useState<{
    firstName: string;
    lastName: string;
    email: string;
    phone: E164Number | string;
    dob: string;
    role: string;
  }>({
    firstName: profile.firstName || '',
    lastName: profile.lastName || '',
    email: profile.email || '',
    phone: profile.phone || '',
    dob: profile.dateOfBirth || '',
    role: normalizeRole(profile.role),
  });

  const [errors, setErrors] = React.useState<FormErrors>({});
  const [isLoading, setIsLoading] = React.useState(false);

  // VALIDATION
  const validate = () => {
    const newErrors: FormErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Enter a valid email address';
    }

    if (!formData.phone) {
      newErrors.phone = 'Phone number is required';
    } else if (formData.phone.length < 10) {
      newErrors.phone = 'Mobile number must be at least 10 digits';
    }

    if (!formData.role) {
      newErrors.role = 'Role is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      setIsLoading(true);
      await onUpdate(formData);
      setIsEditing(false);
      setErrors({});
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      firstName: profile.firstName || '',
      lastName: profile.lastName || '',
      email: profile.email || '',
      phone: profile.phone || '',
      dob: profile.dateOfBirth || '',
      role: normalizeRole(profile.role),
    });
    setErrors({});
    setIsEditing(false);
  };

  return (
    <Card title="Personal Information" description="Update your personal details">
      <div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Input
              label="First Name"
              value={formData.firstName}
              disabled={!isEditing}
              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
            />
            {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>}
          </div>

          <div>
            <Input
              label="Last Name"
              value={formData.lastName}
              disabled={!isEditing}
              onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
            />
            {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>}
          </div>

          <div>
            <Input
              label="Email"
              type="email"
              value={formData.email}
              disabled={!isEditing}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>

          <div className='mt-1 '>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone
            </label>
            <PhoneInput
              placeholder="Enter phone number"
              value={formData.phone as E164Number}
              defaultCountry="IN"
              disabled={!isEditing}
              onChange={(value) => {
                if (!value) {
                  setFormData({ ...formData, phone: '' });
                  setErrors((prev) => ({ ...prev, phone: 'Phone number is required' }));
                  return;
                }
                const digits = value.replace(/\D/g, '');
                if (digits.length > 12) {
                  setErrors((prev) => ({
                    ...prev,
                    phone: 'Do not enter more than 10 digits',
                  }));
                  return;
                }

                setErrors((prev) => ({ ...prev, phone: undefined }));
                setFormData({ ...formData, phone: value });
              }}
              className={`phone-input-custom    ${!isEditing ? 'phone-input-disabled' : ''}`}
              numberInputProps={{
                inputMode: 'numeric',
                pattern: '[0-9]*',
                className: 'w-full h-[30px] px-3 py-2 border-0 focus:outline-none text-base'
              }}
            />
            {errors.phone && (
              <p className="text-sm text-red-500 mt-1">{errors.phone}</p>
            )}
          </div>

          <div>
            <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">
              Role
            </label>
            <select
              id="role"
              name="role"
              disabled={!isEditing}
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              className="w-full h-[42px] px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none bg-white disabled:bg-gray-100 disabled:cursor-not-allowed text-base"
            >
              <option value="ADMIN">Admin</option>
              <option value="SALES_USER">Sales User</option>
            </select>
          </div>

          <div className='mt-[-5px]'>
            <Input
              className="mb-2 mt-0"
              label="Date of Birth"
              type="date"
              value={formData.dob}
              disabled={!isEditing}
              onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
            />
            {errors.dateOfBirth && <p className="text-red-500 text-sm mt-1">{errors.dateOfBirth}</p>}
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          {isEditing ? (
            <>
              <Button type="submit" variant="primary" disabled={isLoading} onClick={handleSubmit}>
                {isLoading ? 'Saving...' : 'Save Changes'}
              </Button>
              <Button
                type="button"
                variant="secondary"
                disabled={isLoading}
                onClick={handleCancel}
              >
                Cancel
              </Button>
            </>
          ) : (
            <Button
              type="button"
              variant="primary"
              onClick={() => setIsEditing(true)}
              >
              Edit Profile
            </Button>
          )}
        </div>
      </div>

      <style >{`
        .phone-input-custom :global(.PhoneInputInput) {
          width: 100%;
          height: 40px;
          padding: 0.5rem 0.75rem;
          border: 0;
          outline: none;
          font-size: 1rem;
          border-radius: 0.5rem;
           padding-left: 0.5rem;
        }

        .phone-input-custom :global(.PhoneInputCountry) {
          margin-right: 0.5rem;
          padding: 0 0.5rem;
           padding-left: 0.5rem;
        }

        .phone-input-custom {
          display: flex;
          align-items: center;
          width: 100%;
          height: 40px;
          border: 1px solid #d1d5db;
          border-radius: 0.5rem;
          background: white;
          transition: all 0.2s;
          box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
          border-radius: 0.5rem;
           padding-left: 0.5rem;
        }

        .phone-input-custom:focus-within {
          outline: none;
          border-color: #6366f1;
          border-width: 2px;
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
          height: 40px;
          border-radius: 0.5rem;
          padding-left: 0.5rem;
        }

        .phone-input-disabled {
          background-color: #f3f4f6;
          cursor: not-allowed;
          padding-left: 0.5rem;
        }

        .phone-input-disabled :global(.PhoneInputInput) {
          background-color: transparent;
          cursor: not-allowed;
          padding-left: 0.5rem;
        }

        .phone-input-disabled :global(.PhoneInputCountrySelect) {
          cursor: not-allowed;
          padding-left: 0.5rem;
        }
      `}</style>
    </Card>
  );
};