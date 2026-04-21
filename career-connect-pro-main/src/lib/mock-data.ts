// Mock data for the entire UI shell. Replace with Cloud queries once enabled.

export type WorkType = "Remote" | "Hybrid" | "Onsite";
export type Freshness = "24h" | "3d" | "7d" | "30d";
export type AppStatus = "Applied" | "Shortlisted" | "Interviewing" | "Hired" | "Rejected";

export interface Company {
  id: string;
  name: string;
  logo: string; // emoji as placeholder logo
  industry: string;
  rating: number;
  openings: number;
  topCompany?: boolean;
}

export interface Job {
  id: string;
  title: string;
  company: Company;
  location: string;
  workType: WorkType;
  experience: string;
  salaryMin: number;
  salaryMax: number;
  postedDaysAgo: number;
  description: string;
  requirements: string[];
  tags: string[];
  applicants: number;
  urgent?: boolean;
  featured?: boolean;
}

export interface Candidate {
  id: string;
  name: string;
  title: string;
  avatar: string;
  experienceYears: number;
  skills: string[];
  location: string;
  status: AppStatus;
  appliedFor?: string;
  matchScore: number;
}

export const companies: Company[] = [
  { id: "c1", name: "Stripe", logo: "💳", industry: "Fintech", rating: 4.6, openings: 42, topCompany: true },
  { id: "c2", name: "Linear", logo: "📐", industry: "SaaS", rating: 4.8, openings: 18, topCompany: true },
  { id: "c3", name: "Notion", logo: "📝", industry: "Productivity", rating: 4.5, openings: 31, topCompany: true },
  { id: "c4", name: "Vercel", logo: "▲", industry: "Cloud", rating: 4.7, openings: 24, topCompany: true },
  { id: "c5", name: "Figma", logo: "🎨", industry: "Design", rating: 4.7, openings: 27, topCompany: true },
  { id: "c6", name: "Airbnb", logo: "🏠", industry: "Travel", rating: 4.4, openings: 56, topCompany: true },
  { id: "c7", name: "Atlassian", logo: "🧭", industry: "SaaS", rating: 4.3, openings: 39 },
  { id: "c8", name: "Shopify", logo: "🛍️", industry: "E-commerce", rating: 4.5, openings: 48 },
];

export const jobs: Job[] = [
  {
    id: "j1",
    title: "Senior Frontend Engineer",
    company: companies[0],
    location: "Bengaluru, India",
    workType: "Hybrid",
    experience: "5-8 yrs",
    salaryMin: 35,
    salaryMax: 55,
    postedDaysAgo: 1,
    description: "Build delightful payment experiences for millions of users. Own the design-system and lead frontend architecture across squads.",
    requirements: ["React", "TypeScript", "Next.js", "GraphQL", "Tailwind"],
    tags: ["React", "TypeScript", "Next.js"],
    applicants: 142,
    featured: true,
    urgent: true,
  },
  {
    id: "j2",
    title: "Product Designer",
    company: companies[4],
    location: "Remote",
    workType: "Remote",
    experience: "3-6 yrs",
    salaryMin: 28,
    salaryMax: 42,
    postedDaysAgo: 2,
    description: "Shape the future of collaborative design tools. Partner with PMs and engineers to deliver intuitive, beautiful experiences.",
    requirements: ["Figma", "Design Systems", "Prototyping", "User Research"],
    tags: ["Figma", "Design Systems"],
    applicants: 89,
    featured: true,
  },
  {
    id: "j3",
    title: "Backend Engineer, Platform",
    company: companies[3],
    location: "San Francisco, CA",
    workType: "Onsite",
    experience: "4-7 yrs",
    salaryMin: 60,
    salaryMax: 90,
    postedDaysAgo: 0,
    description: "Architect the edge platform powering the world's best frontend apps. Distributed systems, low-latency, massive scale.",
    requirements: ["Go", "Rust", "Kubernetes", "AWS", "PostgreSQL"],
    tags: ["Go", "Rust", "Kubernetes"],
    applicants: 67,
    urgent: true,
  },
  {
    id: "j4",
    title: "Full-Stack Engineer",
    company: companies[1],
    location: "Remote",
    workType: "Remote",
    experience: "2-5 yrs",
    salaryMin: 25,
    salaryMax: 40,
    postedDaysAgo: 3,
    description: "Build the issue-tracker the world loves. Move fast, ship polished software, and care about every pixel.",
    requirements: ["React", "Node.js", "PostgreSQL", "TypeScript"],
    tags: ["React", "Node.js"],
    applicants: 203,
    featured: true,
  },
  {
    id: "j5",
    title: "Engineering Manager, Search",
    company: companies[2],
    location: "New York, NY",
    workType: "Hybrid",
    experience: "8-12 yrs",
    salaryMin: 80,
    salaryMax: 120,
    postedDaysAgo: 5,
    description: "Lead the search & AI team to redefine knowledge management. Mentor engineers and drive technical strategy.",
    requirements: ["Leadership", "ElasticSearch", "ML", "Distributed Systems"],
    tags: ["Leadership", "ML"],
    applicants: 34,
  },
  {
    id: "j6",
    title: "Mobile Engineer (iOS)",
    company: companies[5],
    location: "Bengaluru, India",
    workType: "Hybrid",
    experience: "3-6 yrs",
    salaryMin: 22,
    salaryMax: 38,
    postedDaysAgo: 4,
    description: "Build native iOS experiences used by hundreds of millions of travelers worldwide.",
    requirements: ["Swift", "SwiftUI", "Combine", "iOS"],
    tags: ["Swift", "iOS"],
    applicants: 91,
  },
  {
    id: "j7",
    title: "Data Scientist",
    company: companies[7],
    location: "Toronto, CA",
    workType: "Remote",
    experience: "3-5 yrs",
    salaryMin: 30,
    salaryMax: 48,
    postedDaysAgo: 7,
    description: "Apply ML to merchant growth and fraud detection. Own end-to-end model development and deployment.",
    requirements: ["Python", "SQL", "PyTorch", "ML"],
    tags: ["Python", "ML", "SQL"],
    applicants: 156,
    urgent: true,
  },
  {
    id: "j8",
    title: "DevOps Engineer",
    company: companies[6],
    location: "Sydney, AU",
    workType: "Hybrid",
    experience: "4-7 yrs",
    salaryMin: 28,
    salaryMax: 45,
    postedDaysAgo: 6,
    description: "Operate global cloud infrastructure for collaboration tools used by 250k+ companies.",
    requirements: ["Terraform", "AWS", "Kubernetes", "CI/CD"],
    tags: ["Terraform", "AWS"],
    applicants: 78,
  },
];

