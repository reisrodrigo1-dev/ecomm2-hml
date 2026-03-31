import { NavMobile, NavMobile } from "../nav/nav-mobile";
import { Nav } from "@/components/nav";
import NavbarWithScroll from "@/components/nav/nav-bar";

const Header = () => {
	return (
		<>
			<header className="sticky top-0 z-30 flex bg-background px-6 py-2 shadow-md transition-colors duration-300 md:hidden">
				<NavMobile />
			</header>
			<div className="hidden md:block">
				<NavbarWithScroll>
					<Nav />
				</NavbarWithScroll>
			</div>
		</>
	);
};

export { Header };
