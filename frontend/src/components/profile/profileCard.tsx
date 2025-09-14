import { LeetCodeProfile } from "../../types/leetcode";

interface Props {
  profileData: LeetCodeProfile;
}

export default function ProfileCard({ profileData }: Props) {
  const { profile } = profileData;

  return (
    <div style={{ border: "1px solid #ddd", padding: "15px", borderRadius: "8px", marginBottom: "20px" }}>
      <h2>{profile.realName}</h2>
      <p><b>Username:</b> {profile.userSlug}</p>
      <p><b>Country:</b> {profile.countryName || "N/A"}</p>
      <p><b>Company:</b> {profile.company || "N/A"}</p>
      <p><b>School:</b> {profile.school || "N/A"}</p>
    </div>
  );
}