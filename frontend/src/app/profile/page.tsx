"use client";

import { useState, useMemo } from "react";
import type { FC, SVGProps } from "react";
import { fetchProfile } from "../../lib/api/leetcodeApi";
import { LeetCodeProfile } from "../../types/leetcode";
import ProfileCard from "../../components/profile/profileCard";
import SubmissionStats from "../../components/profile/submissionStats";
import SubmissionHeatmap from "../../components/profile/submissionHeatmaps";
import ComparisonSummary from "../../components/profile/comparisonSummary";

// --- SVG ICONS (for a self-contained example) ---
const SearchIcon: FC<SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const UserIcon: FC<SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);


// --- UI COMPONENTS ---

// Skeleton Loader for a better loading experience
const SkeletonLoader: FC<{ isCompare: boolean }> = ({ isCompare }) => {
    const SkeletonCard = () => (
      <div className="glass-card p-6 w-full animate-pulse">
        <div className="w-24 h-24 mx-auto rounded-full bg-gray-700 mb-4"></div>
        <div className="h-6 w-3/5 mx-auto rounded bg-gray-700 mb-2"></div>
        <div className="h-4 w-2/5 mx-auto rounded bg-gray-700"></div>
        <div className="mt-6 space-y-3">
            <div className="h-4 w-full rounded bg-gray-700"></div>
            <div className="h-4 w-4/5 rounded bg-gray-700"></div>
            <div className="h-4 w-full rounded bg-gray-700"></div>
        </div>
      </div>
    );

    const columnClass = "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-8";
  
    if (isCompare) {
      return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className={columnClass}><SkeletonCard /><SkeletonCard /><SkeletonCard /></div>
            <div className={columnClass}><SkeletonCard /><SkeletonCard /><SkeletonCard /></div>
        </div>
      );
    }
  
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
        </div>
    );
};


