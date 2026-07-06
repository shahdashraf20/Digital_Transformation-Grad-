function UserDetailsSkeleton({ styles }) {
    return (
      <div className={styles.pageUserDetails}>
        <div className={styles.mainContent}>
          
          {/* Header */}
          <div className={styles.contentHeader}>
            <div className="skeleton" style={{ height: 28, width: "300px", margin: "auto" }} />
          </div>
  
          {/* ✅ Progress Bar (same container) */}
          <div style={{ marginBottom: "20px" }}>
            <div className="skeleton" style={{ height: 50, borderRadius: "12px" }} />
          </div>
  
          <div className={styles.userDetailsContainer}>
  
            {/* ✅ Section Navigation (same buttons layout) */}
            <div className={styles.sectionNavigation}>
              {[1,2,3].map((_, i) => (
                <button key={i} className={styles.navBtn}>
                  <div className="skeleton" style={{ width: 16, height: 16, borderRadius: "50%" }} />
                  <div className="skeleton" style={{ width: 80, height: 16 }} />
                </button>
              ))}
            </div>
  
            {/* ✅ Section Card */}
            <div className={`${styles.userInfoCard} ${styles.sectionContent}`}>
              
              <div className={styles.sectionHeader}>
                <div className="skeleton" style={{ height: 22, width: 200 }} />
                <div className="skeleton" style={{ height: 14, width: 300, marginTop: 6 }} />
              </div>
  
              {/* ✅ SAME GRID */}
              <div className={styles.userDataGrid}>
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className={styles.dataItem}>
                    
                    {/* label */}
                    <div className="skeleton" style={{ height: 14, width: "40%", marginBottom: 6 }} />
                    
                    {/* value box (IMPORTANT same height as .dataValue) */}
                    <div
                      className="skeleton"
                      style={{
                        height: 40,
                        borderRadius: 8,
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
  
            {/* ✅ ACTION BUTTONS (EXACT FLEX STRUCTURE) */}
            <div className={styles.actionButtons}>
              
              <button className={styles.btnSecondary}>
                <div className="skeleton" style={{ width: 80, height: 16 }} />
              </button>
  
              <button className={styles.btnSecondary}>
                <div className="skeleton" style={{ width: 100, height: 16 }} />
              </button>
  
              <button className={styles.btnPrimary}>
                <div className="skeleton" style={{ width: 110, height: 16 }} />
              </button>
  
              <button className={styles.btnDanger}>
                <div className="skeleton" style={{ width: 90, height: 16 }} />
              </button>
  
            </div>
          </div>
        </div>
      </div>
    );
  }
  export default UserDetailsSkeleton