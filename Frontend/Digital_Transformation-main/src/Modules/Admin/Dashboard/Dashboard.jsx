import React, { useMemo } from "react";
import styles from "./Dashboard.module.css";
import { ArrowUpCircle, TrendingDown } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { useTranslation } from "react-i18next";
import { capitalizeFirst, Decode_Token, formatPaymentNumber, getToken } from "../../../Utils";
import { useFetchData } from "../../../Hooks/UseFetchData";
import { API_BASE_URL } from "../../../Constants";
import DashboardSkeleton from "./DashboardSkeleton";

export default function Dashboard() {
  const { t } = useTranslation("dashboard");
  const token = getToken();
  const data = Decode_Token(getToken());
  const name = data?.email ? data.email.split("@") : [""];

  const { data: studentsStats , isLoading:statLoading } = useFetchData({
    baseUrl: `${API_BASE_URL}statistics/stats`,
    queryKey: ["dashboard-students-stats"],
    token,
    options: { keepPreviousData: true },
  });

  const { data: coursesExamsStats, isLoading:ExamLoading } = useFetchData({
    baseUrl: `${API_BASE_URL}statistics/stats/courses-exams`,
    queryKey: ["dashboard-courses-exams-stats"],
    token,
    options: { keepPreviousData: true },
  });

  const isLoading=statLoading || ExamLoading

  const extractPayload = (response) =>
    response?.data?.data ?? response?.data ?? response ?? {};

  const studentsPayload = useMemo(
    () => extractPayload(studentsStats),
    [studentsStats]
  );
  const coursesExamsPayload = useMemo(
    () => extractPayload(coursesExamsStats),
    [coursesExamsStats]
  );
  const successCount = studentsPayload?.success ?? 0;
  const failedCount = studentsPayload?.failed ?? 0;
  const totalResults = successCount + failedCount;
  const successRate = totalResults ? ((successCount / totalResults) * 100).toFixed(1) : "0.0";
  const failRate = totalResults ? ((failedCount / totalResults) * 100).toFixed(1) : "0.0";
  
  // Weekdays translated dynamically
  const performanceData = useMemo(
    () => [
      { day: t("saturday"), success: studentsPayload?.success ?? 0, fail: studentsPayload?.failed ?? 0 },
      { day: t("sunday"), success: studentsPayload?.success ?? 0, fail: studentsPayload?.failed ?? 0 },
      { day: t("monday"), success: studentsPayload?.success ?? 0, fail: studentsPayload?.failed ?? 0 },
      { day: t("tuesday"), success: studentsPayload?.success ?? 0, fail: studentsPayload?.failed ?? 0 },
      { day: t("wednesday"), success: studentsPayload?.success ?? 0, fail: studentsPayload?.failed ?? 0 },
      { day: t("thursday"), success: studentsPayload?.success ?? 0, fail: studentsPayload?.failed ?? 0 },
      { day: t("friday"), success: studentsPayload?.success ?? 0, fail: studentsPayload?.failed ?? 0 },
    ],
    [studentsPayload, t]
  );

  const nationalityData = useMemo(
    () => [
      { name: t("egyptianStudents"), value: studentsPayload?.egyptian ?? 0, className: "egyptians" },
      { name: t("foreignStudents"), value: studentsPayload?.other ?? 0, className: "foreigners" },
    ],
    [studentsPayload, t]
  );

  const total = nationalityData.reduce((sum, item) => sum + item.value, 0);

  const todayPaymentsRaw = studentsPayload?.todayPayments;
  const todayPaymentsDisplay =
    todayPaymentsRaw == null || todayPaymentsRaw === ""
      ? 0
      : Number(todayPaymentsRaw);
  const todayPaymentsNumber = Number.isFinite(todayPaymentsDisplay)
    ? todayPaymentsDisplay
    : 0;

    if (isLoading) {
      return <DashboardSkeleton styles={styles} />;
    }

  return (
    <div className={styles.dashboardWrapper}>
      <h2 className={styles.pageTitle}>{t("pageTitle")+`${capitalizeFirst(name[0])}`}</h2>

      <div className={styles.counters}>
        <div className={styles.counterCard}>
          <p className={styles.counterNumber}>{coursesExamsPayload?.courses ?? 0}</p>
          <span>{t("coursesCount")}</span>
        </div>
        <div className={styles.counterCard}>
          <p className={styles.counterNumber}>{studentsPayload?.Trainees ?? 0}</p>
          <span>{t("traineesCount")}</span>
        </div>
        <div className={styles.counterCard}>
          <p className={styles.counterNumber}>{coursesExamsPayload?.completedExams ?? 0}</p>
          <span>{t("completedExams")}</span>
        </div>
        <div className={styles.counterCard}>
          <p className={styles.counterNumber}>{formatPaymentNumber(todayPaymentsNumber)}</p>
          <span>{t("todayPayments")}</span>
        </div>
      </div>

      <div className={styles.analyticsBox}>
        <h3 className={styles.sectionTitle}>{t("resultsStats")}</h3>

        <div className={styles.resultsRow}>
          <div className={`${styles.resultCard} ${styles.successCard}`}>
            <h4>{t("successfulStudents")}</h4>
            <h2>{successCount} {t("students")}</h2>
            <div className={styles.resultGrowth}>
              <ArrowUpCircle color="#22c55e" size={22} />
              <span>+{successRate}% {t("ofTotalResults")}</span>
            </div>
          </div>

          <div className={`${styles.resultCard} ${styles.failCard}`}>
            <h4>{t("failedStudents")}</h4>
            <h2>{failedCount} {t("students")}</h2>
            <div className={styles.resultGrowth}>
              <TrendingDown color="#ef4444" size={22} />
              <span>-{failRate}% {t("ofTotalResults")}</span>
            </div>
          </div>
        </div>

        <div className={styles.chartsRow}>
          {/* Performance Chart */}
          <div className={styles.chartContainerLarge}>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ddd" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="success"
                  stroke="#22c55e"
                  strokeWidth={3}
                  dot={{ r: 5 }}
                  name={t("successfulStudents")}
                />
                <Line
                  type="monotone"
                  dataKey="fail"
                  stroke="#ef4444"
                  strokeWidth={3}
                  dot={{ r: 5 }}
                  name={t("failedStudents")}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Nationality Pie Chart */}
          <div className={styles.chartContainerLarge}>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={nationalityData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="value"
                >
                  {nationalityData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      className={styles[entry.className]}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>

            <div className={styles.nationalityStats}>
              {nationalityData.map((item, index) => {
                const percentage = ((item.value / total) * 100).toFixed(1);
                return (
                  <div key={index} className={styles.nationalityItem}>
                    <span
                      className={`${styles.colorDot} ${styles[item.className]}`}
                    ></span>
                    <span>{item.name}: </span>
                    <strong>{percentage}%</strong>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
