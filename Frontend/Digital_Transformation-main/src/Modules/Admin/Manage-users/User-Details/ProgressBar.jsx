import React, { useMemo } from "react";
import styles from "./ProgressBar.module.css";
import { useTranslation } from "react-i18next";

const ProgressBar = ({ currentStatus, userData }) => {
  const { t } = useTranslation("progress");
  const courseName = userData?.User?.Payments?.[0]?.Product?.courseName || "";

  const stages = useMemo(() => {
    const baseStages = [
      { id: 1, label: t("progressBar.registered"), status: "registered" },
      { id: 2, label: t("progressBar.paid"), status: "paid" },
      { id: 3, label: t("progressBar.reservedTraining"), status: "reserved Training" },
      { id: 4, label: t("progressBar.fininshTraining"), status: "Finish Training" },
      { id: 5, label: t("progressBar.reservedExam"), status: currentStatus === "failed" ?"failed": "reserved Exam" },
      { id: 6, label: t("progressBar.completed"), status: "succeeded" },
    ];

    if (courseName.includes("Exam+Study_Material | امتحان + مادة علمية")) {
      return baseStages.filter(stage => stage.status !== "reserved Training" && stage.status !== "Finish Training");
    }

    return baseStages;
  }, [t, courseName,currentStatus]);

  const currentStage = useMemo(() => {
    const statusMap = {
      pending: 1,
      approved: 1,
  
      PAID: 2,
  
      "reserved Training": 3,
      "Finish Training":4,
  
      "reserved Exam": 5,
      failed: 5,
  
      succeeded: 6,
    };
  
    let stage = statusMap[userData?.status || currentStatus] || 1;

    return stage;
  }, [userData, currentStatus]);

  return (
    <div className={styles.progressBarContainer}>
      <div className={styles.progressBar}>
        {stages.map((stage, index) => {
          const isActive = stage.id <= currentStage;
          const isCompleted = stage.id < currentStage;
          const isCurrent = stage.id === currentStage;

          return (
            <div
              key={stage.id}
              className={`${styles.stageWrapper} ${
                isCompleted ? styles.completedWrapper : ""
              }`}
            >
              <div className={styles.stageItem}>
                <div
                  className={`${styles.stageCircle} ${
                    isActive ? styles.active : ""
                  } ${isCurrent ? styles.current : ""}`}
                >
                  {isCompleted ? <i className="fas fa-check"></i> : <span>{stage.id}</span>}
                </div>

                <span
                  className={`${styles.stageLabel} ${
                    isActive ? styles.activeLabel : ""
                  }`}
                >
                  {stage.label}
                </span>
              </div>

              {index < stages.length - 1 && (
                <div
                  className={`${styles.stageLine} ${
                    stage.id < currentStage ? styles.activeLine : ""
                  }`}
                ></div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProgressBar;