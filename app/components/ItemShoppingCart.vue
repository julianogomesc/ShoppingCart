<script setup lang="ts">
import type { shoppingCart } from '~/types/shoppingCart'
const shopping = useShoppingCart()
const props = defineProps<{
  product: shoppingCart
}>()

function deleteItem(item: shoppingCart){
    shopping.removeItem(item.productId, item.size ?? null)
}
</script>

<template>
<div class="col-span-2">
    <UAvatar :src="`/images/${product.images[0]}`" :ui="{root: 'rounded-md min-h-20 w-full'}"></UAvatar>
</div>
<div class="col-span-6">
    <strong class="block">{{product.title}}</strong>
    <div class="flex justify-items-start gap-4">
        <span class="table text-muted text-[0.7em]">
            Tamanho: {{ product.size }}
        </span>
        <span class="table pr-3 text-muted text-[0.7em]">
            Cor: {{ product.color }}
        </span>
    </div>
    <div class="w-full pt-1.5">
        <UInputNumber class="max-w-22" v-model="product.qtde" :min="1" size="sm" variant="soft" color="blubrand" :increment="{
      color: 'blubrand',
      variant: 'soft',
      size: 'xs',
      class: 'cursor-pointer'
    }"
    :decrement="{
      color: 'blubrand',
      variant: 'soft',
      size: 'xs',
      class: 'cursor-pointer'
    }" />
    </div>
</div>
<div class="col-span-3">
    <strong>R$ {{product.price_pix?.toLocaleString('pt-BR', {minimumFractionDigits: 2}) || product.price_discount?.toLocaleString('pt-BR', {minimumFractionDigits: 2})}}</strong>
    <span class="block text-mutted text-[0.7em]">Valor Unitário</span>
</div>
<div class="col-span-1">
    <UTooltip :delay-duration="0" text="Remover Ítem">
        <UButton icon="i-lucide-trash" class="cursor-pointer bg-red-500 hover:bg-red-700" size="sm" @click="deleteItem({...product, size: product.size ?? null})"></UButton>
    </UTooltip>
</div>
</template>