import React from 'react';
import { Card } from '../../../components/common/Card';
import { Input } from '../../../components/common/Input';
import { Button } from '../../../components/common/Button';
import type { AdminProfile } from '../../../types/profile';

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';


interface PersonalInfoProps {
  profile: AdminProfile;
  onUpdate: (data: Partial<AdminProfile>) => void;
}

type FormErrors = {
  firstName?: string;
  lastName?: string;
  email?: string;
  countryCode?: string;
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
    countryCode: profile.countryCode || 'IN',
    phone: profile.phone || '',
    dob: profile.dateOfBirth || '',
    role: normalizeRole(profile.role),
  });


  const [errors, setErrors] = React.useState<FormErrors>({});
  const [isLoading, setIsLoading] = React.useState(false);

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
      newErrors.phone = 'Mobile number is required';
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = 'Mobile number must be exactly 10 digits';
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
      await onUpdate({
        ...formData,
        countryCode: formData.countryCode,
        phone: formData.phone,
      });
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
      countryCode: profile.countryCode || 'IN',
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
            <label className="block text-sm font-medium text-gray-700 m-1">
              Phone
            </label>

            <div className={`flex gap-2  ${isEditing ? '' : ' cursor-not-allowed'}`}>
              {/* Country Code */}
              <div className={`${isEditing ? 'bg-white rounded-r-lg' : 'bg-gray-300 '} mr-12`}  >
                <PhoneInput
                  country={formData.countryCode.toLowerCase() || 'in'}
                  disabled={!isEditing}
                  enableSearch
                  countryCodeEditable={false}
                  onChange={(_, country: any) => {
                    setFormData((prev) => ({
                      ...prev,
                      countryCode: country.countryCode.toUpperCase(), // IN, US
                    }));
                  }}
                  inputStyle={{
                    display: 'none',
                  }}
                  buttonStyle={{
                    height: '42px',
                    borderRadius: '8px',
                    borderColor: '#d1d5db',
                    padding: '3px',
                    backgroundColor: `${isEditing ? 'white' : ' '}`,
                  }}
                  containerStyle={{
                    width: 'fit-content',
                    borderRadius: '8px',
                  }}
                />

              </div>

              {/* Mobile Number */}
              <Input
                placeholder="Mobile number"
                value={formData.phone}
                disabled={!isEditing}
                onChange={(e) => {
                  const digitsOnly = e.target.value.replace(/\D/g, '');

                  if (digitsOnly.length <= 10) {
                    setFormData((prev) => ({
                      ...prev,
                      phone: digitsOnly,
                    }));
                  }

                  if (errors.phone) {
                    setErrors((prev) => ({ ...prev, phone: undefined }));
                  }
                }}
              />


            </div>

            {errors.phone && (
              <p className="text-sm text-red-500 mt-1">{errors.phone}</p>
            )}
          </div>


          <div className="space-y-1">
            <label
              htmlFor="role"
              className="block text-sm font-medium text-gray-700"
            >
              Role
            </label>

            <Select
              value={formData.role}
              onValueChange={(value) =>
                setFormData({ ...formData, role: value })
              }
              disabled={!isEditing || formData.role === 'SALES_USER'}
            >
              <SelectTrigger
                id="role"
                className={`
        h-[42px] w-full rounded-lg border border-gray-300 px-3 text-base
        bg-white
        focus:ring-2 focus:ring-indigo-500 focus:ring-offset-0
        disabled:bg-gray-100 disabled:cursor-not-allowed
      `}
              >
                <SelectValue placeholder="Select role" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="ADMIN">Admin</SelectItem>
                <SelectItem value="SALES_USER">Sales User</SelectItem>
              </SelectContent>
            </Select>

            {errors.role && (
              <p className="text-sm text-red-500 mt-1">{errors.role}</p>
            )}
          </div>



          <div>
            <Input
              className="mt-[-4px]"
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