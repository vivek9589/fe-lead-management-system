import React from 'react';
import { Card } from '../../../components/common/Card';
import { Input } from '../../../components/common/Input';
import { Button } from '../../../components/common/Button';
import type { AdminProfile } from '../../../types/profile';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';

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
  
  const [formData, setFormData] = React.useState({
    firstName: profile.firstName || '',
    lastName: profile.lastName || '',
    email: profile.email || '',
    phone: profile.phone || '',
    dob: profile.dateOfBirth || '',
    role: normalizeRole(profile.role) ,
  });

  const [errors, setErrors] = React.useState<FormErrors>({});
  const [isLoading, setIsLoading] = React.useState(false);

  // Extract only digits from phone number
  const extractDigits = (value: string): string => {
    return value.replace(/\D/g, '');
  };

  // Get only digits for validation
  const getPhoneDigitsOnly = (): string => {
    return extractDigits(formData.phone);
  };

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

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else {
      const digitsOnly = getPhoneDigitsOnly();
      if (digitsOnly.length !== 10) {
        newErrors.phone = 'Phone number must be exactly 10 digits';
      }
    }

    if (!formData.role) {
      newErrors.role = 'Role is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePhoneChange = (value: string | undefined) => {
    if (!value) {
      setFormData({ ...formData, phone: '' });
      return;
    }

    // Extract only digits
    const digits = extractDigits(value);

    // Limit to 10 digits only
    const limited = digits.slice(0, 10);

    // Store with country code +91
    if (limited.length > 0) {
      setFormData({ ...formData, phone: `+91${limited}` });
    } else {
      setFormData({ ...formData, phone: '' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      setIsLoading(true);
      console.log('Calling API with data:', formData);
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

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone
            </label>
            <div className="phone-input-wrapper">
              <PhoneInput
                international
                countryCallingCodeEditable={false}
                defaultCountry="IN"
                value={formData.phone}
                onChange={handlePhoneChange}
                disabled={!isEditing}
                placeholder="Enter phone number"
                maxLength={15}
                inputComponent={(props) => (
                  <input
                    {...props}
                    maxLength={15}
                    className={`w-full px-4 py-2 border rounded-lg outline-none transition-all
                      ${!isEditing
                        ? 'bg-gray-100 text-gray-600 cursor-not-allowed border-gray-300'
                        : 'border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent'
                      }`}
                  />
                )}
              />
            </div>
            <style>{`
              .phone-input-wrapper .PhoneInput {
                display: flex;
                align-items: center;
              }

              .phone-input-wrapper .PhoneInputCountry {
                margin-right: 8px;
              }

              .phone-input-wrapper .PhoneInputCountryIcon {
                width: 32px;
                height: 24px;
              }

              .phone-input-wrapper input[type="tel"] {
                flex: 1;
                padding: 8px 16px !important;
                border: 1px solid #d1d5db !important;
                border-radius: 8px !important;
                outline: none !important;
                transition: all 0.2s !important;
                font-size: 14px !important;
              }

              .phone-input-wrapper input[type="tel"]:focus {
                ring: 2px;
                ring-color: #4f46e5;
                border-color: transparent !important;
              }

              .phone-input-wrapper input[type="tel"]:disabled {
                background-color: #f3f4f6 !important;
                color: #4b5563 !important;
                cursor: not-allowed !important;
              }
            `}</style>
            {errors.phone && (
              <p className="text-sm text-red-500 mt-1">{errors.phone}</p>
            )}
          </div>

          <div>
            <Input
              label="Role" 
              value={formData.role}
              disabled={!isEditing}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            />
            {errors.role && <p className="text-red-500 text-sm mt-1">{errors.role}</p>}
          
          </div>

          <div>
            <Input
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
    </Card>
  );
};