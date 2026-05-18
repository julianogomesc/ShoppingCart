// stores/shoppingCart.ts
import { defineStore } from 'pinia'
import type { shoppingCart } from '~/types/shoppingCart'

export const useShoppingCart = defineStore('shopping-cart', {
    state: () => ({
        cart: [] as shoppingCart[]
    }),
    actions: {
        addItem(newItem: shoppingCart) {
            const existingItem = this.cart.find(
                item =>
                    item.productId === newItem.productId &&
                    item.variationId === newItem.variationId &&
                    item.size === newItem.size
            )

            if (existingItem) {
                existingItem.qtde += newItem.qtde
            } else {
                this.cart.push(newItem)
            }
        },

        removeItem(id: number, size: string | null) {
            const index = this.cart.findIndex(item => item.productId === id && item.size === size)
            if (index !== -1) {
                this.cart.splice(index, 1)
            }
        },
    },
    persist: {
        storage: {
            getItem: (key: string) => sessionStorage.getItem(key),
            setItem: (key: string, value: string) => sessionStorage.setItem(key, value),
        }
    }
})