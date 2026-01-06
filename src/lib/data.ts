
import type { LucideIcon } from 'lucide-react';
import { Home as HomeIcon, HandCoins, Landmark, Files, LifeBuoy, Car, User, Briefcase, HelpCircle, Building, Calendar, Bot, MessageSquarePlus, Leaf, GraduationCap } from 'lucide-react';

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
    href: '/home/branches',
    labelKey: 'branches',
    icon: Building,
  },
  {
    href: '/home/profile',
    labelKey: 'profile',
    icon: User,
  },
  {
    href: '/home/appointment-booking',
    labelKey: 'appointmentbooking',
    icon: Calendar,
  },
  {
    href: '/home/ai-assistance',
    labelKey: 'aiassistance',
    icon: Bot,
  },
    {
    href: '/feedback',
    labelKey: 'feedback',
    icon: MessageSquarePlus,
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
  {
    id: 'indira-gandhi-national-old-age-pension-scheme',
    title: 'Indira Gandhi National Old Age Pension Scheme (IGNOAPS)',
    description: 'Provides financial assistance to senior citizens living below the poverty line.',
    imageId: 'scheme-ignouaps',
    eligibility: 'Indian citizens aged 60 or above and living below the poverty line, as per the criteria prescribed by the Government of India.',
    benefits: 'Pension amount varies. For beneficiaries aged 60-79 years, the pension is ₹200 per month (central contribution) and for beneficiaries aged 80 years and above, it is ₹500 per month. State governments may add to this amount.',
    applicationProcess: 'Application forms are available at the Social Welfare Department in their respective state. The form needs to be filled and submitted with required documents like proof of age, BPL card, etc.'
  },
  {
    id: 'rashtriya-vayoshri-yojana',
    title: 'Rashtriya Vayoshri Yojana (RVY)',
    description: 'Provides physical aids and assisted-living devices to eligible senior citizens.',
    imageId: 'scheme-rvy',
    eligibility: 'Senior citizens, belonging to BPL category and suffering from any of the age-related disability/infirmity.',
    benefits: 'Beneficiaries receive free-of-cost assisted living devices such as walking sticks, elbow crutches, walkers, hearing aids, wheelchairs, and artificial dentures.',
    applicationProcess: 'The devices are distributed in camps organized in selected districts. Identification of beneficiaries is done by the State Governments/UT Administrations.'
  }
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
  {
    id: 'agriculture',
    title: 'Agriculture Loan',
    description: 'Support your farming needs, from equipment to crop financing.',
    icon: Leaf,
    imageId: 'agriculture-loan',
  },
  {
    id: 'education',
    title: 'Education Loan',
    description: 'Invest in your future with our flexible education loan options.',
    icon: GraduationCap,
    imageId: 'education-loan',
  },
  {
    id: 'business',
    title: 'Business Loan',
    description: 'Expand your business with our customized financing solutions.',
    icon: Briefcase,
    imageId: 'business-loan',
  }
]

export type ServiceRequest = {
  id: string;
  citizenName: string;
  age: number;
  service: string;
  date: string;
  status: 'Pending' | 'Approved' | 'Rejected';
};

export let adminRequests: ServiceRequest[] = [
  { id: 'REQ001', citizenName: 'Aarav Sharma', age: 72, service: 'Home Loan', date: '2024-07-20', status: 'Pending' },
  { id: 'REQ002', citizenName: 'Priya Patel', age: 34, service: 'Personal Loan', date: '2024-07-19', status: 'Approved' },
  { id: 'REQ003', citizenName: 'Suresh Kumar', age: 81, service: 'Pension Scheme Application', date: '2024-07-21', status: 'Pending' },
  { id: 'REQ004', citizenName: 'Anika Singh', age: 28, service: 'Vehicle Loan', date: '2024-07-18', status: 'Rejected' },
  { id: 'REQ005', citizenName: 'Ramesh Gupta', age: 68, service: 'Health Insurance Claim', date: '2024-07-22', status: 'Pending' },
  { id: 'REQ006', citizenName: 'Meera Desai', age: 45, service: 'Personal Loan', date: '2024-07-20', status: 'Approved' },
  { id: 'REQ007', citizenName: 'Lakshmi Rao', age: 75, service: 'Home Loan', date: '2024-07-22', status: 'Pending' },
  { id: 'REQ008', citizenName: 'Citizen', age: 65, service: 'General Inquiry', date: '2024-07-23', status: 'Pending' },
];

