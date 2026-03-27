import { AdminForm } from "@/components/admin/admin-form";
import { BannerStripeForm } from "@/components/admin/banners/banner-stripe-form";

export default async function AdminPage() {
	return (
		<div className="col wrapper size-full gap-5">
			<h1 className="font-bold text-4xl">Admin</h1>

			<div className="flex justify-between rounded-md border p-5">
				<div>
					<h2 className="font-bold text-xl">Nova Página</h2>
					<AdminForm />
				</div>

				<div>
					<h2 className="font-bold text-xl">Tripa</h2>
					<BannerStripeForm />
				</div>
			</div>
		</div>
	);
}