// --- MAIN PAGE COMPONENT ---
export default function ProfilePage() {
  // The 'mode' state is removed for a more fluid UX
  const [username1, setUsername1] = useState("");
  const [username2, setUsername2] = useState("");
  const [profile1, setProfile1] = useState<LeetCodeProfile | null>(null);
  const [profile2, setProfile2] = useState<LeetCodeProfile | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null); // State for inline error message
  const [hasSearched, setHasSearched] = useState(false); // To show initial empty state

  // Determine if we are in compare mode based on whether a second profile is loaded
  const isCompareMode = useMemo(() => !!(profile1 && profile2), [profile1, profile2]);

  const handleFetch = async () => {
    if (!username1) return;
    
    setLoading(true);
    setError(null);
    setProfile1(null);
    setProfile2(null);
    setHasSearched(true);

    try {
      // If a second username is provided, fetch both profiles in parallel
      if (username2) {
        const [data1, data2] = await Promise.all([
          fetchProfile(username1),
          fetchProfile(username2),
        ]);
        setProfile1(data1);
        setProfile2(data2);
      } else {
        // Otherwise, fetch only the first profile
        const data1 = await fetchProfile(username1);
        setProfile1(data1);
      }
    } catch (err) {
      // Set a user-friendly error message instead of using alert()
      setError(err instanceof Error ? err.message : "An unknown error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  
  const handleKeyPress = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter') {
      handleFetch();
    }
  };

  const handleQuestionSuggestion = (type: 'similar' | 'new', username: string) => {
    // Here you can implement the actual question suggestion logic
    // For now, we'll show an alert with the action
    const action = type === 'similar' ? 'Similar Questions' : 'New Questions';
    alert(`Getting ${action} for ${username}...`);
    
    // TODO: Add actual implementation to:
    // 1. Fetch user's recent submissions
    // 2. Analyze difficulty patterns and question types
    // 3. Suggest appropriate questions based on the type
    // 4. Navigate to suggestions page or show modal
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans p-4 sm:p-8">
      <div 
        className="fixed inset-0 bg-gradient-to-br from-gray-900 via-gray-900 to-purple-900/40 -z-10"
        style={{ clipPath: 'polygon(0 0, 100% 0, 100% 70%, 0% 100%)' }}
      ></div>

      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">
            LeetCode Profile <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Analyzer</span>
          </h1>
          <p className="text-gray-400 mt-2">
            Analyze a single profile or compare two head-to-head.
          </p>
        </header>

        {/* Unified Input Section */}
        <div className="max-w-2xl mx-auto p-4 mb-10 rounded-xl bg-gray-800/50 backdrop-blur-sm border border-gray-700 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
                <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                    type="text"
                    placeholder="LeetCode Username 1"
                    value={username1}
                    onChange={(e) => setUsername1(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="w-full bg-gray-800 border border-gray-600 rounded-lg py-3 pl-10 pr-4 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
                />
            </div>
             <div className="relative">
                <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                    type="text"
                    placeholder="Compare with... (optional)"
                    value={username2}
                    onChange={(e) => setUsername2(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="w-full bg-gray-800 border border-gray-600 rounded-lg py-3 pl-10 pr-4 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                />
            </div>
          </div>
          {error && <p className="text-red-400 text-center mt-3 text-sm">{error}</p>}
          <button
            onClick={handleFetch}
            disabled={loading || !username1}
            className="w-full mt-4 bg-gradient-to-r from-cyan-500 to-purple-600 text-white py-3 px-6 rounded-lg font-semibold flex items-center justify-center hover:from-cyan-400 hover:to-purple-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
          >
             <SearchIcon className={`w-5 h-5 mr-2 ${loading ? 'animate-spin' : ''}`} />
             {loading ? 'Analyzing...' : 'Analyze Profiles'}
          </button>
        </div>
        
        {/* Results Section */}
        <main>
          {loading && <SkeletonLoader isCompare={!!username2} />}
          
          {!loading && profile1 && (
            <div className={isCompareMode ? "grid grid-cols-1 lg:grid-cols-2 gap-8 items-start" : ""}>
                {/* Profile 1 Column */}
                <div className={isCompareMode ? "space-y-8" : "grid grid-cols-1 md:grid-cols-3 gap-8"}>
                    <div className="glass-card"><ProfileCard profileData={profile1} onQuestionSuggestion={handleQuestionSuggestion} /></div>
                    <div className="glass-card"><SubmissionStats profileData={profile1} /></div>
                    <div className="glass-card md:col-span-2 lg:col-span-1"><SubmissionHeatmap profileData={profile1} /></div>
                </div>

                {/* Profile 2 Column */}
                {isCompareMode && profile2 && (
                    <div className="space-y-8">
                        <div className="glass-card"><ProfileCard profileData={profile2} onQuestionSuggestion={handleQuestionSuggestion} /></div>
                        <div className="glass-card"><SubmissionStats profileData={profile2} /></div>
                        <div className="glass-card"><SubmissionHeatmap profileData={profile2} /></div>
                    </div>
                )}
                
                {/* Comparison Summary */}
                {isCompareMode && profile2 && (
                    <div className="lg:col-span-2 mt-8">
                        <div className="glass-card">
                            <ComparisonSummary profile1={profile1} profile2={profile2} />
                        </div>
                    </div>
                )}
            </div>
          )}

          {/* Initial Empty State */}
          {!loading && !hasSearched && (
            <div className="text-center py-16">
              <div className="mx-auto h-24 w-24 text-gray-600 mb-4">
                <SearchIcon className="w-full h-full" />
              </div>
              <h3 className="text-xl font-medium text-white mb-2">
                Ready to Analyze
              </h3>
              <p className="text-gray-400 max-w-md mx-auto">
                Enter a LeetCode username above to see their profile stats and activity.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

// Reminder: Add this to your globals.css for the glass effect:
/*
.glass-card {
  @apply bg-gray-800/50 backdrop-blur-lg border border-gray-700/50 rounded-2xl p-6 shadow-lg;
}
*/