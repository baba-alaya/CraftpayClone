import SpinnerMini from "./SpinnerMini";

function Button({ children, isPending, handleClick, inApp, mainBtntype }) {
  if (mainBtntype) {
    return (
      <button
        onClick={handleClick}
        disabled={isPending}
        className="bg-primary text-light outline-primary my-4 flex w-5/6 items-center justify-center gap-4 rounded-full border border-none px-1 py-2.5 transition-colors hover:bg-blue-600 focus:outline-offset-4 disabled:cursor-not-allowed disabled:bg-blue-400"
      >
        {isPending && <SpinnerMini />}
        <span>{children}</span>
      </button>
    );
  }

  return (
    <button
      onClick={handleClick}
      disabled={isPending}
      className={`${inApp ? "rounded-md px-4 py-1.5" : "rounded-xl px-4 py-2.5"} bg-light text-primary outline-primary my-4 flex cursor-pointer items-center justify-center gap-1.5 border border-none focus:outline-offset-4 disabled:cursor-not-allowed disabled:bg-blue-400`}
    >
      {/* {isPending && <SpinnerMini />} */}
      {children}
    </button>
  );
}

export default Button;
