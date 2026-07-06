import {getLang, getToken, splitLang } from "../../../Utils";
import { useTranslation } from "react-i18next";
import { useMemo, useState } from "react";
import styles from "./ReceiptsTable.module.css";
import { API_BASE_URL, DEFUALT_FILTERS } from "../../../Constants";
import { useDebounce } from "../../../Hooks/useDebounce";
import { useFetchData } from "../../../Hooks/UseFetchData";
import DynamicFilters from "../../../Components/Filters2";
import SkeletonLoader from "../../../Components/Skeleton/SkeletonLoader";
import Table from "../../../Components/Table/Table";
import Pagination from "../../../Components/Paginator/Pagination";
import axiosInstance from "../../../Constants/axiosInstance";
import toast, { Toaster } from "react-hot-toast";


export default function ReceiptsTable() {
    const { t } = useTranslation("ServicesTable");
    const token = getToken();
    const [filterValues, setFilterValues] = useState(DEFUALT_FILTERS);
    const [loadingFetch, setLoadingFetch] = useState(false);
    const debouncedFilters = useDebounce(filterValues, 500);
    const lang = getLang()
    const queryFilters = useMemo(() => {
        const cleaned = Object.fromEntries(
            Object.entries(debouncedFilters).filter(
                ([, v]) => v !== "" && v !== undefined
            )
        );
        return cleaned;
    }, [debouncedFilters]);

    const { data, isLoading,refetch} = useFetchData({
        baseUrl: `${API_BASE_URL}SuperAdmin/Receipts`,
        queryKey: ["services", queryFilters],
        params: queryFilters,
        options: { keepPreviousData: true},
        token,
    });
    
    

    const handleChange = (name, value) => {
        setFilterValues((prev) => ({ ...prev, [name]: value, page: 1 }));
    };

    const columns = [
        {
            key: "name",
            label: t("services.arabicName"),
            render: (row) =>row.receiptName
        },
        {
            key: "description",
            label: t("services.totalAmount"),
            render: (row) =>row.totalAmount
        },
        {
            key: "pricingForEgyptians",
            label: t("services.currency"),
            render:row=> row.currency
        },
    ];

    const filters = [
        {
            name: "limit",
            label: t("services.limit"),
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
        {
            name: "receiptName[contains]",
            grow: true,
            label: t("services.arabicName"),
            type: "text",
        },
    ];
    const pageSize = filterValues.limit;

    const test =async() => {
        setLoadingFetch(true)
      try {
        const res = await axiosInstance.get(`${API_BASE_URL}pay/pay/fetch`,
        )
        toast.success(lang === 'ar' ? splitLang(res.data?.data?.message).ar : splitLang(res.data?.data?.message).en, {
            position: "top-center",
            style: { backgroundColor: "green", color: "white" },
            duration: 2000,
          });
        await refetch()
        
      } catch (error) {
        console.log(error);
        toast.error(t("ErrorFetch"), {
            position: "top-center",
            style: { backgroundColor: "red", color: "white" },
            duration: 4000,
          });
      }finally{
        setLoadingFetch(false)
      }
    }


    return (
        <div className={styles.content}>
            <h1 className={styles.pageTitle}>{t("pageTitle2")}</h1>
            <p className={styles.pageSubtitle}>{t("receiptsSubtitle")}</p>
             <div className={styles.fetchBtnWrapper}>
                <button
                    type="button"
                    className={styles.fetchBtn}
                    onClick={test}
                    disabled={loadingFetch}
                >
                {loadingFetch ?<div className="animate-spin inline-block w-6 h-6 border-2 border-current border-t-transparent rounded-full" /> : t("fetchData")}
                </button>
            </div>  
            <div className={styles.tableContainer}>
                <div className={styles.filtersRow}>
                    <div className={styles.filtersWrapper}>
                        <DynamicFilters
                            filters={filters}
                            values={filterValues}
                            onChange={handleChange}
                            setFilters={setFilterValues}
                        />
                    </div>
                </div>
                {isLoading ? (
                    <SkeletonLoader rows={pageSize} />
                ) : (
                    <>
                        <Table
                            columns={columns}
                            data={data?.data?.data || []}
                            currentPage={filterValues.page}
                            pageSize={pageSize}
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
            <Toaster />
        </div>
    );
}
