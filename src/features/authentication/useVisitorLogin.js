import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { signInAsVisitor } from "../../services/visitor";

export function useVisitorLogin() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { mutate: enterDemo, isLoading } = useMutation({
    mutationFn: signInAsVisitor,
    onSuccess: (data) => {
      queryClient.setQueryData(["user"], data.user);
      navigate("/dashboard", { replace: true });
    },
    onError: (err) => toast.error(err.message),
  });

  return { enterDemo, isLoading };
}
