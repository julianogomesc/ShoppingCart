<script setup lang="ts">
const shopping = useShoppingCart()
import type { Products } from '~/types/products'
import {useAddCart} from '~/composables/useAddCart'

const props = defineProps<{
  product: Products
}>()

interface PP {
    index: number ,
    size: string | null,
    color: number | null
}

const putProduct = reactive<PP>({
    index: 0,
    size: null,
    color: 0
})

const { addProduct } = useAddCart()

const toast = useToast()

async function addShoppingCart(item: Products){
    addProduct(props.product, putProduct.index, putProduct.size)
}

</script>

<template>
<NuxtLink
:to="`/products/${product.slug_brand}/${product.slug_category}/${product.slug_subcategory}/${product.slug}`"
class="group block relative"
>
    <div class="flex justify-center">
        <img
            :src="`/images/${product.variations?.[putProduct.index]?.images?.[0]}`"
            :alt="product.title"
            class="w-auto transition-transform duration-300 ease-out transform group-hover:scale-125 group-hover:rotate-12 z-20"
        />
    </div>
    <div class="bg-blubrand rounded-full w-65 h-65 scale-0 absolute top-0 z-10 group-hover:scale-100 transition-all"></div>

    <div class="min-h-28">
        <UBadge class="rounded-full" variant="outline" color="blubrand">{{ product.brand }}</UBadge>
        <strong class="text-2xl block tracking-tight text-blubrand">{{ product.title }}</strong>
    </div>
</NuxtLink>

<strong class="text-xl tracking-tight text-black font-extrabold block">
    R$ {{ product.variations?.[putProduct.index]?.price_pix?.toLocaleString('pt-BR', {minimumFractionDigits: 2})}} <UKbd :ui="{base: 'text-[0.4em] relative -top-1'}">no pix</UKbd>
</strong>


<span class="text-sm text-muted block">Cores disponíveis:</span>
<UTooltip v-for="(color, index) in product.variations" :text="color.color">
    <div :class="['mr-2 inline-block h-6 cursor-pointer', putProduct.index === index ? 'border-2 border-blubrand': 'border border-gray-300']" @click="putProduct.index = index" >
        <div v-for="c in color.hex" class="w-5 h-full inline-block" :style="`background: ${c}`"></div>
    </div>
</UTooltip>
<span class="text-sm text-muted block mt-1">Tamanhos disponíveis:</span>
<UBadge
    variant="outline"
    color="neutral"
    size="sm"
    v-for="(size, index) in product.variations?.[putProduct.index]?.sizes.filter(i => i.stock > 0)"
    :class="['mr-1 mb-1 opacity-70 cursor-pointer', putProduct.size == size.size ? 'bg-blubrand text-white' : '']"
    :key="size.size"
    @click="putProduct.size = String(size.size)"
>
    {{ size.size }}
</UBadge>
<UTooltip :text="putProduct.size === null ? 'Selecione um Tamanho antes': 'Adicionar ao Carrinho'">
    <UButton block class="mt-4 p-3 cursor-pointer" variant="solid" color="blubrand" :disabled="putProduct.size == null" @click="addShoppingCart(product)">Adicionar</UButton>
</UTooltip>
</template>