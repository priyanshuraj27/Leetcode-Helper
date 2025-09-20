"use client";

import type { FC, SVGProps } from "react";
import { LeetCodeProfile } from "../../types/leetcode";

interface Props {
  profileData: LeetCodeProfile;
  onQuestionSuggestion?: (type: 'similar' | 'new', username: string) => void;
}

// --- Self-contained SVG Icons ---
const BriefcaseIcon: FC<SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
    </svg>
);

const GraduationCapIcon: FC<SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
        <path d="M6 12v5c0 1.66 4 3 10 0v-5"></path>
    </svg>
);

const GlobeIcon: FC<SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="2" y1="12" x2="22" y2="12"></line>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
    </svg>
);

export default function ProfileCard({ profileData, onQuestionSuggestion }: Props) {
  // Destructure all necessary data points
  const { profile, submitStats, avatar } = profileData;

  // Calculate total solved problems
  const totalSolved = submitStats.acSubmissionNum.find(
    (s) => s.difficulty === "All"
  )?.count || 0;

  // Get avatar from either location
  const avatarUrl = avatar || profile.avatar || "https://assets.leetcode.com/users/default_avatar.jpg";

  const handleQuestionSuggestion = (type: 'similar' | 'new') => {
    if (onQuestionSuggestion) {
      onQuestionSuggestion(type, profile.userSlug);
    } else {
      // Default behavior if no callback provided
      alert(`Suggesting ${type} questions for ${profile.userSlug}...`);
    }
  };

  const profileDetails = [
    { Icon: GlobeIcon, label: profile.countryName },
    { Icon: BriefcaseIcon, label: profile.company },
    { Icon: GraduationCapIcon, label: profile.school },
  ];

  return (
    <div className="flex flex-col text-center p-6 h-full">
      {/* --- Top Section: Identity --- */}
      <div className="flex flex-col items-center">
        <img
          src={avatarUrl}
          alt={profile.realName}
          className="w-24 h-24 rounded-full border-4 border-gray-600 shadow-lg"
        />
        <div className="mt-4">
          <h2 className="text-2xl font-bold text-white">{profile.realName}</h2>
          <a
            href={`https://leetcode.com/${profile.userSlug}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-md text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            @{profile.userSlug}
          </a>
        </div>
      </div>
      
      {/* --- Middle Section: Personal Details --- */}
      <div className="mt-6 w-full space-y-3 text-left">
        {profileDetails.map(({ Icon, label }, index) =>
          label ? (
            <div key={index} className="flex items-center gap-3 text-gray-300 text-sm">
              <Icon className="w-5 h-5 text-gray-500 flex-shrink-0" />
              <span className="truncate">{label}</span>
            </div>
          ) : null
        )}
      </div>

      {/* --- Divider --- */}
      <hr className="w-full border-t border-gray-700/50 my-6" />

      {/* --- Bottom Section: Key Stats --- */}
      <div className="grid grid-cols-2 gap-4 text-center">
        <div className="flex flex-col">
          <span className="text-2xl font-bold text-white">
            {profile.ranking && profile.ranking > 0 ? profile.ranking.toLocaleString() : "N/A"}
          </span>
          <span className="text-xs text-gray-400 uppercase tracking-wider">Rank</span>
        </div>
        <div className="flex flex-col">
          <span className="text-2xl font-bold text-white">
            {totalSolved.toLocaleString()}
          </span>
          <span className="text-xs text-gray-400 uppercase tracking-wider">Solved</span>
        </div>
      </div>

      {/* --- Action Buttons Section --- */}
      <div className="mt-6 space-y-3">
        <button
          onClick={() => handleQuestionSuggestion('similar')}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Suggest Similar Questions
        </button>
        <button
          onClick={() => handleQuestionSuggestion('new')}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Suggest New Questions
        </button>
      </div>
    </div>
  );
}