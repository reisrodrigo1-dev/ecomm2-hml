"use client";
import Image from "next/image";
import { type FormEvent, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Spinner } from "@/components/special/spinner";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { productGroup } from "@/constants/products-data";
import { toastData } from "@/constants/toast-data";
import { useAddCartItem } from "@/hooks/mutation/handle-add-to-cart";
import { cn, priceBr, selectPmg } from "@/lib/utils";
import { useProductTree } from "@/store/product-tree-store";
import type { ProductChildren } from "@/types/product-children";

const ProductTree = () => {
	const { mutate: addCartItem, isPending } = useAddCartItem();
	const [isDescriptionShow, setIsDescriptionShow] = useState(true);
	const handleDescription = () => setIsDescriptionShow(!isDescriptionShow);

	const { register, watch } = useForm();

	const { isOpen, product, handleTreeOpen } = useProductTree();

	const selectedSku = watch("sku") ?? product?.Children[0].ProductChildSku;

	const selectedProduct =
		product?.Children.find((item) => item.ProductChildSku === selectedSku) ??
		product?.Children[0];

	const isDeepPmg = product?.Children.find(
		(item) => item.ProductGroupId === productGroup.PMG,
	);

	const outOfStockSkus = ["OAB1F46FDS11TIPCMB"];
	const isOutOfStock =
		selectedProduct && outOfStockSkus.includes(selectedProduct.ProductChildSku);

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
			closeTreeOnSuccess: true,
		});
	};

	return (
		<Dialog
			onOpenChange={handleTreeOpen}
			open={isOpen}
		>
			<DialogContent className="h-11/12 overflow-x-hidden overflow-y-scroll bg-background sm:overflow-hidden md:h-max md:max-w-4xl">
				<DialogHeader>
					<DialogTitle>Selecione o Produto</DialogTitle>
					<DialogDescription>Escolha um dos produtos!</DialogDescription>
				</DialogHeader>

				{!product && <Spinner />}

				{product && (
					<section className="col justify-between gap-20 md:flex-row">
						<div className="col flex-1 justify-between md:max-w-none">
							<div>
								<AspectRatio ratio={16 / 9}>
									<Image
										alt={product.Name}
										fill
										className="rounded-xl md:max-w-none"
										src={product.SmallImageUrl}
									/>
								</AspectRatio>
								<span className="font-extralight font-poppins text-foreground/40 text-xs italic">
									SKU: {selectedProduct?.ProductChildSku}
								</span>
							</div>
							{selectedProduct?.SpecialPrice && !isOutOfStock && (
								<p className="col text-muted-foreground text-sm">
									<span>{priceBr(selectedProduct.SpecialPrice)}</span>
									<span>
										<strong className="text-2xl">
											{priceBr(selectedProduct.SpecialPrice / 12)}
										</strong>{" "}
										12x
									</span>
								</p>
							)}
							{isOutOfStock && (
								<div className="mt-2 flex flex-col items-start gap-2.5 rounded-lg border border-red-200 bg-white p-3 shadow-sm dark:border-red-900/50 dark:bg-black/20">
									<Badge
										variant="destructive"
										className="animate-pulse bg-red-600 px-3 py-1 font-bold text-sm text-white uppercase"
									>
										TURMA LOTADA
									</Badge>
									<p className="font-semibold text-[11px] text-red-700 leading-tight dark:text-red-400">
										Deseja ser avisado na abertura de novas vagas?
									</p>
									<a
										href="http://meucurso.com.br/listaesperaoab"
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex items-center gap-1.5 font-bold text-accent-primary text-xs underline transition-all hover:text-primary"
									>
										Entrar na lista de espera
									</a>
								</div>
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
												className={cn(
													"btn-outline text-center leading-5 transition-colors peer-checked:bg-accent-primary peer-checked:text-muted peer-data-[state=checked]:text-destructive-foreground md:max-w-90",
													outOfStockSkus.includes(item.ProductChildSku) &&
														"border-red-200 opacity-70",
												)}
												htmlFor={item.ProductChildSku}
											>
												{item.Name}
												{outOfStockSkus.includes(item.ProductChildSku) && (
													<span className="ml-1 font-bold text-[10px] text-red-600">
														(LOTADA)
													</span>
												)}
											</Label>
										</div>
									))}
								{!!isDeepPmg &&
									isDeepPmg.Children.map((item: ProductChildren, i: number) => (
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
												className={cn(
													"btn-outline max-w-75 text-center leading-5 transition-colors peer-checked:bg-accent-primary peer-checked:text-muted peer-data-[state=checked]:text-destructive-foreground",
													outOfStockSkus.includes(item.ProductChildSku) &&
														"border-red-200 opacity-70",
												)}
												htmlFor={item.ProductChildSku}
											>
												{item.Name}
												{outOfStockSkus.includes(item.ProductChildSku) && (
													<span className="ml-1 font-bold text-[10px] text-red-600">
														(LOTADA)
													</span>
												)}
											</Label>
										</div>
									))}
							</div>
						</form>
					</section>
				)}

				<DialogFooter className="mt-5 flex-col sm:flex-col">
					<div
						className={cn(
							"col items-center gap-5 md:flex-row",
							selectedProduct?.Description ? "justify-between" : "justify-end",
						)}
					>
						{selectedProduct?.Description && (
							<>
								<Button
									onClick={handleDescription}
									variant={"link"}
									className="p-0"
								>
									Ver detalhes do produto
								</Button>
								<Separator className="w-full shrink" />
							</>
						)}
						<Button
							className="w-full self-end text-white md:w-max"
							form="tree-form"
							variant={"mc"}
							type="submit"
							disabled={isPending}
						>
							{isPending && <Spinner />}
							{!isPending && "Selecionar item"}
						</Button>
					</div>
					{isDescriptionShow && (
						<p
							className="max-w-75 text-justify md:max-w-none"
							dangerouslySetInnerHTML={{
								__html: selectedProduct?.Description ?? "",
							}}
						/>
					)}
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
};

export { ProductTree };
