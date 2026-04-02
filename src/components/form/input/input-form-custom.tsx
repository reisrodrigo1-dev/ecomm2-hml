import type { HTMLInputTypeAttribute, InputHTMLAttributes } from "react";
import type { Control, FieldValues, Path } from "react-hook-form";
import {
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface InputFormCustomProps<T extends FieldValues>
	extends InputHTMLAttributes<HTMLInputElement> {
	control: Control<T>;
	name: Path<T>;
	label?: string;
	placeholder?: string;
	type?: HTMLInputTypeAttribute;
	className?: string;
}

const InputFormCustom = <T extends FieldValues>({
	control,
	name,
	label,
	placeholder,
	className,
	type = "text",
	disabled,
	onChange: customOnChange,
	...rest
}: InputFormCustomProps<T>) => {
	return (
		<FormField
			control={control}
			name={name}
			disabled={disabled}
			render={({ field: { value, onChange, ...field } }) => (
				<FormItem className={cn(className)}>
					<div>
						<FormLabel>{label}</FormLabel>
						<FormControl>
							<Input
								type={type}
								placeholder={placeholder}
								{...field}
								{...rest}
								{...(type === "file"
									? { onChange: (e) => onChange(e.target.files?.[0]) }
									: {
											value: value ?? "",
											onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
												customOnChange?.(e);
												onChange(e);
											},
									  })}
							/>
						</FormControl>
					</div>
					<FormMessage className="text-[9px] text-red-800" />
				</FormItem>
			)}
		/>
	);
};

export { InputFormCustom, type InputFormCustomProps };
