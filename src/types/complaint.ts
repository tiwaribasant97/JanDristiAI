export type ViewMode = 'overview' | 'complaints' | 'departments' | 'analytics';

export type ComplaintStatus = 'Pending' | 'Assigned' | 'Resolved' | 'Escalated';

export type ComplaintPriority = 'High' | 'Medium' | 'Low';

export const DEPARTMENTS = [
  'Public Works',
  'Water Supply',
  'Electricity',
  'Sanitation',
  'Health',
  'Revenue',
  'Other',
] as const;

export type Department = (typeof DEPARTMENTS)[number];

export const DISTRICTS = [
  'Agar Malwa',
  'Alirajpur',
  'Anuppur',
  'Ashoknagar',
  'Balaghat',
  'Barwani',
  'Betul',
  'Bhind',
  'Bhopal',
  'Burhanpur',
  'Chhatarpur',
  'Chhindwara',
  'Damoh',
  'Datia',
  'Dewas',
  'Dhar',
  'Dindori',
  'Guna',
  'Gwalior',
  'Harda',
  'Indore',
  'Jabalpur',
  'Jhabua',
  'Katni',
  'Khandwa',
  'Khargone',
  'Maihar',
  'Mandla',
  'Mandsaur',
  'Mauganj',
  'Morena',
  'Narmadapuram',
  'Narsinghpur',
  'Neemuch',
  'Niwari',
  'Pandhurna',
  'Panna',
  'Raisen',
  'Rajgarh',
  'Ratlam',
  'Rewa',
  'Sagar',
  'Satna',
  'Sehore',
  'Seoni',
  'Shahdol',
  'Shajapur',
  'Sheopur',
  'Shivpuri',
  'Sidhi',
  'Singrauli',
  'Tikamgarh',
  'Ujjain',
  'Umaria',
  'Vidisha',
  'Other',
] as const;

export const STATUSES: ComplaintStatus[] = ['Pending', 'Assigned', 'Resolved', 'Escalated'];

export const PRIORITIES: ComplaintPriority[] = ['High', 'Medium', 'Low'];

export interface Complaint {
  id: string;
  subject: string;
  citizen: string;
  contact: string;
  department: string;
  priority: ComplaintPriority;
  status: ComplaintStatus;
  officer: string;
  description: string;
  date: string; // YYYY-MM-DD
  region: string;
}

export interface ComplaintFormValues {
  id?: string;
  subject: string;
  citizen: string;
  contact: string;
  department: string;
  priority: ComplaintPriority;
  officer: string;
  status: ComplaintStatus;
  description: string;
  region: string;
}
