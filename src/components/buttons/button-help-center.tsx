"use client";

import { QuestionIcon } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { CustomTooltip } from "@/components/tooltip/custom-tooltip";
import { Button } from "@/components/ui/button";
import DATA from "@/constants/nav-constants.json";

const ButtonHelpCenter = () => {
	const { HELP_CENTER } = DATA;
	return (
		<CustomTooltip content={HELP_CENTER.TOOL_TIP_TEXT}>
			<Button
				variant={"secondary"}
				className="relative aspect-square rounded-full p-0"
			>
				<Link href={HELP_CENTER.LINK}>
					<QuestionIcon
						weight="fill"
						size={20}
					/>
				</Link>
			</Button>
		</CustomTooltip>
	);
};

export { ButtonHelpCenter };
