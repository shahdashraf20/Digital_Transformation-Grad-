import SidebarDropdownRow from "./SidebarDropdownRow";
import styles from "../Sidebar.module.css";
import { Link } from "react-router";
import { FaComments } from "react-icons/fa";
import HasPermission from "../../Components/Permissions/HasPermission";
const BASE = "/admin";

export default function SidebarAdminMenu({
  t,
  isOpen,
  onClose,
  sendDataToParent,
  openDropdowns,
  handleDropdownToggle,
  handleItemClick,
  chat,
  onChatClick,
  shouldShowChatBadge
}) {
  return (
    <>
    <SidebarDropdownRow
      basePath={BASE}
      t={t}
      isOpen={isOpen}
      onClose={onClose}
      sendDataToParent={sendDataToParent}
      openDropdowns={openDropdowns}
      handleDropdownToggle={handleDropdownToggle}
      handleItemClick={handleItemClick}
      options={{
        showDashboard: true,
        dashboardPath: `${BASE}/dashboard`,
        showProfile: true,
        profilePath: `${BASE}/profile`,
        showCertificate: true,
        certificatePath: `${BASE}/statement-requests`,
      }}
    />
    <HasPermission permission={"ATTACH_ADMIN_TO_CHAT"}>
    <li>
        <Link
          to="admin/chats"
          onClick={onChatClick}
          className={styles.navItem}
          data-tooltip={t("chat")}
        >
          <FaComments className={styles.icon} size={23} />
          {isOpen && <span>{t("chat")}</span>}
          {chat > 0 && shouldShowChatBadge() && (
            <span className="absolute w-5 h-5 bg-[#b38e19] rounded-full flex items-center justify-center text-white text-xs animate-pulse">
              {chat}
            </span>
          )}
        </Link>
      </li>
    </HasPermission>
    </>
  );
}
