<script setup lang="ts">
const openSlideOver = ref(false)
const shopping = useShoppingCart()
const cart = computed(() => shopping.cart)

const totalItems = computed(() => {
    return cart.value.reduce((total, item) => total + item.qtde, 0)
})

const total = computed(() => {
    return cart.value.reduce((acc, item) => acc + ((item.price_pix ?? item.price_discount ?? item.original_price) * item.qtde), 0)
})
</script>

<template>
    <UContainer class="max-w-full bg-white border-b border-gray-100 py-3">
        <UContainer>
            <div class="flex justify-between items-center">
                <NuxtLink to="/">
                    <img src="/images/shoestore.webp" alt="ShoeStore" class="w-auto h-auto">
                </NuxtLink>
                <USlideover title="Carrinho de Compras" direction="right" :ui="{overlay: 'fixed inset-0 bg-black/60'}" v-model:open="openSlideOver">
                    <UChip :text="totalItems" size="3xl" color="blubrand" position="bottom-left" :ui="{base: 'h-4 w-4 left-1 bottom-1'}" >
                        <UButton class="text-gray-600 table px-2.5 pt-2 pb-1.5 bg-gray-100 rounded-full hover:bg-blubrand-dark hover:text-white transition-all cursor-pointer">
                            <UIcon name="i-lucide-shopping-cart" />
                        </UButton>
                    </UChip>
                    <template #body>
                        <div v-if="cart.length > 0" class="grid grid-cols-12 gap-3 border-b border-gray-100 pb-3 mb-3" v-for="itemCart in cart" :key="itemCart.productId">
                            <ItemShoppingCart :product="itemCart" />
                        </div>
                        <UAlert v-else title="Seu Carrinho está Vazio!" variant="soft" color="neutral" icon="i-lucide-package-x" description="Adicione ítens ao seu carrinho..."></UAlert>
                    </template>
                    <template #footer>
                        <div class="w-full">
                            <div class="grid grid-cols-12 gap-3">
                                <div class="col-span-6">
                                    <UButton color="blubrand" variant="outline" class="py-2 px-4 cursor-pointer">
                                        Finalizar Compra <UIcon name="i-lucide-arrow-right" class="ml-2" />
                                    </UButton>
                                </div>
                                <div class="col-span-6 text-right flex items-center justify-end">
                                    <span>*Total: </span><strong>R${{total.toLocaleString('pt-BR', {minimumFractionDigits: 2})}}</strong>
                                </div>
                            </div>            
                        </div>
                    </template>
                </USlideover>
            </div>
        </UContainer>
    </UContainer>
</template>