"use client";

import CalendarHeatmap from "react-calendar-heatmap";
import "react-calendar-heatmap/dist/styles.css";
import { LeetCodeProfile } from "../../types/leetcode";
import { fromUnixTime, format, subMonths } from "date-fns";

interface Props {
  profileData: LeetCodeProfile;
}

export default function SubmissionHeatmap({ profileData }: Props) {
  const calendar = JSON.parse(profileData.submissionCalendar);

  // Convert calendar object to array suitable for react-calendar-heatmap
  const values = Object.entries(calendar).map(([timestamp, count]) => ({
    date: format(fromUnixTime(Number(timestamp)), "yyyy-MM-dd"),
    count: Number(count),
  }));

  const heatmapStyle = `
    .color-empty { fill: #ebedf0; }
    .color-github-1 { fill: #c6e48b; }
    .color-github-2 { fill: #7bc96f; }
    .color-github-3 { fill: #239a3b; }
    .color-github-4 { fill: #196127; }
  `;

  // Last 12 months
  const endDate = new Date();
  const startDate = subMonths(endDate, 12);

  return (
    <div style={{ marginTop: "20px" }}>
      <style>{heatmapStyle}</style>
      <h3>Submission Heatmap (Last 12 Months)</h3>
      <CalendarHeatmap
        startDate={startDate}
        endDate={endDate}
        values={values}
        classForValue={(value) => {
          if (!value) return "color-empty";
          if (value.count >= 20) return "color-github-4";
          if (value.count >= 10) return "color-github-3";
          if (value.count >= 5) return "color-github-2";
          if (value.count >= 1) return "color-github-1";
          return "color-empty";
        }}
        tooltipDataAttrs={(value) => ({
          "data-tip": `${value.date}: ${value.count || 0} solved`,
        })}
        showWeekdayLabels
      />
    </div>
  );
}
