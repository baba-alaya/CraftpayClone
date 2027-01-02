function History({ header }) {
  return (
    <>
      <h1
        className={
          header === "Transactions"
            ? "text-primary text-xl font-bold"
            : "pl-10 text-xl font-bold"
        }
      >
        {header || "Notifications"}
      </h1>
      <div className="m-auto my-4 flex w-3/5 flex-col items-center text-center">
        <div>
          <img className="mt-2 w-24" src="/empty-transaction.png" alt="" />
        </div>
        <p className="text-secondary text-[12px]">
          Looks like there's no recent activity to show here. Get started by
          making a transaction.
        </p>
      </div>
    </>
  );
}

export default History;
