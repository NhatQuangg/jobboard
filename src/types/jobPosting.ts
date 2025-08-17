export interface JobPosting {
    jobID: number;
    employerID: number;
    title: string;
    description: string;
    location: string;
    salaryRange: string;
    jobType: string;
    createdAt: string; // ISO 8601 format
    expiresAt: string; // ISO 8601 format
    benefits: string;
    workArrangement: string;
    duration: string;
    requirements: string;
    workAuthorization: string;
    major: string;
    minGPA: number;
    viewCount: number;
    applicationCount: number;
    saveJob: number;
}