export type AddServiceRequest = {
    citizenName: string;
    age: number;
    service: string;
};

export function addServiceRequest(request: AddServiceRequest) {
    const newRequest: ServiceRequest = {
        id: `REQ${(adminRequests.length + 1).toString().padStart(3, '0')}`,
        citizenName: request.citizenName,
        age: request.age,
        service: request.service,
        date: new Date().toLocaleDateString('en-CA'), // YYYY-MM-DD for sorting
        status: 'Pending',
    };
    adminRequests.push(newRequest);
}


export type Feedback = {
  id: string;
  citizenName: string;
  email: string;
  feedback: string;
  date: string;
};

// In a real app, this would be a database table.
export const feedbackSubmissions: Feedback[] = [
    { id: 'FDBK001', citizenName: 'Citizen', email: 'citizen@seva.gov', feedback: 'The app is very user-friendly! I especially like the simple navigation and large fonts.', date: new Date().toLocaleDateString() },
    { id: 'FDBK002', citizenName: 'Another User', email: 'user@example.com', feedback: 'It would be great if there was a way to track the status of my loan application directly in the app.', date: new Date().toLocaleDateString() },
];

export function addFeedback(feedback: { feedback: string, citizenName: string, email: string }) {
    const newFeedback: Feedback = {
        id: `FDBK${(feedbackSubmissions.length + 1).toString().padStart(3, '0')}`,
        citizenName: feedback.citizenName,
        email: feedback.email,
        feedback: feedback.feedback,
        date: new Date().toLocaleDateString(),
    };
    feedbackSubmissions.push(newFeedback);
}

export type Branch = {
  id: string;
  name: string;
  address: string;
  ifsc: string;
  phone: string;
  busyHours: { hour: string; level: number }[];
};

export let branches: Branch[] = [
  {
    id: 'branch-1',
    name: 'Namma Seva - Koramangala',
    address: '123, 1st Main, 5th Block, Koramangala, Bengaluru, Karnataka 560095',
    ifsc: 'NAMM0000001',
    phone: '080-12345678',
    busyHours: [
        { hour: '9 AM', level: 20 },
        { hour: '10 AM', level: 40 },
        { hour: '11 AM', level: 70 },
        { hour: '12 PM', level: 90 },
        { hour: '1PM', level: 60 },
        { hour: '2 PM', level: 50 },
        { hour: '3 PM', level: 40 },
        { hour: '4 PM', level: 30 },
    ],
  },
  {
    id: 'branch-2',
    name: 'Namma Seva - Indiranagar',
    address: '456, 12th Main, HAL 2nd Stage, Indiranagar, Bengaluru, Karnataka 560038',
    ifsc: 'NAMM0000002',
    phone: '080-87654321',
    busyHours: [
        { hour: '9 AM', level: 25 },
        { hour: '10 AM', level: 35 },
        { hour: '11 AM', level: 60 },
        { hour: '12 PM', level: 80 },
        { hour: '1 PM', level: 75 },
        { hour: '2 PM', level: 65 },
        { hour: '3 PM', level: 50 },
        { hour: '4 PM', level: 40 },
    ],
  },
  {
    id: 'branch-3',
    name: 'Namma Seva - Jayanagar',
    address: '789, 11th Main, 4th Block, Jayanagar, Bengaluru, Karnataka 560011',
    ifsc: 'NAMM0000003',
    phone: '080-11223344',
    busyHours: [
        { hour: '9 AM', level: 30 },
        { hour: '10 AM', level: 50 },
        { hour: '11 AM', level: 85 },
        { hour: '12 PM', level: 95 },
        { hour: '1 PM', level: 70 },
        { hour: '2 PM', level: 60 },
        { hour: '3 PM', level: 55 },
        { hour: '4 PM', level: 45 },
    ],
  },
    {
    id: 'branch-4',
    name: 'Namma Seva - Malleshwaram',
    address: '101, Sampige Road, Malleshwaram, Bengaluru, Karnataka 560003',
    ifsc: 'NAMM0000004',
    phone: '080-55667788',
    busyHours: [
        { hour: '9 AM', level: 15 },
        { hour: '10 AM', level: 30 },
        { hour: '11 AM', level: 65 },
        { hour: '12 PM', level: 75 },
        { hour: '1 PM', level: 55 },
        { hour: '2 PM', level: 45 },
        { hour: '3 PM', level: 35 },
        { hour: '4 PM', level: 25 },
    ],
  },
];

    
    
