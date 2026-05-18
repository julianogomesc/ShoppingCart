<script setup lang="ts">
const route = useRoute()
import type { Products } from '~/types/products'
const { data: jsonFile, pending, error } = await useFetch<Products[]>('/data/products.json', {server: false})
const product = computed(() => {
    return jsonFile.value?.find(i => i.slug_brand === route.params.brand && i.slug_category === route.params.category && i.slug_subcategory === route.params.subcategory && i.slug === route.params.slug)
})
</script>

<template>
    <UContainer class="py-5">
        <h1 class="text-3xl text-black">
            {{ product?.title }}
        </h1>
    </UContainer>
</template>