import { NavLink } from "react-router-dom";
import { HiHome } from "react-icons/hi2";
import { IoGift } from "react-icons/io5";
import { FaMoneyBillTransfer } from "react-icons/fa6";
import { FaHistory } from "react-icons/fa";
import { FaNewspaper } from "react-icons/fa6";
import { GiHamburgerMenu } from "react-icons/gi";

function Sidebar() {
  return (
    <div className="border-primary flex flex-col justify-baseline gap-48 border-r pt-3.5 pr-20 pl-25">
      <header>
        <li className="list-none">
          <GiHamburgerMenu className="text-secondary text-3xl" />
        </li>
      </header>

      <ul className="flex flex-col gap-4">
        {/* <li>
          <NavLink
            to="dashboard"
            className={({ isActive }) =>
              `nav-link ${isActive && "bg-primary text-light"}`
            }
          >
            <HiHome
              className={({ isActive }) =>
                `text-amber-200 ${isActive && "text-light"}`
              }
            />
            <span className="">Home</span>
          </NavLink>
        </li> */}

        {/* <li>
          <NavLink
            to="services"
            className={({ isActive }) =>
              `nav-link ${isActive && "bg-primary text-light"}`
            }
          >
            <FaMoneyBillTransfer
              className={({ isActive }) => `${isActive && "text-light"}`}
            />
            <span>Services</span>
          </NavLink>
        </li>

        <li>
          <NavLink
            to="gifts"
            className={({ isActive }) =>
              `nav-link ${isActive && "bg-primary text-light"}`
            }
          >
            <IoGift
              className={({ isActive }) =>
                `text-secondary ${isActive && "text-light"}`
              }
            />
            <span>Gifts</span>
          </NavLink>
        </li>

        <li>
          <NavLink
            to="transactions"
            className={({ isActive }) =>
              `nav-link ${isActive && "bg-primary text-light"}`
            }
          >
            <FaHistory
              className={({ isActive }) =>
                `text-secondary ${isActive && "text-light"}`
              }
            />
            <span>Transactions</span>
          </NavLink>
        </li>

        <li>
          <NavLink
            to="more"
            className={({ isActive }) =>
              `nav-link ${isActive && "bg-primary text-light"}`
            }
          >
            <FaNewspaper
              className={({ isActive }) =>
                `text-secondary ${isActive && "text-light"}`
              }
            />
            <span>More</span>
          </NavLink>
        </li> */}
      </ul>
    </div>
  );
}

export default Sidebar;
