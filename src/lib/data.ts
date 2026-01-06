import type { LucideIcon } from 'lucide-react';
import { Home as HomeIcon, HandCoins, Landmark, Files, LifeBuoy, Car, User, Briefcase, HelpCircle } from 'lucide-react';

export type NavLink = {
  href: string;
  labelKey: keyof import('./locales/en.json').default;
  icon: LucideIcon;
};

export const navLinks: NavLink[] = [
  {
    href: '/home',
    labelKey: 'home',
    icon: HomeIcon,
  },
  {
    href: '/home/loans',
    labelKey: 'applyforloans',
    icon: HandCoins,
  },
  {
    href: '/home/payments',
    labelKey: 'digitalpayments',
    icon: Landmark,
  },
  {
    href: '/home/schemes',
    labelKey: 'governmentschemes',
    icon: Files,
  },
  {
    href: '/home/profile/service-request',
    labelKey: 'servicerequest',
    icon: HelpCircle,
  },
];

export type Scheme = {
  id: string;
  title: string;
  description: string;
  imageId: string;
  eligibility: string;
  benefits: string;
  applicationProcess: string;
};

export const schemes: Scheme[] = [
  {
    id: 'pradhan-mantri-vaya-vandana-yojana',
    title: 'Pradhan Mantri Vaya Vandana Yojana',
    description: 'A pension scheme for senior citizens offering a guaranteed payout.',
    imageId: 'scheme-pension',
    eligibility: 'Must be an Indian citizen aged 60 years or above.',
    benefits: 'Guaranteed pension of 8% p.a. for 10 years. Pension is payable monthly, quarterly, half-yearly or yearly.',
    applicationProcess: 'Can be purchased offline as well as online from LIC India website.'
  },
  {
    id: 'senior-citizen-health-insurance-scheme',
    title: 'Senior Citizen Health Insurance Scheme',
    description: 'Provides health insurance coverage to senior citizens.',
    imageId: 'scheme-health',
    eligibility: 'Individuals aged 60 and above.',
    benefits: 'Covers medical expenses, hospitalization costs, and pre-existing conditions as per policy terms.',
    applicationProcess: 'Apply through various public and private sector insurance companies.'
  },
  {
    id: 'national-legal-services-authority',
    title: 'NALSA (Legal Services to Senior Citizens)',
    description: 'Free legal services for senior citizens.',
    imageId: 'scheme-legal',
    eligibility: 'Senior citizens with limited income as per NALSA guidelines.',
    benefits: 'Provides free legal aid, advice, and representation in courts and tribunals.',
    applicationProcess: 'Contact the District Legal Services Authority (DLSA) in your respective district.'
  },
];

export type LoanType = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  imageId: string;
}

export const loanTypes: LoanType[] = [
  {
    id: 'personal',
    title: 'Personal Loan',
    description: 'For your personal needs, from medical emergencies to travel.',
    icon: User,
    imageId: 'personal-loan',
  },
  {
    id: 'home',
    title: 'Home Loan',
    description: 'Get the keys to your dream home with our competitive rates.',
    icon: HomeIcon,
    imageId: 'home-loan',
  },
  {
    id: 'vehicle',
    title: 'Vehicle Loan',
    description: 'Drive your new car sooner with our simple financing options.',
    icon: Car,
    imageId: 'vehicle-loan',
  },
]

export type ServiceRequest = {
  id: string;
  citizenName: string;
  age: number;
  service: string;
  date: string;
  status: 'Pending' | 'Approved' | 'Rejected';
};

export const adminRequests: ServiceRequest[] = [
  { id: 'REQ001', citizenName: 'Aarav Sharma', age: 72, service: 'Home Loan', date: '2024-07-20', status: 'Pending' },
  { id: 'REQ002', citizenName: 'Priya Patel', age: 34, service: 'Personal Loan', date: '2024-07-19', status: 'Approved' },
  { id: 'REQ003', citizenName: 'Suresh Kumar', age: 81, service: 'Pension Scheme Application', date: '2024-07-21', status: 'Pending' },
  { id: 'REQ004', citizenName: 'Anika Singh', age: 28, service: 'Vehicle Loan', date: '2024-07-18', status: 'Rejected' },
  { id: 'REQ005', citizenName: 'Ramesh Gupta', age: 68, service: 'Health Insurance Claim', date: '2024-07-22', status: 'Pending' },
  { id: 'REQ006', citizenName: 'Meera Desai', age: 45, service: 'Personal Loan', date: '2024-07-20', status: 'Approved' },
  { id: 'REQ007', citizenName: 'Lakshmi Rao', age: 75, service: 'Home Loan', date: '2024-07-22', status: 'Pending' },
  { id: 'REQ008', citizenName: 'Citizen', age: 65, service: 'General Inquiry', date: '2024-07-23', status: 'Pending' },
];
