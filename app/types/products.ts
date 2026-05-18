interface sizesVar {
    id: number,
    size: number | string,
    stock: number
}
interface variationsProduct {
    id: number,
    color: string,
    hex: string[],
    images: string[],
    sizes: sizesVar[],
    original_price: number,
    price_discount?: number | null,
    price_pix?: number | null,
    split_no_fees?: number | null,
    split_fees?: number | null,
    tax_fee?: number | null
}
export interface Products {
    id: number,
    sku?: string,
    brand?: string,
    slug_brand?: string,
    title: string,
    slug: string,
    description: string,
    category: string,
    slug_category: string,
    subcategory: string,
    slug_subcategory: string,
    variations: variationsProduct[],

}