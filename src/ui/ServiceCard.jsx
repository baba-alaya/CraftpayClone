import { useNavigate } from "react-router-dom";
import Button from "./button";

function ServiceCard({ label, to, Icon, availability }) {
  const navigate = useNavigate();

  function handleSubmit() {
    if (!availability) return;
    navigate(`/services/${to}`);
  }

  return (
    <div
      onClick={handleSubmit}
      className={`text-primary flex flex-1 flex-col items-center justify-center gap-2 rounded-xl py-4 text-sm ${availability ? "bg-blue cursor-pointer" : "border-primary cursor-not-allowed border bg-gray-100"} `}
    >
      <Icon className="text-2xl" />
      <p className="text-sm">{label}</p>
    </div>
  );
}

export default ServiceCard;
