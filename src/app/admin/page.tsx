import { AdminForm } from "@/components/admin/form";

export default async function AdminPage() {
	return (
		<div className="col wrapper size-full">
			<h1 className="font-bold text-4xl">Admin</h1>
			<AdminForm />
		</div>
	);
}
