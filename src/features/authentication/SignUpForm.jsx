import { useNavigate } from "react-router-dom";

import Input from "../../ui/Input";
function AuthForm() {
  const navigate = useNavigate();
  return (
    <div className="bg-blue rounded-l-3xl px-10 text-center">
      <form className="m-auto flex h-dvh max-w-md flex-col items-center justify-center">
        <h1 className="text-primary text-4xl font-medium">Create an account</h1>
        <h3 className="text-secondary py-2.5 text-xl">
          Enter Your Gateway to Effortless Connectivity, Total Control, and
          Seamless Transactions
        </h3>

        <Input>Email address</Input>
        <Input>Fullname</Input>
        <Input type="number">Phone Number</Input>
        <Input type="password">Password</Input>
        <Input type="password">Confirm Password</Input>
        <Input>Refferal code (Optional)</Input>

        <p className="pt-3 text-sm font-light">
          By registering, you agree to our
          <span className="text-primary px-1 underline underline-offset-1">
            Terms of Service
          </span>
          and
          <span className="text-primary px-1 underline underline-offset-1">
            Privacy Policy.
          </span>
        </p>

        <button className="bg-primary text-light outline-primary my-4 w-5/6 rounded-full border border-none px-1 py-2.5 focus:outline-offset-4">
          Sign in
        </button>

        <p className="mt-1">
          already have an account?
          <span
            onClick={() => navigate("/auth?mode=sign-in")}
            className="text-primary cursor-pointer pl-1 font-extrabold underline underline-offset-1"
          >
            Sign in
          </span>
        </p>
      </form>
    </div>
  );
}

export default AuthForm;
