"use client";

import { useTheme } from "next-themes";
import { Code2, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { ActivityCalendar } from "react-activity-calendar";

export default function LeetCode() {
    const { resolvedTheme } = useTheme();
    const [stats, setStats] = useState({ 
        solved: -1, 
        contestRating: -1, 
        topPercentage: -1 
    });
    const [calendarData, setCalendarData] = useState<{ date: string; count: number; level: number }[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch("/api/leetcode");
                if (!res.ok) {
                    throw new Error("Failed to fetch LeetCode data from internal API");
                }
                
                const { userData, contestData, calData } = await res.json();

                setStats({
                    solved: userData?.solvedProblem || 0,
                    contestRating: Math.round(contestData?.contestRating) || 0,
                    topPercentage: contestData?.contestTopPercentage || 0,
                });

                if (calData?.submissionCalendar) {
                    const submissionCalendar = JSON.parse(calData.submissionCalendar);
                    const formatData = Object.keys(submissionCalendar).map((timestamp) => {
                        const date = new Date(parseInt(timestamp) * 1000);
                        const count = submissionCalendar[timestamp];
                        let level = 0;
                        if (count > 0) level = 1;
                        if (count >= 3) level = 2;
                        if (count >= 5) level = 3;
                        if (count >= 10) level = 4;
                        return { 
                            date: date.toISOString().split("T")[0], 
                            count, 
                            level 
                        };
                    });

                    const end = new Date();
                    const start = new Date();
                    start.setFullYear(end.getFullYear() - 1);
                    const finalCalendarData = [];
                    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
                        const dateString = d.toISOString().split("T")[0];
                        const existingData = formatData.find((item) => item.date === dateString);
                        finalCalendarData.push(existingData || { date: dateString, count: 0, level: 0 });
                    }
                    setCalendarData(finalCalendarData);
                }
            } catch (error) {
                console.error("Failed to fetch LeetCode data", error);
                // Fallback to empty calendar to stop loading animation
                const end = new Date();
                const start = new Date();
                start.setFullYear(end.getFullYear() - 1);
                const fallbackCalendarData = [];
                for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
                    fallbackCalendarData.push({ date: d.toISOString().split("T")[0], count: 0, level: 0 });
                }
                setCalendarData(fallbackCalendarData);
            }
        };
        fetchData();
    }, []);

    return (
        <section id="leetcode" className="wrap activity">
            <div className="activity-head">
                <h2><Code2/> LeetCode</h2>
                {stats.solved >= 0 && <dl>
                    <div><dt>Solved</dt><dd>{stats.solved}</dd></div>
                    <div><dt>Contest rating</dt><dd>{stats.contestRating || "—"}</dd></div>
                    <div><dt>Global rank</dt><dd>{stats.topPercentage ? "Top " + stats.topPercentage + "%" : "—"}</dd></div>
                </dl>}
                <a className="link" href="https://leetcode.com/u/deepak0179/" target="_blank" rel="noreferrer">
                    View profile <ArrowUpRight size={16}/>
                </a>
            </div>
            <div className="calendar">
                {calendarData.length > 0 && <ActivityCalendar data={calendarData}
                    colorScheme={resolvedTheme === "light" ? "light" : "dark"}
                    theme={{light:["#efedf4","#ffd9bb","#ffa75f","#de771e","#b1551a"],
                        dark:["#212232","#674227","#a96635","#e59049","#ffd7ad"]}}
                    blockSize={15} blockMargin={5} fontSize={12}
                    labels={{totalCount:"{{count}} submissions in the last year"}} />}
            </div>
        </section>
    );
}
