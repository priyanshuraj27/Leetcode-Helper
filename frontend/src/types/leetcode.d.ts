export interface SubmissionStat {
  difficulty: string;
  count: number;
  submissions: number;
}

export interface LeetCodeProfile {
  username: string;
  profile: {
    realName: string;
    userSlug: string;
    countryName?: string | null;
    company?: string | null;
    school?: string | null;
  };
  submitStats: {
    acSubmissionNum: SubmissionStat[];
    totalSubmissionNum: SubmissionStat[];
  };
  submissionCalendar: string; // raw JSON string
}
