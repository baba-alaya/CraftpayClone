import { FaBell } from "react-icons/fa";

function Navbar() {
  return (
    <div className="flex items-center justify-between">
      <div>
        <img className="w-30" src="/craftPayLogo.svg" alt="" />
      </div>
      <div className="flex items-center gap-4">
        <div>
          <FaBell className="text-secondary cursor-pointer text-2xl" />
        </div>
        <div>
          <img className="w-8" src="/avatar.svg" alt="" />
        </div>
      </div>
    </div>
  );
}

export default Navbar;
