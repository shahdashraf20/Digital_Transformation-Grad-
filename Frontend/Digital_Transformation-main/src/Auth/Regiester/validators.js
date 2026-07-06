import { getLang } from "../../Utils";

export const arabicRegex = /^[\u0600-\u06FF\s.,\-_'"()&+]+$/;
export const englishRegex = /^[A-Za-z\s.,\-_'"()&+]+$/;
export const idRegex = /^\d{14}$/;


const isValidEgyptianNationalId = (id) => {
  if (!/^\d{14}$/.test(id)) return false;

  // Century
  const century = id[0];
  if (century !== "2" && century !== "3") return false;

  // Date
  const year = parseInt(id.substring(1, 3), 10);
  const month = parseInt(id.substring(3, 5), 10);
  const day = parseInt(id.substring(5, 7), 10);

  const fullYear = century === "2" ? 1900 + year : 2000 + year;

  const date = new Date(fullYear, month - 1, day);

  if (
    date.getFullYear() !== fullYear ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return false;
  }

  // Governorate codes
  const governorateCode = id.substring(7, 9);

  const validGovernorates = [
    "01", "02", "03", "04",
    "11", "12", "13", "14", "15",
    "16", "17", "18", "19",
    "21", "22", "23", "24", "25",
    "26", "27", "28", "29",
    "31", "32", "33", "34", "35",
    "88"
  ];

  if (!validGovernorates.includes(governorateCode)) {
    return false;
  }

  return true;
};

export const validateField = (name, value, t, nationality,password) => {
    const lang=getLang()
    let error = "";
    const isEmpty = !value || /^\s+$/.test(value);
    switch (name) {
        case "name_ar":
          if (isEmpty) {
            error = t("errors.required");
          } else if (!/^[\u0600-\u06FF\s]+$/.test(value)) {
            error = t("errors.arabic_only");
          } else {
            const names = value.trim().split(/\s+/);
            if (names.length < 3) {
              error = t("errors.min_3_names");
            } else if (names.length > 4) {
              error = t("errors.max_4_names");
            }
          }
          break;
        case "name_En":
          if (isEmpty) {
            error = t("errors.required");
          } else if (!/^[A-Za-z\s]+$/.test(value)) {
            error = t("errors.english_only");
          } else {
            const names = value.trim().split(/\s+/);
            if (names.length < 3) {
              error = t("errors.min_3_names");
            } else if (names.length > 4) {
              error = t("errors.max_4_names");
            }
          }
          break;
  
          case "national_id":
            if (isEmpty) {
              error = t("errors.required");
            } else if (
              nationality === "Egyptian | مصري" &&
              !isValidEgyptianNationalId(value)
            ) {
              error = t("errors.invalid_id");
            }
            break;
  
      case "nationalIdImage":
        if (isEmpty) error = t("errors.required");
        break;
      case "id_image_back":
        if (nationality === "Egyptian | مصري" && isEmpty) error = t("errors.required");
        break;
      case "nationality":
        if (isEmpty) error = t("errors.required");
        break;
        case "university":
        if (isEmpty) error = t("errors.required");
        break
        case "faculty":
        if (isEmpty) error = t("errors.required");
        break
        case "type":
        if (isEmpty) error = t("errors.required");
        break
        case "department":
          if (isEmpty) {
            error = t("errors.required");
          } else if (!englishRegex.test(value) && lang !== "ar") {
            error = t("errors.english_only");
          } else if (!arabicRegex.test(value) && lang === "ar") {
            error = t("errors.arabic_only");
          } else {
            const names = value.trim().split(/\s+/);

            if (names.length > 3) {
              error = t("errors.max_3_names");
            }
          }
          break;
        case "StudyLan":
        if (isEmpty) error = t("errors.required");
        break
        case "ProductId":
        if (isEmpty) error = t("errors.required");
        break
        case "Mobile":
       {
        if (isEmpty) error = t("errors.required");
        const regex = /^\+?\d*$/;
         if (!regex.test(value))
        {
            error=t("Mobile.not_mobile")
        }
       
       }
        break
        case "password":
            if (!value || /^\s+$/.test(value)) {
                error = t("passwordReq");
              } else if (value.length < 8) {
                error = t("passwordLen")
              } else if (!/[A-Z]/.test(value)) {
                error = t("passwordUpper");
              } else if (!/[!@#$%^&*(),.?":{}|<>]/.test(value)) {
                error = t("passwordSpecial");
              }else if(!/[a-z]/.test(value)){
                error = t("passwordLower");
              }
              break
            case "confirmPassword":
            if (!value || /^\s+$/.test(value)) {
            error = t("confirmPassReq");
            }
            else if (value !== password) {
                error = t("passwordMatch");
            }
            break
      default:
        break;
    }
    return error;
  };
  export const validateStep1 = (formValues,t,setErrors,) => {
    const fields = ["name_ar", "name_En", "nationality", "national_id", "nationalIdImage"];
    if (formValues.nationality === "Egyptian | مصري") fields.push("id_image_back");
    let isValid = true;
    fields.forEach((f) => {
      const err = validateField(f, formValues[f], t,formValues.nationality);
      setErrors((prev) => ({ ...prev, [f]: err }));
      if (err) isValid = false;
    });
    return isValid;
  };
  export const validateStep2=(formValues,t,setErrors) => {
    const fields = ["university","faculty"];
    let isValid = true;
    fields.forEach((f) => {
      const err = validateField(f, formValues[f], t,formValues.nationality);
      setErrors((prev) => ({ ...prev, [f]: err }));
      if (err) isValid = false;
    });
    return isValid;
  }
  export const validateStep3=(formValues,t,setErrors) => {
    const fields = ["type","StudyLan","training_type","department"];
    let isValid = true;
    fields.forEach((f) => {
      const err = validateField(f, formValues[f], t,formValues.nationality);
      setErrors((prev) => ({ ...prev, [f]: err }));
      if (err) isValid = false;
    });
    return isValid;
  }
  export const validateStep4=(formValues,t,setErrors) => {
    const fields = ["password","confirmPassword","Mobile"];
    let isValid = true;
    fields.forEach((f) => {
      const err = validateField(f, formValues[f], t,formValues.nationality,formValues.password);
      setErrors((prev) => ({ ...prev, [f]: err }));
      if (err) isValid = false;
    });
    return isValid;
  }