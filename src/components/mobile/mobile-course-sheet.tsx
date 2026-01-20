"use client";
import { List } from "@phosphor-icons/react/dist/ssr";
import { useState } from "react";
import { MobileNavigationMenuRender } from "@/components/mobile/mobile-navigation-menu-render";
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

const MobileCourseSheet = (props: MobileCourseSheetProps) => {
	const [open, setOpen] = useState(false);

	return (
		<Sheet open={open} onOpenChange={setOpen}>
			<SheetTrigger>
				<List
					className="opacity-45"
					size={24}
				/>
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
