export interface shoppingCart {
    productId: number,
    variationId: number,
    title: string,
    slug: string,
    category: string,
    slug_brand: string | undefined,
    slug_category: string,
    subcategory?: string,
    slug_subcategory?: string,
    color: string,
    images: string[],
    size?: string | null,
    qtde: number,
    original_price: number,
    price_discount?: number | null
    price_pix?: number | null
    split_no_fees?: number | null
    split_fees?: number | null
    tax_fee?: number | null
}