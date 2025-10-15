import Input from "../components/Input";
import AuthForm from "./AuthForm";
import AuthHero from "./AuthHero";

function SignIn() {
  return (
    <div className="bg-light grid h-dvh grid-cols-2">
      <AuthHero>Sign In</AuthHero>
      <AuthForm type="sign-in">
        <Input>Email address</Input>
        <Input>Password</Input>
      </AuthForm>
    </div>
  );
}

export default SignIn;
