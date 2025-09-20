export interface SubmissionStat {
  difficulty: string;
  count: number;
  submissions: number;
}

export interface LeetCodeProfile {
  username: string;
  avatar?: string | null;
  profile: {
    realName: string;
    userSlug: string;
    avatar?: string | null;
    countryName?: string | null;
    company?: string | null;
    school?: string | null;
    ranking?: number | null;
  };
  submitStats: {
    acSubmissionNum: SubmissionStat[];
    totalSubmissionNum: SubmissionStat[];
  };
  submissionCalendar: string;
}
