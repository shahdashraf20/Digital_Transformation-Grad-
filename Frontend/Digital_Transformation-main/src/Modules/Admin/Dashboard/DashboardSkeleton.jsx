const DashboardSkeleton = ({ styles }) => {
    return (
      <div className={styles.dashboardWrapper}>
        
        {/* Title */}
        <div className={`${styles.skeleton} ${styles.skeletonTitle}`} />
  
        {/* Counters */}
        <div className={styles.counters}>
          {[1, 2, 3, 4].map((_, i) => (
            <div key={i} className={styles.counterCard}>
              <div className={`${styles.skeleton} ${styles.skeletonNumber}`} />
              <div
                className={`${styles.skeleton} ${styles.skeletonText}`}
                style={{ width: `${90 + i * 10}px` }}
              />
            </div>
          ))}
        </div>
  
        {/* Analytics */}
        <div className={styles.analyticsBox}>
          
          {/* Section title */}
          <div className={`${styles.skeleton} ${styles.skeletonTitle}`} />
  
          {/* Result cards */}
          <div className={styles.resultsRow}>
            {[1, 2].map((_, i) => (
              <div key={i} className={styles.resultCard}>
                <div className={`${styles.skeleton} ${styles.skeletonText}`} />
                <div
                  className={`${styles.skeleton} ${styles.skeletonNumber}`}
                  style={{ marginTop: "10px" }}
                />
                <div
                  className={`${styles.skeleton} ${styles.skeletonText}`}
                  style={{ marginTop: "10px", width: "80px" }}
                />
              </div>
            ))}
          </div>
  
          {/* Charts */}
          <div className={styles.chartsRow}>
            <div className={`${styles.skeleton} ${styles.skeletonChart}`} />
            <div className={`${styles.skeleton} ${styles.skeletonChart}`} />
          </div>
  
        </div>
      </div>
    );
  };

  export default DashboardSkeleton