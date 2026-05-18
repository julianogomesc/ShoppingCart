<script setup lang="ts">
import type { Products } from '~/types/products'
const { data: products, pending, error } = await useFetch<Products[]>('/data/products.json', {server: false})

</script>

<template>
    <UContainer class="my-5">
        <div class="grid grid-cols-12 gap-6">
            <div class="col-span-12 md:col-span-3" v-for="item in products" :key="item.id">
                <ItemProduct :product="item" />
            </div>
        </div>
    </UContainer>
</template>