export const categories = [
  { name: "Engineering", count: 1284, icon: "💻" },
  { name: "Design", count: 386, icon: "🎨" },
  { name: "Product", count: 412, icon: "📦" },
  { name: "Marketing", count: 528, icon: "📣" },
  { name: "Sales", count: 692, icon: "📈" },
  { name: "Data & AI", count: 247, icon: "🤖" },
  { name: "Operations", count: 318, icon: "⚙️" },
  { name: "Finance", count: 184, icon: "💰" },
];

export const candidates: Candidate[] = [
  { id: "u1", name: "Aarav Sharma", title: "Senior Frontend Engineer", avatar: "AS", experienceYears: 6, skills: ["React", "TypeScript", "Next.js", "GraphQL"], location: "Bengaluru", status: "Shortlisted", appliedFor: "Senior Frontend Engineer", matchScore: 94 },
  { id: "u2", name: "Maya Patel", title: "Product Designer", avatar: "MP", experienceYears: 4, skills: ["Figma", "Design Systems", "Prototyping"], location: "Remote", status: "Interviewing", appliedFor: "Product Designer", matchScore: 88 },
  { id: "u3", name: "Lucas Chen", title: "Full-Stack Engineer", avatar: "LC", experienceYears: 3, skills: ["React", "Node.js", "PostgreSQL"], location: "Singapore", status: "Applied", appliedFor: "Full-Stack Engineer", matchScore: 82 },
  { id: "u4", name: "Sofia Rossi", title: "ML Engineer", avatar: "SR", experienceYears: 5, skills: ["Python", "PyTorch", "ML", "SQL"], location: "Milan", status: "Applied", appliedFor: "Data Scientist", matchScore: 91 },
  { id: "u5", name: "Diego Alvarez", title: "Backend Engineer", avatar: "DA", experienceYears: 7, skills: ["Go", "Kubernetes", "AWS"], location: "Madrid", status: "Hired", appliedFor: "Backend Engineer, Platform", matchScore: 96 },
  { id: "u6", name: "Priya Nair", title: "Engineering Manager", avatar: "PN", experienceYears: 10, skills: ["Leadership", "ML", "Distributed Systems"], location: "London", status: "Rejected", appliedFor: "Engineering Manager, Search", matchScore: 73 },
];

export const stats = {
  totalJobs: 12_847,
  totalCompanies: 3_482,
  totalSeekers: 184_392,
  hiredThisMonth: 1_276,
};
