import { useNavigate } from "react-router-dom";

import { useForm } from "react-hook-form";

import { UseSignup } from "./useSignup";

import Input from "../../ui/Input";
import Button from "../../ui/button";

function AuthForm() {
  const { Signup, isPending } = UseSignup();
  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm();

  const navigate = useNavigate();

  function onSubmit(data) {
    const { refferal_code, confirm_password, ...credentials } = data;

    console.log(credentials);
    Signup(credentials);
  }

  return (
    <div className="bg-blue rounded-l-3xl px-10">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="m-auto flex h-dvh max-w-md flex-col items-center justify-center"
      >
        <h1 className="text-primary text-4xl font-medium">Create an account</h1>
        <h3 className="text-secondary py-3 text-center text-xl">
          Enter Your Gateway to Effortless Connectivity, Total Control, and
          Seamless Transactions
        </h3>

        <Input
          disabled={isPending}
          error={errors?.email?.message}
          {...register("email", {
            required: "This field is required",
            pattern: {
              value: /\S+@\S+\.\S+/,

              message: "Please provide a valid email address",
            },
          })}
        >
          Email address
        </Input>

        <Input
          disabled={isPending}
          error={errors?.fullname?.message}
          {...register("fullname", {
            required: "This field is required",
            pattern: {
              value: /^[a-zA-Z]+ [a-zA-Z]+$/,
              message: "Please enter both first and last name",
            },
          })}
        >
          Fullname
        </Input>

        <Input
          disabled={isPending}
          error={errors?.phone_number?.message}
          type="number"
          {...register("phone_number", {
            required: "this field is required",
            validate: (value) =>
              value.split("").length === 11 ||
              "This field must be 11 characters",
          })}
        >
          Phone Number
        </Input>

        <Input
          disabled={isPending}
          type="password"
          error={errors?.password?.message}
          {...register("password", {
            required: "this field is required",
            minLength: {
              value: 8,
              message: "Password needs a minimum of 8 characters",
            },
          })}
        >
          Password
        </Input>

        <Input
          disabled={isPending}
          type="password"
          error={errors?.confirm_password?.message}
          {...register("confirm_password", {
            required: "this field is required",
            validate: (value) =>
              getValues("password") === value || "Passwords need to match",
          })}
        >
          Confirm Password
        </Input>

        <Input disabled={isPending} {...register("refferal_code")}>
          Refferal code (Optional)
        </Input>

        <p className="mt-6 text-sm font-light">
          By registering, you agree to our
          <span className="text-primary px-1 underline underline-offset-1">
            Terms of Service
          </span>
          and
          <span className="text-primary px-1 underline underline-offset-1">
            Privacy Policy.
          </span>
        </p>

        <Button mainBtntype={true}>Sign up</Button>

        <p>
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
