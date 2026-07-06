import { getLang } from "../../../../Utils";

const lang = getLang()
export const ReportColumns = [
    {
      key: "fullName",
      label: lang === "ar" ? "الاسم بالكامل" : "Full Name",
    },
    {
      key: "nationalId",
      label: lang === "ar" ? "الرقم القومي" : "National ID",
    },
    {
      key: "status",
      label: lang === "ar" ? "الحالة" : "Status",
    },
    {
      key: "product",
      label: lang === "ar" ? "نوع الدورة المسجلة" : "Product Type",
    },
    {
      key: "email",
      label: lang === "ar" ? "البريد الإلكتروني" : "Email",
    },
    {
      key: "college",
      label: lang === "ar" ? "الكلية" : "College",
    },
    {
      key: "mobile",
      label: lang === "ar" ? "رقم الهاتف" : "Mobile",
    },
    {
      key: "university",
      label: lang === "ar" ? "الجامعة" : "University",
    },
    {
      key: "createdAt",
      label: lang === "ar" ? "تاريخ الإنشاء" : "Created At",
    },
  ];
  
  export const defaultColumns = [
    "college",
    "email",
    "mobile",
    "fullName",
  ];