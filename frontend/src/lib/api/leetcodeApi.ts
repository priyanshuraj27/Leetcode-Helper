import axios from "axios";
import { LeetCodeProfile } from "../../types/leetcode";

const API_BASE = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000/api";

export const fetchProfile = async (username: string): Promise<LeetCodeProfile> => {
  const res = await axios.get(`${API_BASE}/profile/${username}`);
  return res.data as LeetCodeProfile;
};
