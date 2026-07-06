import React, { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import DynamicFilters from "../../../../Components/Filters2";
import Table from "../../../../Components/Table/Table";
import Pagination from "../../../../Components/Paginator/Pagination";
import { API_BASE_URL, DEFUALT_FILTERS } from "../../../../Constants";
import { useDebounce } from "../../../../Hooks/useDebounce";
import styles from "./FinanceManagement.module.css";
import { useFetchData } from "../../../../Hooks/UseFetchData";
import SkeletonLoader from "../../../../Components/Skeleton/SkeletonLoader";
import { addOneDay, formatDateOnly, getLang, handleFileResponse, splitLang } from "../../../../Utils";
import { getExactTime } from './../../../../Components/Chat/FormatTimeAndDate';
import toast, { Toaster } from "react-hot-toast";
import axiosInstance from "../../../../Constants/axiosInstance";
import FormatSelectionModal from "../../../../Components/Reports_Modal";


export default function FinanceManagement() {
  const { t } = useTranslation("FinanceManagement");
  const [filterValues, setFilterValues] = useState(DEFUALT_FILTERS);
  const lang = getLang()
  const [formatModal, setFormatModal] = useState({ open: false});
  const [loadingDownload,setIsLoadingDownload]=useState(false)
  const debouncedFilters = useDebounce(filterValues, 300);

  const queryFilters = useMemo(() => {
          const cleaned = Object.fromEntries(
            Object.entries(debouncedFilters).filter(
              ([, v]) => v !== "" && v !== undefined
            )
          );
           if (cleaned["timestamp[lte]"]) {
                    cleaned["timestamp[lte]"] = addOneDay(cleaned["timestamp[lte]"]);
                  }
          return cleaned;
        }, [debouncedFilters]);

  const handleChange = (name, value) => {
    setFilterValues((prev) => ({ ...prev, [name]: value, page: 1 }));
  };

  const {data , isLoading}=useFetchData({
    baseUrl:`${API_BASE_URL}pay`,
    queryKey:["AllFees",queryFilters],
    params:queryFilters
  })
  console.log(data);
  
  

  const pageSize = Number(filterValues.limit) || 10;

  const filters = [
    {
      name: "limit",
      label: t("limit"),
      type: "select",
      options: [
        { value: "10", label: "10" },
        { value: "20", label: "20" },
        { value: "30", label: "30" },
        { value: "40", label: "40" },
        { value: "50", label: "50" },
      ],
      placeholder: t("select"),
    },
    { name: lang === 'ar' ? "Student.fullName[contains]":"Student.NameEn[contains]"
    , label: t("columns.name"), type: "text" },
    { name: "Product.courseName[contains]", label: t("columns.subjectName"), type: "text" },
    { name: "Student.nationalId[contains]", label: t("columns.nationalId"), type: "text" },
    { name: "timestamp[gte]", label: t("columns.startDate"), type: "date" },
    { name: "timestamp[lte]", label: t("columns.endDate"), type: "date" },
    {
      name: "status",
      label: t("columns.status"),
      type: "select",
      options: [
        { value: "PENDING", label: t("PENDING") },
        { value: "PAID", label: t("PAID") },
        { value: "FAILED", label: t("FAILED") },
      ],
      placeholder: t("select"),
    },
    {
      name: "currency.code[contains]",
      label: t("columns.currency"),
      type: "select",
      options: [
        { value: "EGP", label: t("EGP") },
        { value: "USD", label: t("USD") },
      ],
      placeholder: t("select"),
    },
  ];



  const columns = [
    { key: "name", label: t("columns.name"),
      render:row=>lang === 'ar' ? row.Student?.fullName:row.Student?.NameEn
     },
    {
          key: "subjectName",
          label: t("columns.subjectName"),
          render: row => {
            const item = row.Product ?? row.Service;
            if (!item) return "";
            const name = item.courseName ?? item.name;
            const split = splitLang(name);
            
            return lang === 'ar' 
              ? split.ar ?? name 
              : split.en ?? name;
          }
        },
    { key: "nationalId", label: t("columns.nationalId"),
      render:row=> row.Student?.nationalId
     },
    { key: "actualAmount", label: t("columns.actualAmount"),
      render:row=>row.actualAmount ?row.actualAmount + " " + row.currency?.code: '-'
     },
    { key: "amount", label: t("columns.amount"),
      render:row=> row.amount ?row.amount + " " + row.currency?.code: '-'
     },
    { key: "date", label: t("columns.date"),
      render:row=>formatDateOnly(row.timestamp)
     },
    { key: "time", label: t("columns.time"),
      render:row=>getExactTime(row.timestamp,lang) ?? '-'
     },
    { key: "status", label: t("columns.status"),
      render:row=><p className={`${row.status === "PAID" ? 'text-green-700': 'text-red-700'}`}>{t(row.status)}</p>
     },
  ];

  const handleDownload=async(type) => {
    setIsLoadingDownload(true)
    setFormatModal({ open: false });
    const downloadParams = {
      ...queryFilters,
      type,
    };    
    try {
      const res = await axiosInstance.get(`${API_BASE_URL}pay/export/pdfExcel`,{
        params: downloadParams,
        responseType: "blob",
      })
      handleFileResponse(res,"تقرير الماليات",false)
      toast.success(t("Sucess_Download"),{
        duration:2000,
        position:"top-center",
        style: { backgroundColor: "green", color: "white" }
      })
    } catch (error) {
      console.log(error);
      toast.error(t("Error_Download"),{
        duration:2000,
        position:"top-center",
        style: { backgroundColor: "green", color: "white" }
      })
    }finally{
      setIsLoadingDownload(false)
    }

  }

  return (
    <div className={styles.content}>
      <h1 className={styles.pageTitle}>{t("pageTitle")}</h1>

      <div className={styles.tableContainer}>
        <DynamicFilters
          filters={filters}
          values={filterValues}
          onChange={handleChange}
          setFilters={setFilterValues}
          showDownload={true}
          onDownload={() => setFormatModal({ open: true })}
          isLoading={loadingDownload}
        />

        {isLoading ? 
        <SkeletonLoader rows={pageSize}/>:
        <Table columns={columns} data={data?.data?.data || []} />
        }

        <Pagination
          total={data?.data?.pagination?.total || 0}
          currentPage={filterValues.page}
          setCurrentPage={(page) =>
            setFilterValues((prev) => ({ ...prev, page }))
          }
          pageSize={pageSize}
          setPageSize={(limit) =>
            setFilterValues((prev) => ({
              ...prev,
              limit,
              page: 1,
            }))
          }
          showPageSize={true}
        />
      </div>
      {formatModal.open && (
              <FormatSelectionModal
              open={formatModal.open}
              title={t("chooseFormat")}
              description={t("chooseFormatDesc")}
              onClose={() => setFormatModal({ open: false})}
              wordLabel="Excel"
              onPdfClick={() => handleDownload("pdf")}
              onWordClick={() => handleDownload("excel")}
            />
            )}
            <Toaster/>
    </div>
  );
}

