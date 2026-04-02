import { isPmg } from "@/lib/utils";
import { addCartItemService } from "@/services/service-cart";
import { getSingleProductBySlug } from "@/services/service-products";
import type { PendingCartItem } from "@/store/pending-cart-store";

const toCartItem = (product: Product, quantity: number): CartProductRequest => ({
	Qty: quantity,
	Children: product.Children ?? [],
	Selected: true,
	SKU: product.SKU,
});

const resolveProduct = async (pendingItem: PendingCartItem): Promise<Product> => {
	if (pendingItem.childProduct) return pendingItem.childProduct;

	const productResponse = await getSingleProductBySlug(pendingItem.URLKey);

	if (!productResponse.ok)
		throw new Error(productResponse.message || "Erro ao carregar produto pendente.");

	const product = productResponse.data;

	if (isPmg(product)) {
		throw new Error("Selecione uma opção do produto PMG antes de adicionar ao carrinho.");
	}

	return product;
};

const replayPendingCart = async (pendingItem: PendingCartItem) => {
	const product = await resolveProduct(pendingItem);

	const result = await addCartItemService(toCartItem(product, pendingItem.quantity));

	if (!result.ok)
		throw new Error(result.message || "Não foi possível adicionar o item ao carrinho.");

	return product;
};

export { replayPendingCart };
