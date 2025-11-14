import { Nav } from "@/components/nav";
import NavbarWithScroll from "@/components/nav/nav-bar";
import { NavMobile } from "../nav/nav-mobile";

const Header = () => {
	return (
		<>
			{/* Mobile - mostra só em telas pequenas */}
			<header className="sticky top-0 z-30 flex bg-background px-6 py-2 shadow-md md:hidden">
				<NavMobile />
			</header>

			{/* Desktop - mostra só em telas grandes */}
			<div className="hidden md:block">
				<NavbarWithScroll>
					<Nav />
				</NavbarWithScroll>
			</div>
		</>
	);
};

export { Header };
