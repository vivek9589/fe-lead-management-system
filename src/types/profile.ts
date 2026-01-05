export interface AdminProfile {
  dateOfBirth: string;
  id?: string;
  firstName: string;
  lastName: string;
  email: string;
  countryCode: string;
  phone: string;
  role: string;
  avatar?: string;
  bio?: string;
  isActive?: boolean | null;
  createdAt?:string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  company: {
    name: string;
    position: string;
    joinedDate: string;
    department:string;
  };
  social: {
    linkedin?: string;
    twitter?: string;
    website?: string;
  };
  
  
}
