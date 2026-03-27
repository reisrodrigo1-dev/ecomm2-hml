import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { createStripeBanner } from "@/services/service-banners";

const useStripe = () =>
	useMutation({
		mutationKey: ["create-stripe"],
		mutationFn: createStripeBanner,
		onSuccess: () => toast.success("Tripa nova salva com sucesso!"),
		onError: () => toast.error("Erro ao salvar a nova tripa"),
	});

export { useStripe };
