import type { LucideIcon } from 'lucide-react';
import { Home as HomeIcon, HandCoins, Landmark, Files, LifeBuoy, Car, User, Briefcase, HelpCircle } from 'lucide-react';

export type NavLink = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export const navLinks: NavLink[] = [
  {
    href: '/home',
    label: 'Home',
    icon: HomeIcon,
  },
  {
    href: '/home/loans',
    label: 'Apply for Loans',
    icon: HandCoins,
  },
  {
    href: '/home/payments',
    label: 'Digital Payments',
    icon: Landmark,
  },
  {
    href: '/home/schemes',
    label: 'Government Schemes',
    icon: Files,
  },
  {
    href: '/home/profile/service-request',
    label: 'Help & Support',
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
  isSenior: boolean;
  service: string;
  date: string;
  status: 'Pending' | 'Approved' | 'Rejected';
};

export const adminRequests: ServiceRequest[] = [
  { id: 'REQ001', citizenName: 'Aarav Sharma', isSenior: true, service: 'Home Loan', date: '2024-07-20', status: 'Pending' },
  { id: 'REQ002', citizenName: 'Priya Patel', isSenior: false, service: 'Personal Loan', date: '2024-07-19', status: 'Approved' },
  { id: 'REQ003', citizenName: 'Suresh Kumar', isSenior: true, service: 'Pension Scheme Application', date: '2024-07-21', status: 'Pending' },
  { id: 'REQ004', citizenName: 'Anika Singh', isSenior: false, service: 'Vehicle Loan', date: '2024-07-18', status: 'Rejected' },
  { id: 'REQ005', citizenName: 'Ramesh Gupta', isSenior: true, service: 'Health Insurance Claim', date: '2024-07-22', status: 'Pending' },
  { id: 'REQ006', citizenName: 'Meera Desai', isSenior: false, service: 'Personal Loan', date: '2024-07-20', status: 'Approved' },
  { id: 'REQ007', citizenName: 'Lakshmi Rao', isSenior: true, service: 'Home Loan', date: '2024-07-22', status: 'Pending' },
  { id: 'REQ008', citizenName: 'Citizen', isSenior: true, service: 'General Inquiry', date: '2024-07-23', status: 'Pending' },
];
