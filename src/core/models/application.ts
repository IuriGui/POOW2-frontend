import {ApplicationStatus} from './application-status';

export interface Application {
  id: number;
  candidateId?: number;
  opportunityId?: number;

  appliedAt?: string;
  status?: ApplicationStatus;

  candidate?: {
    id? : number
    fullName?: string
    resumeUrl?: string
  }

  opportunity?: {
    id: number;
    title: string;
    company: {
      id: number;
      companyName: string;
    };
    remote: boolean;
  };
}
