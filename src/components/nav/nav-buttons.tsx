import { ButtonCart } from "@/components/buttons/button-cart";
import { ButtonHelpCenter } from "@/components/buttons/button-help-center";
import { ButtonLogin } from "@/components/buttons/button-login";
import { ButtonStudentArea } from "@/components/buttons/button-student-area";
import { ButtonUser } from "@/components/buttons/button-user";

const NavButtons = async ({ user }: { user?: User | undefined }) => {
	return (
		<div className="flex items-center gap-3">
			{user && <ButtonUser user={user} />}
			{!user && <ButtonLogin />}
			<ButtonStudentArea />
			<ButtonHelpCenter />
			<ButtonCart />
		</div>
	);
};

export { NavButtons };
