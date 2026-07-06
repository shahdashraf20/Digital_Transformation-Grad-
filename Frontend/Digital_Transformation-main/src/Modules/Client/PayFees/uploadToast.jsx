import React, { useState } from "react";
import toast from "react-hot-toast";
import styles from "./payFees.module.css";

export default function UploadConfirmToast({
  toastId,
  file,
  paymentId,
  tokenData,
  t,
  axiosInstance,
  setUploadedIds,
}) {
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("receipt", file);
      formData.append("userId", tokenData.id);
      formData.append("paymentId", paymentId);

      await axiosInstance.post("pay/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setUploadedIds((prev) => new Set([...prev, paymentId]));

      toast.dismiss(toastId);

      toast.success(t("confirm.success"), {
        position: "top-center",
        duration: 2000,
      });
    } catch (err) {
      console.error(err);

      toast.error(
        t("messages.updateError") || "حدث خطأ في التحديث",
        {
          position: "top-center",
          duration: 2000,
        }
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.confirmToast}>
      <div className={styles.confirmToastText}>
        <span>{t("confirm.title")}</span>
      </div>

      <div className={styles.confirmToastActions}>
        <button
          disabled={loading}
          className={styles.confirmYes}
          onClick={handleUpload}
        >
          {loading ? (
            <div className="animate-spin inline-block w-6 h-6 border-2 border-current border-t-transparent rounded-full" />
          ) : (
            t("confirm.yes")
          )}
        </button>

        <button
          disabled={loading}
          className={styles.confirmNo}
          onClick={() => toast.dismiss(toastId)}
        >
          {t("confirm.no")}
        </button>
      </div>
    </div>
  );
}