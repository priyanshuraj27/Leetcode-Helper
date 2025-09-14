"use client";

import { LeetCodeProfile } from "../../types/leetcode";

interface Props {
  profile1: LeetCodeProfile;
  profile2: LeetCodeProfile;
}

export default function ComparisonSummary({ profile1, profile2 }: Props) {
  const getCount = (profile: LeetCodeProfile, difficulty: string) =>
    profile.submitStats.acSubmissionNum.find((x) => x.difficulty === difficulty)?.count || 0;

  const getSubmissionCount = (profile: LeetCodeProfile) =>
    profile.submitStats.totalSubmissionNum.find((x) => x.difficulty === "All")?.submissions || 0;

  const getAccuracy = (profile: LeetCodeProfile) => {
    const accepted = profile.submitStats.acSubmissionNum.find((x) => x.difficulty === "All")?.count || 0;
    const total = profile.submitStats.totalSubmissionNum.find((x) => x.difficulty === "All")?.submissions || 1;
    return Math.round((accepted / total) * 100);
  };

  const categories = ["All", "Easy", "Medium", "Hard"];
  const maxCount = Math.max(
    ...categories.flatMap((diff) => [getCount(profile1, diff), getCount(profile2, diff)])
  );

  const accuracy1 = getAccuracy(profile1);
  const accuracy2 = getAccuracy(profile2);

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Graphical Comparison</h3>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Difficulty</th>
            <th>{profile1.profile.userSlug}</th>
            <th>{profile2.profile.userSlug}</th>
            <th>Winner</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((difficulty) => {
            const count1 = getCount(profile1, difficulty);
            const count2 = getCount(profile2, difficulty);
            let winner = "-";
            if (count1 > count2) winner = profile1.profile.userSlug;
            else if (count2 > count1) winner = profile2.profile.userSlug;

            return (
              <tr key={difficulty} style={{ borderBottom: "1px solid #ccc", textAlign: "center" }}>
                <td>{difficulty}</td>
                <td>
                  <div
                    style={{
                      background: "#1976d2",
                      height: "20px",
                      width: `${(count1 / maxCount) * 100}%`,
                      margin: "0 auto",
                      borderRadius: "4px",
                      color: "#fff",
                    }}
                  >
                    {count1}
                  </div>
                </td>
                <td>
                  <div
                    style={{
                      background: "#ff7043",
                      height: "20px",
                      width: `${(count2 / maxCount) * 100}%`,
                      margin: "0 auto",
                      borderRadius: "4px",
                      color: "#fff",
                    }}
                  >
                    {count2}
                  </div>
                </td>
                <td style={{ fontWeight: "bold", color: winner === "-" ? "#888" : "#1976d2" }}>
                  {winner}
                </td>
              </tr>
            );
          })}

          {/* Total submissions row */}
          <tr style={{ borderTop: "2px solid #000", textAlign: "center" }}>
            <td>Total Submissions</td>
            <td>{getSubmissionCount(profile1)}</td>
            <td>{getSubmissionCount(profile2)}</td>
            <td>
              {getSubmissionCount(profile1) > getSubmissionCount(profile2)
                ? profile1.profile.userSlug
                : getSubmissionCount(profile2) > getSubmissionCount(profile1)
                ? profile2.profile.userSlug
                : "-"}
            </td>
          </tr>

          {/* Accuracy row */}
          <tr style={{ borderTop: "1px solid #000", textAlign: "center" }}>
            <td>Accuracy (%)</td>
            <td>
              <div
                style={{
                  background: "#4caf50",
                  height: "20px",
                  width: `${accuracy1}%`,
                  margin: "0 auto",
                  borderRadius: "4px",
                  color: "#fff",
                  textAlign: "center",
                  lineHeight: "20px",
                }}
              >
                {accuracy1}%
              </div>
            </td>
            <td>
              <div
                style={{
                  background: "#fbc02d",
                  height: "20px",
                  width: `${accuracy2}%`,
                  margin: "0 auto",
                  borderRadius: "4px",
                  color: "#fff",
                  textAlign: "center",
                  lineHeight: "20px",
                }}
              >
                {accuracy2}%
              </div>
            </td>
            <td style={{ fontWeight: "bold", color: accuracy1 === accuracy2 ? "#888" : accuracy1 > accuracy2 ? "#1976d2" : "#ff7043" }}>
              {accuracy1 === accuracy2 ? "-" : accuracy1 > accuracy2 ? profile1.profile.userSlug : profile2.profile.userSlug}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
