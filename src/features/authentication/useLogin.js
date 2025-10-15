import { useNavigate } from "react-router-dom";

import { useMutation } from "@tanstack/react-query";
import { signIn } from "../../services/apiAuth";

import toast from "react-hot-toast";

function useLogin() {
  const navigate = useNavigate();

  const { mutate: SignIn, isPending } = useMutation({
    mutationFn: ({ email, password }) => signIn({ email, password }),
    onSuccess: () => {
      console.log("user logged in succesfully");
      navigate("/dashboard");
    },
    onError: () => toast.error("Provided email or password are incorrect"),
  });

  return { SignIn, isPending };
}
export default useLogin;
