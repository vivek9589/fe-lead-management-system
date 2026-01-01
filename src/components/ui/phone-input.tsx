import { useState } from 'react';
import { cn } from '../../utils/utils';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select';
import { Input } from './input';



const countryCodes = [
    { code: '+1', country: 'US', flag: '🇺🇸' },
    { code: '+44', country: 'UK', flag: '🇬🇧' },
    { code: '+91', country: 'IN', flag: '🇮🇳' },
    { code: '+86', country: 'CN', flag: '🇨🇳' },
    { code: '+81', country: 'JP', flag: '🇯🇵' },
    { code: '+49', country: 'DE', flag: '🇩🇪' },
    { code: '+33', country: 'FR', flag: '🇫🇷' },
    { code: '+61', country: 'AU', flag: '🇦🇺' },
    { code: '+55', country: 'BR', flag: '🇧🇷' },
    { code: '+7', country: 'RU', flag: '🇷🇺' },
    { code: '+82', country: 'KR', flag: '🇰🇷' },
    { code: '+39', country: 'IT', flag: '🇮🇹' },
    { code: '+34', country: 'ES', flag: '🇪🇸' },
    { code: '+52', country: 'MX', flag: '🇲🇽' },
    { code: '+31', country: 'NL', flag: '🇳🇱' },
    { code: '+46', country: 'SE', flag: '🇸🇪' },
    { code: '+41', country: 'CH', flag: '🇨🇭' },
    { code: '+65', country: 'SG', flag: '🇸🇬' },
    { code: '+971', country: 'AE', flag: '🇦🇪' },
    { code: '+966', country: 'SA', flag: '🇸🇦' },
];

interface PhoneInputProps {
    value: string;
    onChange: (value: string) => void;
    disabled?: boolean;
    error?: boolean;
    placeholder?: string;
    className?: string;
}

export const PhoneInput = ({
    value,
    onChange,
    disabled = false,
    error = false,
    placeholder = "Phone number",
    className
}: PhoneInputProps) => {
    // Parse the value to extract country code and phone number
    const parseValue = (val: string) => {
        for (const { code } of countryCodes) {
            if (val.startsWith(code)) {
                return { countryCode: code, phoneNumber: val.slice(code.length).trim() };
            }
        }
        return { countryCode: '+1', phoneNumber: val };
    };

    const { countryCode: initialCode, phoneNumber: initialNumber } = parseValue(value);
    const [countryCode, setCountryCode] = useState(initialCode);

    const handleCountryCodeChange = (newCode: string) => {
        setCountryCode(newCode);
        const { phoneNumber } = parseValue(value);
        onChange(`${newCode} ${phoneNumber}`.trim());
    };

const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  let phone = e.target.value.replace(/\D/g, ''); // allow digits only

  // limit to 10 digits
  if (phone.length > 10) {
    phone = phone.slice(0, 10);
  }

  onChange(phone ? `${countryCode} ${phone}` : '');
};

    const currentPhone = parseValue(value).phoneNumber;

    return (
        <div className={cn("flex gap-2", className)}>
            <Select
                value={countryCode}
                onValueChange={handleCountryCodeChange}
                disabled={disabled}
            >
                <SelectTrigger className="w-[100px]  shrink-0" aria-label="Select country code">
                    <SelectValue>
                        <div className="flex items-center gap-2">
                            <span> {countryCodes.find(c => c.code === countryCode)?.country} </span>   <span className="text-black">{countryCode}</span>
                        </div>
                    </SelectValue>
                </SelectTrigger>
                <SelectContent className="max-h-[200px]">
                    {countryCodes.map((country) => (
                        <SelectItem key={country.code} value={country.code}>
                            <div className="flex items-center gap-2">
                                <span>{country.country}</span>
                                <span className="text-black">
                                    ({country.code})
                                </span>
                            </div>
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
            <Input
                type="number"
                value={currentPhone}
                onChange={handlePhoneChange}
                disabled={disabled}
                placeholder={placeholder}
                maxLength={10}
                className={cn("flex-1", error && "border-destructive")}
            />
        </div>
    );
};