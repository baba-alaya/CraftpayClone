import { useNavigate } from "react-router-dom";
import History from "../../../ui/History";
import { MdOutlineArrowBackIos } from "react-icons/md";

function Airtime() {
  const navigate = useNavigate();
  const airtimeAmmounts = [200, 300, 500, 1000, 2000, 3000, 4000, 5000];

  function handlePrev() {
    navigate("/services");
  }

  return (
    <div className="flex gap-4 pt-10">
      <div className="border-secondary flex-1 rounded-xl border-1 p-4">
        <header className="flex items-center gap-3">
          <span
            onClick={handlePrev}
            className="border-dark cursor-pointer rounded-lg border-2 p-0.5"
          >
            <MdOutlineArrowBackIos className="text-xl" />
          </span>
          <h1 className="text-2xl font-medium">Airtime</h1>
        </header>
        <h1 className="py-4 text-2xl font-medium">Choose Amount</h1>

        <div className="grid grid-cols-4 gap-3">
          {airtimeAmmounts.map((airtimeAmount, index) => {
            return (
              <button
                key={index}
                className="border-secondary cursor-pointer rounded-md border-1 px-2 py-2 select-none"
              >
                <span>₦{airtimeAmount}.00</span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p>Amount</p>
          <p className="text-secondary">Balance: ₦0.00</p>
        </div>

        <form>
          <input type="text" name="" id="" />
          <input type="text" name="" id="" />
          <input type="text" name="" id="" />
          <button type="submit"></button>
        </form>
      </div>

      <div className="border-secondary mb-4 flex-1 rounded-xl border-1 pt-4">
        <History />
      </div>
    </div>
  );
}

export default Airtime;
