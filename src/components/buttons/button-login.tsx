"use client";

import { UserIcon } from "@phosphor-icons/react/dist/ssr";
import DATA from "../../constants/nav-constants.json";
import { CustomTooltip } from "@/components/tooltip/custom-tooltip";
import { Button } from "@/components/ui/button";
import { useModal } from "@/store/modal-store";

interface ButtonLoginProps {}

const ButtonLogin = () => {
	const { handleLoginModalOpen } = useModal();

	return (
		<CustomTooltip content={DATA.LOGIN_BUTTON.TOOL_TIP_TEXT}>
			<Button
				variant={"secondary"}
				onClick={handleLoginModalOpen}
				className="aspect-square w-max rounded-full"
			>
				<UserIcon size={20} />
			</Button>
		</CustomTooltip>
	);
};

export { ButtonLogin, type ButtonLoginProps };
