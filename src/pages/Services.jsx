import History from "../ui/History";

import { FaPhone } from "react-icons/fa6";
import { FaWifi } from "react-icons/fa6";
import { FaPlugCircleBolt } from "react-icons/fa6";
import { MdConnectedTv } from "react-icons/md";
import { RiCoupon3Fill } from "react-icons/ri";
import ServiceCard from "../ui/ServiceCard";
function Services() {
  const services = [
    { label: "Airtime", Icon: FaPhone, to: "airtime", availabe: true },
    { label: "Internet", Icon: FaWifi, to: "/internet", availabe: true },
    {
      label: "Electricity",
      Icon: FaPlugCircleBolt,
      to: "/electricity",
      availabe: true,
    },
    { label: "Cable TV", Icon: MdConnectedTv, to: "/tv", availabe: true },
    { label: "Voucher", Icon: MdConnectedTv, to: "/tv", availabe: true },
    { label: "Games", Icon: RiCoupon3Fill, to: "/bills", availabe: false },
    {
      label: "Virtual Card",
      Icon: RiCoupon3Fill,
      to: "/bills",
      availabe: false,
    },
    {
      label: "Print Card",
      Icon: RiCoupon3Fill,
      to: "/bills",
      availabe: false,
    },
    {
      label: "Gift User",
      Icon: RiCoupon3Fill,
      to: "/bills",
      availabe: false,
    },
    { label: "Tickets", Icon: RiCoupon3Fill, to: "/bills", availabe: false },
    {
      label: "Book flight",
      Icon: RiCoupon3Fill,
      to: "/bills",
      availabe: false,
    },
    { label: "Others", Icon: RiCoupon3Fill, to: "/bills", availabe: false },
  ];

  return (
    <div className="flex gap-6 pt-10">
      <div className="flex flex-1 flex-col gap-6">
        <div className="border-secondary rounded-xl border-1 p-4">
          <h1 className="text-dark flex-1 pb-4 text-2xl font-bold">services</h1>
          <div className="grid grid-cols-4 gap-3">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                label={service.label}
                to={service.to}
                Icon={service.Icon}
                availability={service.availabe}
              />
            ))}
          </div>
        </div>

        <div className="bg-blue mb-5 rounded-xl p-2">
          <History header={"Transactions"} />
        </div>
      </div>

      <div className="border-secondary mb-4 flex-1 rounded-xl border-1 pt-4">
        <History />
      </div>
    </div>
  );
}

export default Services;
