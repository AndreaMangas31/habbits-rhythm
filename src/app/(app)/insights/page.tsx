"use client";

import { useEffect, useMemo, useState } from "react";
import { Card, Skeleton } from "@/components/ui";
import { fetchJSON } from "@/lib/http/fetch-json";
import { routes } from "@/shared/routes";
import type { DashboardSummary } from "@/types/dashboard";

export default function InsightsPage() {
  const [data, setData] = useState<DashboardSummary | null>(null);

  useEffect(() => {
    void fetchJSON<DashboardSummary>(routes.DASHBOARD.SUMMARY).then(setData);
  }, []);

  const insight = useMemo(() => {
    if (!data) return null;

    const best = [...data.todayHabits].sort((a, b) => b.streak - a.streak)[0];
    const pending = data.todayHabits.filter((item) => !item.completedToday);

    return {
      bestName: best?.habit.name ?? "Your habits",
      bestStreak: best?.streak ?? 0,
      pendingCount: pending.length,
      weekly: data.weeklyProgress,
    };
  }, [data]);

  return (
    <div className="space-y-5 px-4 py-5 sm:px-6 lg:px-8">
      <div>
        <h2 className="text-xl font-semibold">Insights</h2>
        <p className="text-sm text-muted">
          Quick insights based on your routine.
        </p>
      </div>

      {!insight ? (
        <Skeleton className="h-48 rounded-3xl" />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          <Card padding="lg" className="border border-foreground/5 shadow-card">
            <p className="text-sm font-medium text-primary">Best streak</p>
            <p className="mt-2 text-lg font-semibold">
              {insight.bestName}: {insight.bestStreak} consecutive scheduled
              days.
            </p>
          </Card>
          <Card padding="lg" className="border border-foreground/5 shadow-card">
            <p className="text-sm font-medium text-warning">Today’s focus</p>
            <p className="mt-2 text-lg font-semibold">
              You have {insight.pendingCount} habits left to complete today.
            </p>
          </Card>
          <Card
            padding="lg"
            className="border border-foreground/5 shadow-card md:col-span-2"
          >
            <p className="text-sm font-medium text-success">This week</p>
            <p className="mt-2 text-lg font-semibold">
              You’ve reached {insight.weekly}% of your weekly goal. Keep going
              at your own pace.
            </p>
          </Card>
        </div>
      )}
    </div>
  );
}
