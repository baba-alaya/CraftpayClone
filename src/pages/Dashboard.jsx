import { FaPlus } from "react-icons/fa6";
import { FiArrowUpRight } from "react-icons/fi";
import { FaPhone } from "react-icons/fa6";
import { FaWifi } from "react-icons/fa6";
import { FaPlugCircleBolt } from "react-icons/fa6";
import { MdConnectedTv } from "react-icons/md";
import { RiCoupon3Fill } from "react-icons/ri";

import Button from "../ui/button";
import History from "../ui/History";
import ServiceCard from "../ui/ServiceCard";

const services = [
  { label: "Airtime", Icon: FaPhone, to: "airtime", available: true },
  { label: "Internet", Icon: FaWifi, to: "internet", available: true },
  {
    label: "Electricity",
    Icon: FaPlugCircleBolt,
    to: "electricity",
    available: true,
  },
  { label: "Cable TV", Icon: MdConnectedTv, to: "tv", available: true },
  { label: "Voucher", Icon: RiCoupon3Fill, to: "bills", available: true },
];

function Dashboard() {
  return (
    <div className="flex justify-between gap-8 pt-10">
      <div className="w-1/2">
        <div className="bg-blue rounded-xl p-4">
          <div>
            <h1 className="text-2xl">Hello, Baba-alaya</h1>
            <h3 className="pb-3">
              Account Tier: (1)
              <span className="pl-3">
                <button>Upgrade</button>
              </span>
            </h3>
          </div>

          <div className="text-light b b flex flex-col items-center rounded-xl bg-[url('/hero-background.png')] bg-cover bg-right p-2 py-12">
            <h2 className="py-4 text-sm font-bold">Your Total Balance</h2>
            <h1 className="text-4xl font-bold">₦123,456,789</h1>
            <div className="flex gap-2">
              <Button>
                <span>
                  <FiArrowUpRight className="text-sm" />
                </span>
                <p>Withdraw</p>
              </Button>
              <Button>
                <span>
                  <FaPlus className="text-sm" />
                </span>
                <p>Fund Wallet</p>
              </Button>
            </div>
          </div>
        </div>

        <div className="py-5">
          <h1 className="text-secondary pb-3 text-2xl">Quick Access</h1>
          <div className="flex gap-3">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                label={service.label}
                to={service.to}
                Icon={service.Icon}
                availability={service.available}
              />
            ))}
          </div>
        </div>

        <div className="bg-primary text-light rounded-xl p-2">
          <h1 className="text-xl font-bold">Refer a friend</h1>
          <p>
            Invite a friend and earn up to 5% on their first deposit (minimum
            deposit of ₦500)
          </p>
          <Button inApp={true}>Invite friends</Button>
        </div>

        <div className="bg-blue my-4 rounded-xl p-2">
          <div>
            <History header={"Transactions"} />
          </div>
        </div>
      </div>

      <div className="border-secondary mb-4 w-1/2 rounded-xl border-1 pt-4">
        <History />
      </div>
    </div>
  );
}

export default Dashboard;
