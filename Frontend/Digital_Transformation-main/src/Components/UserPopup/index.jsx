import styles from "../../Modules/Admin/Manage-users/User-Details/UserDetails.module.css";

const SelectionPopup = ({
  show,
  lang,
  title,
  subtitle,
  items = [],

  // Configure item fields
  idField = "id",
  labelField = "label",
  receiptField = "receiptUrl",

  // Selection
  selectionType = "checkbox",

  // Checkbox
  selectedValues = {},
  onCheckboxChange,

  // Radio
  selectedValue,
  onRadioChange,

  // Receipt
  onViewReceipt,

  // Actions
  confirmDisabled,
  loading,
  onConfirm,
  onCancel,

  t,
}) => {
  if (!show) return null;

  const isRadio = selectionType === "radio";

  const popupClasses = isRadio
    ? {
        overlay: styles.paymentOverlay,
        popup: styles.paymentPopup,
        popupRtl: styles.paymentPopupRtl,
        popupLtr: styles.paymentPopupLtr,
        header: styles.paymentHeader,
        title: styles.paymentTitle,
        subtitle: styles.paymentSubtitle,
        options: "",
        option: "flex w-full justify-between p-2.5",
        optionLeft: styles.eventOptionLeft,
        actions: styles.paymentActions,
      }
    : {
        overlay: styles.paymentOverlay,
        popup: styles.paymentPopup,
        popupRtl: styles.paymentPopupRtl,
        popupLtr: styles.paymentPopupLtr,
        header: styles.paymentHeader,
        title: styles.paymentTitle,
        subtitle: styles.paymentSubtitle,
        options: styles.paymentOptions,
        option: styles.paymentOption,
        optionLeft: styles.paymentOptionLeft,
        actions: styles.paymentActions,
      };

  return (
    <div className={popupClasses.overlay}>
      <div
        className={`${popupClasses.popup} ${
          lang === "ar"
            ? popupClasses.popupRtl
            : popupClasses.popupLtr
        }`}
      >
        <div className={popupClasses.header}>
          <h3 className={popupClasses.title}>{title}</h3>

          <p className={popupClasses.subtitle}>
            {subtitle}
          </p>
        </div>

        <div className={popupClasses.options}>
          {items.map((item) => {
            const id = item[idField];
            const label = item[labelField];
            const receiptUrl = item[receiptField];

            return (
              <div
                key={id}
                className={popupClasses.option}
              >
                <div className={popupClasses.optionLeft}>
                  <span>{label}</span>

                  {!isRadio && (
                    <button
                      type="button"
                      className={
                        receiptUrl
                          ? styles.btnViewReceipt
                          : styles.btnViewReceiptDisabled
                      }
                      disabled={!receiptUrl}
                      onClick={() =>
                        receiptUrl &&
                        onViewReceipt &&
                        onViewReceipt(receiptUrl)
                      }
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle
                          cx="12"
                          cy="12"
                          r="3"
                        />
                      </svg>

                      {receiptUrl
                        ? t("paymentPopup.viewReceipt")
                        : t("paymentPopup.noReceipt")}
                    </button>
                  )}
                </div>

                {isRadio ? (
                  <input
                    type="radio"
                    name="selectedEvent"
                    className={styles.radioInput}
                    checked={selectedValue === id}
                    onChange={() =>
                      onRadioChange &&
                      onRadioChange(id,item.type)
                    }
                  />
                ) : (
                  <input
                    type="checkbox"
                    checked={!!selectedValues[id]}
                    onChange={() =>
                      onCheckboxChange &&
                      onCheckboxChange(id)
                    }
                  />
                )}
              </div>
            );
          })}
        </div>

        <div className={popupClasses.actions}>
          <button
            className={styles.btnPrimary}
            disabled={confirmDisabled || loading}
            onClick={onConfirm}
          >
            {loading ? (
              <div className="animate-spin inline-block w-6 h-6 border-2 border-current border-t-transparent rounded-full" />
            ) : (
              t("paymentPopup.confirm")
            )}
          </button>

          <button
            className={styles.btnCancel}
            onClick={onCancel}
          >
            {t("cancel")}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SelectionPopup;