"use client";

import { useState } from "react";
import { fetchProfile } from "../../lib/api/leetcodeApi";
import { LeetCodeProfile } from "../../types/leetcode";
import ProfileCard from "../../components/profile/profileCard";
import SubmissionStats from "../../components/profile/submissionStats";
import SubmissionHeatmap from "../../components/profile/submissionHeatmaps";
import ComparisonSummary from "../../components/profile/comparisonSummary";
export default function CompareProfilesPage() {
  const [username1, setUsername1] = useState("");
  const [username2, setUsername2] = useState("");
  const [profile1, setProfile1] = useState<LeetCodeProfile | null>(null);
  const [profile2, setProfile2] = useState<LeetCodeProfile | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFetch = async () => {
    if (!username1 || !username2) return;
    setLoading(true);
    try {
      const [data1, data2] = await Promise.all([
        fetchProfile(username1),
        fetchProfile(username2),
      ]);
      setProfile1(data1);
      setProfile2(data2);
    } catch (err) {
      console.error(err);
      alert("Error fetching profiles");
      setProfile1(null);
      setProfile2(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Compare LeetCode Profiles</h1>

      <div style={{ marginBottom: "10px" }}>
        <input
          type="text"
          placeholder="Enter first username"
          value={username1}
          onChange={(e) => setUsername1(e.target.value)}
          style={{ padding: "8px", marginRight: "10px" }}
        />
        <input
          type="text"
          placeholder="Enter second username"
          value={username2}
          onChange={(e) => setUsername2(e.target.value)}
          style={{ padding: "8px", marginRight: "10px" }}
        />
        <button onClick={handleFetch} disabled={loading}>
          {loading ? "Fetching..." : "Compare"}
        </button>
      </div>

      {profile1 && profile2 && (
  <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
    <div style={{ flex: 1 }}>
      <ProfileCard profileData={profile1} />
      <SubmissionStats profileData={profile1} />
      <SubmissionHeatmap profileData={profile1} />
    </div>
    <div style={{ flex: 1 }}>
      <ProfileCard profileData={profile2} />
      <SubmissionStats profileData={profile2} />
      <SubmissionHeatmap profileData={profile2} />
    </div>
    {/* Comparison Summary below */}
    <div style={{ flexBasis: "100%" }}>
      <ComparisonSummary profile1={profile1} profile2={profile2} />
    </div>
  </div>
)}
    </div>
  );
}
