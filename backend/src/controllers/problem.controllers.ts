
const LEETCODE_GRAPHQL = "https://leetcode.com/graphql";

const recentSubmissionsQuery = `
query getRecentSubmissions($username: String!, $limit: Int!) {
  recentAcSubmissionList(username: $username, limit: $limit) {
    id
    title
    titleSlug
    timestamp
    lang
    statusDisplay
  }
}
`;

import { Request, Response, NextFunction } from "express";

export const getRecentSubmissions = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { username } = req.params;
  const limit = req.query.limit ? parseInt(String(req.query.limit)) : 50;

  try {
    const response = await fetch(LEETCODE_GRAPHQL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: "https://leetcode.com",
        "User-Agent": "LeetProfileFetcher/1.0",
      },
      body: JSON.stringify({
        operationName: "getRecentSubmissions",
        variables: { username, limit },
        query: recentSubmissionsQuery,
      }),
    });

    if (!response.ok) {
      return res.status(response.status).json({ error: "LeetCode API error" });
    }

    const data = await response.json();
    const submissions = data.data.recentAcSubmissionList || [];

    res.json(submissions);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
