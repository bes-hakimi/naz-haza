
export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  address: string;
  postalCode: string;
  role: 'admin' | 'user' | 'manager';
  status: 'active' | 'inactive';
  avatar?: string;
  lastLogin: string;
  registeredAt: string;
  ordersCount: number;
  totalSpent: number;
  ipAddress?: string;
  device?: string;
}

export interface CountryOption {
  code: string;
  name: string;
  flag: string;
}