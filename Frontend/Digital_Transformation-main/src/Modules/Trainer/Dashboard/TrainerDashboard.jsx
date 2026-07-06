import React, { useMemo } from "react";
import styles from "../../Admin/Dashboard/Dashboard.module.css";
import { ArrowUpCircle, TrendingDown } from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Decode_Token, getToken, formatDateOnly, splitLang } from "../../../Utils";
import { useFetchData } from "../../../Hooks/UseFetchData";
import { useQueries } from "@tanstack/react-query";
import axios from "axios";
import { API_BASE_URL } from "../../../Constants";
import { getLang } from "../../../Utils";
import DashboardSkeleton from "../../Admin/Dashboard/DashboardSkeleton";
import { useTranslation } from "react-i18next";

const isCompletedStatus = (s) => {
  const status = (
    s?.status ||
    s?.Reservation?.status ||
    s?.Student?.status ||
    s?.reservationStatus ||
    ""
  ).toLowerCase();
  return ["completed", "examined", "graduated"].includes(status);
};

export default function TrainerDashboard() {
  const { t } = useTranslation("TrainerDashboard");
  const token = getToken();
  const data = Decode_Token(token);
  const lang = getLang();
  const name = data?.email ? data.email.split("@")[0] : "";
  const pageTitle = [t("pageTitle"), name].filter(Boolean).join(" ");

  const { data: trainerStats, isLoading: isStatsLoading } = useFetchData({
    baseUrl: `${API_BASE_URL}statistics/stats/trainer-training/${data?.id}`,
    queryKey: ["trainerDashboardStats", data?.id],
    token,
  });
  const { data: studentStat, isLoading: isLoadintStudentStat } = useFetchData({
    baseUrl: `${API_BASE_URL}statistics/stats/trainer-student/${data?.id}`,
    queryKey: ["studentStat", data?.id],
    token,
  });
  
  
  

  const { data: trainingsData , isLoading: isTrainingsLoading } = useFetchData({
    baseUrl: `${API_BASE_URL}admin/trainingManagement/?trainerId=${data?.id}`,
    queryKey: ["trainerDashboardTrainings", data?.id],
    token,
  });

  const trainings = trainingsData?.data?.data || [];
  const trainingsForChart = trainings.slice(0, 10);

  const studentQueries = useQueries({
    queries: trainingsForChart.map((t) => ({
      queryKey: ["trainingStudents", t.trainingId],
      queryFn: async () => {
        const { data } = await axios.get(
          `${API_BASE_URL}admin/usersManagment/Training/${t.trainingId}/Students`,
          { params: { limit: 500 }, headers: { Authorization: `Bearer ${token}` } }
        );
        return { trainingId: t.trainingId, data };
      },
      enabled: Boolean(t.trainingId && token),
    })),
  });

  const completionChartData = useMemo(() => {
    return trainingsForChart.map((t, idx) => {
      const apiRes = studentQueries[idx]?.data?.data;
      const students = apiRes?.data?.data || [];
      const total = students.length || t.event?.numberOfRegistered || 0;
      const completed =
        total > 0
          ? students.filter(isCompletedStatus).length
          : t.event?.numberOfCompleted ?? 0;
      const percentage =
        total > 0 ? Math.round((completed / total) * 100) : 0;
      const eventName = t.event?.eventName || t.event?.event_eventName || "";
      const label =
        lang === "ar"
          ? splitLang(eventName).ar || splitLang(eventName).en || eventName
          : splitLang(eventName).en || splitLang(eventName).ar || eventName;
      return {
        name: label || t("trainingFallback", { index: idx + 1 }),
        percentage,
        completed,
        total,
      };
    });
  }, [trainingsForChart, studentQueries, lang]);

  const statsPayload = trainerStats?.data ?? trainerStats ?? {};

  const fallbackTotalTrainings = trainings.length;
  const fallbackActiveTrainings = trainings.filter(
    (t) => t.event?.status === "opend"
  ).length;
  const fallbackTotalRegistered = trainings.reduce(
    (sum, t) => sum + (t.event?.numberOfRegistered || 0),
    0
  );
  const fallbackUpcomingCount = trainings.filter((t) => {
    const end = t.event?.endDate || t.event?.event_endDate;
    if (!end) return false;
    try {
      const endDate = new Date(formatDateOnly(end));
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return endDate >= today;
    } catch {
      return false;
    }
  }).length;

  const totalTrainings =
    statsPayload?.totalCount??
    statsPayload?.trainingsCount ??
    fallbackTotalTrainings;
  const activeTrainings =
    statsPayload?.currentCount??
    statsPayload?.openTrainings ??
    fallbackActiveTrainings;
  const totalRegistered = studentStat?.data ?? 0
    fallbackTotalRegistered;
  const upcomingCount =
    statsPayload?.upcomingCount??
    statsPayload?.nextTrainings ??
    fallbackUpcomingCount;
  const isLoading = isTrainingsLoading || isStatsLoading || isLoadintStudentStat;


  if(isLoading)
    {
      return <DashboardSkeleton styles={styles}/>
    }

  return (
    <div className={styles.dashboardWrapper}>
      <h2 className={styles.pageTitle}>{pageTitle}</h2>

      <div className={styles.counters}>
        <div className={styles.counterCard}>
          <p className={styles.counterNumber}>{totalTrainings}</p>
          <span>{t("totalTrainings")}</span>
        </div>
        <div className={styles.counterCard}>
          <p className={styles.counterNumber}>{activeTrainings}</p>
          <span>{t("activeTrainings")}</span>
        </div>
        <div className={styles.counterCard}>
          <p className={styles.counterNumber}>{totalRegistered}</p>
          <span>{t("totalRegistered")}</span>
        </div>
        <div className={styles.counterCard}>
          <p className={styles.counterNumber}>{upcomingCount}</p>
          <span>{t("upcomingTrainings")}</span>
        </div>
      </div>

      <div className={styles.analyticsBox}>
        <h3 className={styles.sectionTitle}>{t("trainingsSummary")}</h3>

        <div className={styles.resultsRow}>
          <div className={`${styles.resultCard} ${styles.successCard}`}>
            <h4>{t("activeTrainings")}</h4>
            <h2>{activeTrainings} {t("trainingCountLabel")}</h2>
            <div className={styles.resultGrowth}>
              <ArrowUpCircle color="#22c55e" size={22} />
              <span>{t("openForRegistration")}</span>
            </div>
          </div>

          <div className={`${styles.resultCard} ${styles.failCard}`}>
            <h4>{t("upcomingTrainings")}</h4>
            <h2>{upcomingCount} {t("trainingCountLabel")}</h2>
            <div className={styles.resultGrowth}>
              <TrendingDown color="#ef4444" size={22} />
              <span>{t("inPreparation")}</span>
            </div>
          </div>
        </div>

        {completionChartData.length > 0 && (
          <div className={styles.chartsRow}>
            <div className={styles.chartContainerLarge}>
              <h4 className={styles.chartTitle}>
                {t("completionByTraining")}
              </h4>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={completionChartData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    dataKey="percentage"
                    nameKey="name"
                  >
                    {completionChartData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={[
                          "var(--dark-blue)",
                          "var(--gold)",
                          "#22c55e",
                          "#3b82f6",
                          "#8b5cf6",
                          "#ec4899",
                          "#f97316",
                          "#06b6d4",
                          "#84cc16",
                          "#ef4444",
                        ][index % 10]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload?.[0]) {
                        const d = payload[0].payload;
                        return (
                          <div
                            style={{
                              background: "#fff",
                              padding: "8px 12px",
                              borderRadius: 8,
                              boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                            }}
                          >
                            <strong>{d.name}</strong>
                            <br />
                            {d.percentage}% ({d.completed}/{d.total})
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className={styles.nationalityStats}>
                {completionChartData.map((item, index) => (
                  <div key={index} className={styles.nationalityItem}>
                    <span
                      className={styles.colorDot}
                      style={{
                        backgroundColor: [
                          "var(--dark-blue)",
                          "var(--gold)",
                          "#22c55e",
                          "#3b82f6",
                          "#8b5cf6",
                          "#ec4899",
                          "#f97316",
                          "#06b6d4",
                          "#84cc16",
                          "#ef4444",
                        ][index % 10],
                      }}
                    />
                    <span>{item.name}: </span>
                    <strong>{item.percentage}%</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
