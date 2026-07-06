import React, { useEffect, useState } from "react";
import styles from "./index.module.css";

export default function ColumnSelectionModal({
  open,
  title,
  description,
  columns,
  defaultSelected = [],
  onClose,
  onConfirm,
  t,
}) {
  const [selectedColumns, setSelectedColumns] = useState(new Set());

  useEffect(() => {
    if (open) {
      setSelectedColumns(new Set(defaultSelected));
    }
  }, [open, defaultSelected]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose?.();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const toggleColumn = (key) => {
    const updated = new Set(selectedColumns);

    if (updated.has(key)) {
      updated.delete(key);
    } else {
      updated.add(key);
    }

    setSelectedColumns(updated);
  };

  const allSelected =
    columns.length > 0 && selectedColumns.size === columns.length;

  const toggleAll = () => {
    if (allSelected) {
      setSelectedColumns(new Set());
    } else {
      setSelectedColumns(new Set(columns.map((c) => c.key)));
    }
  };

  return (
    <div className={styles.modal} onClick={onClose}>
      <div className={styles.modalDialog} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHead}>
          <h2 className={styles.modalTitle}>{title}</h2>

          <button
            className={styles.modalClose}
            onClick={onClose}
            type="button"
            aria-label={t("common.close")}
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div className={styles.modalBody}>
          <p className={styles.modalDesc}>{description}</p>

          <label className={`${styles.checkboxRow} justify-center`}>
            <input type="checkbox" checked={allSelected} onChange={toggleAll} />

            <span>{t("common.selectAll")}</span>
          </label>

          <div className={styles.columnsContainer}>
            {columns.map((column) => (
              <label
                key={column.key}
                className={`${styles.checkboxRow} justify-between`}
              >
                <span>{column.label}</span>

                <input
                  type="checkbox"
                  checked={selectedColumns.has(column.key)}
                  onChange={() => toggleColumn(column.key)}
                />
              </label>
            ))}
          </div>
        </div>

        <div className={styles.modalFooter}>
          <button type="button" className={styles.cancelBtn} onClick={onClose}>
            {t("common.cancel")}
          </button>

          <button
            type="button"
            disabled={!selectedColumns.size}
            className={styles.downloadBtn}
            onClick={() => onConfirm(Array.from(selectedColumns))}
          >
            {t("common.export")}
          </button>
        </div>
      </div>
    </div>
  );
}
