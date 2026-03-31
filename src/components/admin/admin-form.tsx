"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form, FormField, FormItem } from "@/components/ui/form";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { pageAdminTypes } from "@/constants/admin";
import {
	type AdminCreatePageValidation,
	adminCreatePageValidation,
} from "@/lib/validation/admin-form-validation";

const AdminForm = () => {
	const form = useForm<AdminCreatePageValidation>({
		resolver: zodResolver(adminCreatePageValidation),
		defaultValues: {
			pageType: 1,
		},
	});

	return (
		<Form {...form}>
			<FormField
				control={form.control}
				name={"pageType"}
				render={({ field }) => (
					<FormItem>
						<Select
							onValueChange={(value) => field.onChange(Number(value))}
							value={String(field.value)}
						>
							<SelectTrigger
								id="pageType"
								name="pageType"
							>
								<SelectValue />
							</SelectTrigger>
							<SelectContent>
								<SelectGroup>
									{Array.from(pageAdminTypes).map(([_, item]) => (
										<SelectItem
											key={item.value}
											value={item.value}
										>
											{item.text}
										</SelectItem>
									))}
								</SelectGroup>
							</SelectContent>
						</Select>
					</FormItem>
				)}
			/>
		</Form>
	);
};

export { AdminForm };
