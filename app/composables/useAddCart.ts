import { useShoppingCart } from "#imports"
import type { Products } from "~/types/products"

export const useAddCart = () => {
    const shopping = useShoppingCart()
    const toast = useToast()

    const addProduct = (item: Products, variationIndex: number, selectedSize: string | null) => {
        const variation = item.variations[variationIndex]

        if (!variation) return

        const {
            id,
            title,
            slug,
            category,
            slug_category,
            slug_subcategory,
            slug_brand,
            variations: _var,
            ...restItem
        } = item

        shopping.addItem(
            {
                productId: id,
                variationId: variation.id,
                title: title,
                slug: slug,
                slug_brand: slug_brand,
                category: category,
                slug_category: slug_category,
                slug_subcategory: slug_subcategory,
                color: variation.color,
                images: variation.images,
                size: selectedSize,
                qtde: 1,
                original_price: variation.original_price,
                price_discount: variation.price_discount,
                price_pix: variation.price_pix,
                split_no_fees: variation.split_no_fees,
                split_fees: variation.split_fees,
                tax_fee: variation.tax_fee
            }
        )

        toast.add({
            title: 'Produto Adicionado ao Carrinho',
            icon: 'i-lucide-package-plus',
            color: 'blubrand'
        })
    }

    return {
        addProduct
    }

}