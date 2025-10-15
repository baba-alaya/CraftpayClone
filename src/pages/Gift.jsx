function Gift() {
  return (
    <div>
      gift
      <li>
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
    </div>
  );
}

export default Gift;
