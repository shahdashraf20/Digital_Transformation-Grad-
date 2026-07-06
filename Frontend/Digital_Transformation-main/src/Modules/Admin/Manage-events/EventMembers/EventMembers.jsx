import React, { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate, useParams } from "react-router";
import { useDebounce } from "../../../../Hooks/useDebounce";
import { useFetchData } from "../../../../Hooks/UseFetchData";
import DynamicFilters from "../../../../Components/Filters2";
import Pagination from "../../../../Components/Paginator/Pagination";
import SkeletonLoader from "../../../../Components/Skeleton/SkeletonLoader";
import Table from "../../../../Components/Table/Table";
import {
  CollageSearch,
  uniSearch,
} from "../../Manage-rejected-users/StudentsTable/SearchOptions";
import {
  Decode_Token,
  getLang,
  getToken,
  handleFileResponse,
  splitLang,
} from "../../../../Utils";
import { API_BASE_URL, DEFUALT_FILTERS } from "../../../../Constants";
import styles from "./EventMembers.module.css";
import FormatSelectionModal from "../../../../Components/Reports_Modal";
import axiosInstance from "../../../../Constants/axiosInstance";
import toast, { Toaster } from "react-hot-toast";

export default function EventMembers() {
  const { t } = useTranslation("AllUsers");
  const token = getToken();
  const {id} =useParams()  
  const location =useLocation()
  const type =location.state?.type
  const navigate = useNavigate();
  const tokenData=Decode_Token()
  const role =tokenData.role.toLowerCase()
  const lang = getLang();
  const [formatModal, setFormatModal] = useState({ open: false});
  const [loadingDownload,setIsLoadingDownload]=useState(false)
  const [filterValues, setFilterValues] = useState(DEFUALT_FILTERS);
  const debouncedFilters = useDebounce(filterValues, 500);

  const queryFilters = useMemo(() => {
    const cleaned = Object.fromEntries(
      Object.entries(debouncedFilters).filter(
        ([, v]) => v !== "" && v !== undefined
      )
    );
    return cleaned;
  }, [debouncedFilters]);


  const Back=() => {
      
      if(type=="exam")
        {
        navigate(`/${role}/exam-details/${id}`)
    }
    else {
        navigate(`/${role}/training-details/${id}`)
    }
}


  const { data, isLoading } = useFetchData({
    baseUrl: `${API_BASE_URL}admin/usersManagment/${id}/users`,
    queryKey: ["ApprovedUsers", queryFilters],
    params: queryFilters,
    token,
    options: { keepPreviousData: true },
  });
  

  const { data: universities } = useFetchData({
    baseUrl: `${API_BASE_URL}universities`,
    queryKey: ["unis"],
    params: { limit: 100 },
  });

  const { data: colleges } = useFetchData({
    baseUrl: `${API_BASE_URL}colleges`,
    queryKey: ["colls"],
    params: { limit: 100 },
  });

  const pageSize = filterValues.limit;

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
    { name: "fullName[contains]", label: t("table.fullName"), type: "text" },
    { name: "nationalId[contains]", label: t("table.nationalId"), type: "text" },
    {
      name: "university[contains]",
      label: t("table.university"),
      type: "select",
      options: uniSearch(universities),
      placeholder: t("select"),
    },
    {
      name: "college[contains]",
      label: t("table.college"),
      type: "select",
      options: CollageSearch(colleges),
      placeholder: t("select"),
    },
  ];

  const handleChange = (name, value) => {
    setFilterValues((prev) => ({ ...prev, [name]: value ,page:1}));
  };

  const columns = [
    { key: lang === "ar" ? "fullName" : "NameEn", label: t("table.fullName") },
    { key: "nationalId", label: t("table.nationalId") },
    {key:"mobile",label:t("table.mobile")},
    {
      key: "university",
      label: t("table.university"),
      render: (row) =>
        lang === "ar"
          ? splitLang(row.university).ar ?? row.university
          : splitLang(row.university).en ?? row.university,
    },
    {
      key: "college",
      label: t("table.college"),
      render: (row) =>
        lang === "ar"
          ? splitLang(row.college).ar ?? row.college
          : splitLang(row.college).en ?? row.college,
    },
    { key: "department", label: t("table.department") },
  ];

  const handleRowClick = (student) => {
    navigate(`/${role}/edit-user`, { state: { student } });
  };
  const handleDownload=async(type) => {
    setIsLoadingDownload(true)
    setFormatModal({ open: false });
    const downloadParams = {
      ...queryFilters,
      type,
    };    
    
    try {
      const res = await axiosInstance.get(`${API_BASE_URL}admin/usersManagment/export/pdfExcel`,{
        params: downloadParams,
        responseType: "blob",
      })
      handleFileResponse(res,"تقرير الباحثين",false)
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
      <div className={styles.headerActions}>
              <button
                type="button"
                className={styles.backBtn}
                onClick={Back}
              >
                <i
                  className={
                    lang === "ar"
                      ? "fa-solid fa-arrow-right"
                      : "fa-solid fa-arrow-left"
                  }
                ></i>
                <span className={styles.backBtnText}>
                  {lang === "ar"
                    ? "العودة لتفاصيل الفاعلية"
                    : "Back to Event Details"}
                </span>
              </button>
            </div>
            <div className={styles.header}>
              <h1 className={styles.pageTitle}>{t("pageTitle2")}</h1>
            </div>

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

        {isLoading ? (
          <SkeletonLoader rows={pageSize} />
        ) : (
          <>
            <Table
              columns={columns}
              data={data?.data?.data || []}
              currentPage={filterValues.page}
              pageSize={pageSize}
              onRowClicked={handleRowClick}
            />

            <Pagination
              total={data?.data?.pagination?.total || 0}
              currentPage={filterValues.page}
              setCurrentPage={(page) =>
              setFilterValues((prev) => ({ ...prev, page }))
              }
              pageSize={filterValues.limit}
            />
          </>
        )}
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