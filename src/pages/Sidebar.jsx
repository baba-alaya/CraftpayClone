import { NavLink } from "react-router-dom";
import { HiHome } from "react-icons/hi2";
import { IoGift } from "react-icons/io5";
import { FaMoneyBillTransfer } from "react-icons/fa6";
import { FaHistory } from "react-icons/fa";
import { FaNewspaper } from "react-icons/fa6";
import { GiHamburgerMenu } from "react-icons/gi";

const links = [
  { label: "Home", icon: HiHome, to: "dashboard" },
  { label: "Servies", icon: FaMoneyBillTransfer, to: "services" },
  { label: "Gifts", icon: IoGift, to: "gifts" },
  { label: "Transactions", icon: FaHistory, to: "transactions" },
  { label: "More", icon: FaNewspaper, to: "more" },
];

function Sidebar({ SidebarCollapseLogic }) {
  const { handleSidebarCollapse, openSidebar } = SidebarCollapseLogic;

  function handleClick() {
    handleSidebarCollapse();
  }

  return (
    <div className="flex flex-col justify-baseline gap-4">
      <header onClick={handleClick}>
        <li className="list-none">
          <GiHamburgerMenu className="text-secondary text-3xl" />
        </li>
      </header>

      <ul className="flex flex-col gap-4">
        {links.map((link, index) => {
          return (
            <NavLink
              key={index}
              to={link.to}
              className="flex items-center gap-3"
            >
              {({ isActive }) => (
                <>
                  {/* Icon */}
                  <link.icon
                    className={`text-2xl ${isActive ? "text-blue-500" : "text-gray-500"}`}
                  />

                  {/* Label */}
                  {openSidebar && (
                    <span
                      className={`${isActive ? "text-green-500" : "text-gray-700"}`}
                    >
                      {link.label}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </ul>
    </div>
  );
}

export default Sidebar;
