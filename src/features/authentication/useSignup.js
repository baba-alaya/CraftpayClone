import { useMutation } from "@tanstack/react-query";
import { signUp } from "../../services/apiAuth";

import toast from "react-hot-toast";

export function UseSignup() {
  const { mutate: Signup, isPending } = useMutation({
    mutationFn: (credentials) => signUp(credentials),
    onSuccess: () => {
      toast.success("check your email to verify your account");
    },
    onError: () => toast.error("Error occured while creating account"),
  });

  return { Signup, isPending };
}
