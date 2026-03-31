"use client";
import { ListIcon } from "@phosphor-icons/react/dist/ssr";
import { useState } from "react";
import { MobileNavigationMenuRender } from "@/components/mobile/mobile-navigation-menu-render";
import { Button } from "@/components/ui/button";
import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from "@/components/ui/sheet";

const MobileCourseSheet = () => {
	const [open, setOpen] = useState(false);

	return (
		<Sheet
			open={open}
			onOpenChange={setOpen}
		>
			<SheetTrigger asChild>
				<Button type="button">
					<ListIcon
						className="opacity-45"
						size={24}
					/>
				</Button>
			</SheetTrigger>
			<SheetContent side="left">
				<SheetHeader>
					<SheetTitle>Cursos</SheetTitle>
					<SheetDescription>Cursos e links úteis</SheetDescription>
				</SheetHeader>
				<MobileNavigationMenuRender onNavigate={() => setOpen(false)} />
			</SheetContent>
		</Sheet>
	);
};

export { MobileCourseSheet };
