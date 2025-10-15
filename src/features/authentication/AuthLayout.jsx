import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import AuthHero from "../../ui/AuthHero";
import SignUpForm from "./SignUpForm";
import SignInForm from "./SignInForm";
import OtpForm from "./OtpForm";

function AuthLayout() {
  const navigate = useNavigate();
  const [params, setSearchParams] = useSearchParams();
  const authParams = params.get("mode");

  useEffect(
    function () {
      if (!authParams) {
        console.log(authParams);
        setSearchParams("?mode=sign-in");
      }
    },
    [authParams, navigate, setSearchParams],
  );

  if (authParams === "verify-otp") return <OtpForm />;

  return (
    <div className="bg-light grid h-dvh grid-cols-2">
      <AuthHero />
      {authParams === "sign-up" && <SignUpForm />}
      {authParams === "sign-in" && <SignInForm />}
    </div>
  );
}

export default AuthLayout;
