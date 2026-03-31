"use client";

import { PopoverArrow, PopoverPortal } from "@radix-ui/react-popover";
import { ButtonConfig } from "@/components/buttons/button-config";
import { ButtonLogout } from "@/components/buttons/button-logout";
import { ButtonOrders } from "@/components/buttons/button-orders";
import { CustomTooltip } from "@/components/tooltip/custom-tooltip";
import { Button } from "@/components/ui/button";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";

const ButtonUser = ({ user }: { user: User }) => {
	return (
		<Popover>
			<PopoverTrigger asChild>
				<Button variant={"secondary"}>
					<CustomTooltip content={user.Name ?? "Aluno"}>
						<span>{user.Name?.[0]}</span>
					</CustomTooltip>
				</Button>
			</PopoverTrigger>
			<PopoverPortal>
				<PopoverContent align="end">
					<PopoverArrow className="fill-border" />
					<ButtonOrders />
					<ButtonConfig />
					<ButtonLogout />
				</PopoverContent>
			</PopoverPortal>
		</Popover>
	);
};

export { ButtonUser };
