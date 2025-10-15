import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Input from "../../ui/Input";
import SpinnerMini from "../../ui/SpinnerMini";
import useLogin from "./useLogin";

function SignInForm() {
  const navigate = useNavigate();
  const { isPending, SignIn } = useLogin();

  const [email, setEmail] = useState("test@gmail.com");
  const [password, setPassword] = useState("12345678");

  function handleSubmit(e) {
    e.preventDefault();
    console.log(isPending);
    if (!email || !password) return;
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))
      throw new Error("provide a valid email");

    SignIn(
      { email, password },
      {
        onSettled: () => {
          setEmail("");
          setPassword("");
        },
      },
    );
  }

  return (
    <div className="bg-blue rounded-l-3xl px-10 text-center">
      <form
        onSubmit={(e) => handleSubmit(e)}
        className="m-auto flex h-dvh max-w-md flex-col items-center justify-center"
      >
        <h1 className="text-primary text-4xl font-medium">Sign In</h1>
        <h3 className="text-secondary py-3 text-xl">
          Enter Your Gateway to Effortless Connectivity, Total Control, and
          Seamless Transactions
        </h3>

        <Input
          disabled={isPending}
          value={email}
          type="email"
          onChange={(e) => setEmail(e.target.value)}
        >
          Email address
        </Input>
        <Input
          disabled={isPending}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
        >
          Password
        </Input>

        <a
          href=""
          className="text-primary my-2.5 self-start underline underline-offset-1"
        >
          Forgot password?
        </a>

        <button
          disabled={isPending}
          className="bg-primary text-light outline-primary my-4 flex w-5/6 cursor-pointer items-center justify-center gap-4 rounded-full border border-none px-1 py-2.5 focus:outline-offset-4 disabled:cursor-not-allowed"
        >
          {isPending && <SpinnerMini />}
          <span>Sign in</span>
        </button>

        <p className="mt-1">
          i dont have an account?
          <span
            onClick={() => navigate("/auth?mode=sign-up")}
            className="text-primary cursor-pointer pl-1 font-extrabold underline underline-offset-1"
          >
            Create an account
          </span>
        </p>
      </form>
    </div>
  );
}

export default SignInForm;
