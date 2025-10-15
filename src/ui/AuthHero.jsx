function AuthImages({ children }) {
  return (
    <div className="text-dark flex flex-col items-center justify-center px-16 text-center">
      <div>
        <img className="w-56" src="/craftPayLogo.svg" alt="" />
      </div>
      <div>
        <img className="my-8 w-80" src="/AuthImage.png" alt="" />
      </div>
      <h1 className="text-4xl font-medium">{children}</h1>

      <p className="text-secondary mt-3">
        Seamlessly Empowering Your Connectivity with Effortless Data and Airtime
        Transactions, Putting You in Total Control and Convenience.
      </p>
    </div>
  );
}

export default AuthImages;
