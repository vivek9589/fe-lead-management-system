import React from 'react';
import { Card } from '../../../components/common/Card';
import { Input } from '../../../components/common/Input';
import { Button } from '../../../components/common/Button';
import type { AdminProfile } from '../../../types/profile';
import { PhoneInput } from '../../../components/ui/phone-input';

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
    role: normalizeRole(profile.role),
  });

  const [errors, setErrors] = React.useState<FormErrors>({});
  const [isLoading, setIsLoading] = React.useState(false);

  // Extract only digits from phone number
  const extractDigits = (value: string): string => {
    return value.replace(/\D/g, '');
  };

  // Get display phone number (with country code)
  const getDisplayPhone = (): string => {
    const digits = extractDigits(formData.phone);
    if (!digits) return '';
    return `${digits}`;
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


    if (!formData.phone) {
      const phoneRegex = /^[0-9]{10,}$/;
      if (!phoneRegex.test(formData.phone)) {
        newErrors.phone = 'Mobile number must be at least 10 digits';
      }
    }

    if (!formData.role) {
      newErrors.role = 'Role is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePhoneChange = (value: string) => {
    if (!value) {
      setFormData({ ...formData, phone: '' });
      return;
    }

    // Extract only digits
    const digits = extractDigits(value);

    // Limit to 10 digits only
    const limited = digits.slice(0, 10);

    // Store only digits
    setFormData({ ...formData, phone: limited });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      setIsLoading(true);
      // Send phone with country code (+91XXXXXXXXXX)
      const dataToSubmit = {
        ...formData,
        phone: getDisplayPhone()
      };
      console.log('Calling API with data:', dataToSubmit);
      await onUpdate(dataToSubmit);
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
            <PhoneInput
              disabled={!isEditing}
              value={formData.phone}
              onChange={(value) => setFormData({ ...formData, phone: value })}
              placeholder="Phone number"
              className="flex-1 text-black"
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