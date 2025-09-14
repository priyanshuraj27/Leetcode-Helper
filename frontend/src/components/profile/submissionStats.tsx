import { LeetCodeProfile } from "../../types/leetcode";

interface Props {
  profileData: LeetCodeProfile;
}

export default function SubmissionStats({ profileData }: Props) {
  const { acSubmissionNum } = profileData.submitStats;

  return (
    <div style={{ border: "1px solid #ddd", padding: "15px", borderRadius: "8px" }}>
      <h3>Problems Solved</h3>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #ddd", padding: "8px" }}>Difficulty</th>
            <th style={{ border: "1px solid #ddd", padding: "8px" }}>Solved</th>
            <th style={{ border: "1px solid #ddd", padding: "8px" }}>Submissions</th>
          </tr>
        </thead>
        <tbody>
          {acSubmissionNum.map((stat) => (
            <tr key={stat.difficulty}>
              <td style={{ border: "1px solid #ddd", padding: "8px" }}>{stat.difficulty}</td>
              <td style={{ border: "1px solid #ddd", padding: "8px" }}>{stat.count}</td>
              <td style={{ border: "1px solid #ddd", padding: "8px" }}>{stat.submissions}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
