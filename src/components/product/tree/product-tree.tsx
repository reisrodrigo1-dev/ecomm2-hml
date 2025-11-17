"use client";
import Image from "next/image";
import { useRouter } from "next/router";
import type { FormEvent } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Spinner } from "@/components/special/spinner";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { productGroup } from "@/constants/products-data";
import { toastData } from "@/constants/toast-data";
import { useAddCartItem } from "@/hooks/handle-add-to-cart";
import { priceBr, selectPmg } from "@/lib/utils";
import { useProductTree } from "@/store/product-tree-store";

const ProductTree = () => {
	const { mutate: addCartItem, isPending } = useAddCartItem();

	const { register, watch } = useForm();
	const { push } = useRouter();

	const { isOpen, product, handleTreeOpen } = useProductTree();

	const selectedSku = watch("sku") ?? product?.Children[0].ProductChildSku;

	const selectedProduct =
		product?.Children.find((item) => item.ProductChildSku === selectedSku) ??
		product?.Children[0];

	console.log(product);

	const isDeepPmg = product?.Children.find(
		(item) => item.ProductGroupId === productGroup.PMG,
	);

	const handleAddToCart = async (e: FormEvent) => {
		e.preventDefault();

		if (!product) return toast.error(toastData.generic.error);

		const updatedProduct = selectPmg({
			product,
			selectedSku,
		});

		addCartItem({
			childProduct: updatedProduct,
			URLKey: updatedProduct.URLKey,
		});
	};

	return (
		<Dialog
			onOpenChange={handleTreeOpen}
			open={isOpen}
		>
			<DialogContent className="bg-background sm:max-w-2xl">
				<DialogHeader>
					<DialogTitle>Selecione o Produto</DialogTitle>
					<DialogDescription>Escolha um dos produtos!</DialogDescription>
				</DialogHeader>

				{!product && <Spinner />}

				{product && (
					<section className="flex w-full justify-between gap-20">
						<div className="col h-full flex-1 justify-between">
							<AspectRatio
								ratio={16 / 9}
								className="w-full "
							>
								<Image
									alt={product.Name}
									fill
									className="rounded-xl"
									src={product.SmallImageUrl}
								/>
							</AspectRatio>
							{selectedProduct?.SpecialPrice && (
								<p className="col text-end text-muted-foreground text-sm">
									<span>{priceBr(selectedProduct.SpecialPrice)}</span>
									<span>
										12x{" "}
										<strong className="text-2xl">
											{priceBr(selectedProduct.SpecialPrice / 12)}
										</strong>
									</span>
								</p>
							)}
						</div>

						<form
							id="tree-form"
							onSubmit={handleAddToCart}
							className="col gap-10"
						>
							<div className="col justify-around gap-5">
								{!isDeepPmg &&
									product?.Children.map((item, i) => (
										<div
											key={item.ProductGroupChildId}
											className="h-max"
										>
											<Input
												defaultChecked={i === 0}
												type="radio"
												className="peer sr-only"
												value={item.ProductChildSku}
												id={item.ProductChildSku}
												{...register("sku")}
											/>
											<Label
												className="btn-outline max-w-[300px] text-center leading-5 transition-colors peer-checked:bg-accent-primary peer-checked:text-muted peer-data-[state=checked]:text-destructive-foreground"
												htmlFor={item.ProductChildSku}
											>
												{item.Name}
											</Label>
										</div>
									))}
								{!!isDeepPmg &&
									isDeepPmg.Children.map((item, i) => (
										<div
											key={item.ProductGroupChildId}
											className="h-max"
										>
											<Input
												defaultChecked={i === 0}
												type="radio"
												className="peer sr-only"
												value={item.ProductChildSku}
												id={item.ProductChildSku}
												{...register("sku")}
											/>
											<Label
												className="btn-outline max-w-[300px] text-center leading-5 transition-colors peer-checked:bg-accent-primary peer-checked:text-muted peer-data-[state=checked]:text-destructive-foreground"
												htmlFor={item.ProductChildSku}
											>
												{item.Name}
											</Label>
										</div>
									))}
							</div>
							<div className="flex justify-end">
								<Button
									className="text-white"
									form="tree-form"
									variant={"mc"}
									type="submit"
									disabled={isPending}
								>
									{isPending && <Spinner />}
									{!isPending && "Selecionar item"}
								</Button>
							</div>
						</form>
					</section>
				)}
			</DialogContent>
		</Dialog>
	);
};

export { ProductTree };
