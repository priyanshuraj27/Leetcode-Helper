import axios from "axios";
import { LeetCodeProfile, QuestionSuggestion } from "../../types/leetcode";

const API_BASE = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000/api/v1";
const ML_API_BASE = process.env.NEXT_PUBLIC_ML_API_URL || "https://ml-backend-leetcodehelper.onrender.com";

export const fetchProfile = async (username: string): Promise<LeetCodeProfile> => {
  const res = await axios.get(`${API_BASE}/profile/${username}`);
  return res.data as LeetCodeProfile;
};

export const fetchQuestionSuggestions = async (
  username: string, 
  type: 'similar' | 'different'
): Promise<QuestionSuggestion[]> => {
  const endpoint = type === 'similar' 
    ? `${ML_API_BASE}/recommend/similar?username=${username}`
    : `${ML_API_BASE}/recommend/diff?username=${username}`;
  
  console.log(`Calling API: ${endpoint}`);
  const response = await axios.get(endpoint);
  console.log('API Response:', response.data);

  if (Array.isArray(response.data)) {
    return response.data;
  } else {
    throw new Error('Unexpected API response format');
  }
};
