"use client";

import { MoonIcon, SunIcon } from "@phosphor-icons/react/dist/ssr";
import { useTheme } from "@wrksz/themes/client";
import { Button } from "./button";

const ToggleSwitcher = () => {
	const { theme, setTheme } = useTheme();
	const handleOnClick = () => {
		switch (theme) {
			case "dark":
				return setTheme("light");
			case "light":
				return setTheme("dark");
		}
	};

	return (
		<Button
			type="button"
			variant={"outline"}
			onClick={handleOnClick}
			className="pointer-events-auto size-10 self-end rounded-full bg-background p-2 transition-all"
		>
			<MoonIcon
				size={24}
				className="absolute light:rotate-0 scale-100 transition duration-300 dark:-rotate-90 dark:scale-0"
			/>
			<SunIcon
				size={24}
				className="rotate-90 scale-0 transition duration-300 dark:rotate-0 dark:scale-100"
			/>
		</Button>
	);
};

export { ToggleSwitcher };
