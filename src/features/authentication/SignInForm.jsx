import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Input from "../../ui/Input";
import useLogin from "./useLogin";
import Button from "../../ui/button";

function SignInForm() {
  const navigate = useNavigate();
  const { isPending, SignIn } = useLogin();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  console.log(isPending);
  function handleSubmit(e) {
    e.preventDefault();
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
          onChangeInput={(e) => setEmail(e.target.value)}
        >
          Email address
        </Input>
        <Input
          disabled={isPending}
          value={password}
          onChangeInput={(e) => setPassword(e.target.value)}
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

        <Button mainBtntype={true} isPending={isPending}>
          Sign in
        </Button>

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
