import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const WhatsappButton = () => {
	return (
		<Button
			asChild
			type="button"
			className="pointer-events-auto size-10 self-end rounded-full bg-background p-2 transition-all"
		>
			<Link
				target="_blank"
				href={"https://api.whatsapp.com/send?phone=5511991884370"}
			>
				<Image
					width={30}
					height={30}
					alt="WhatsApp"
					src={"/icons/whatsapp.svg"}
				/>
			</Link>
		</Button>
	);
};

export { WhatsappButton };
