import {create} from 'zustand'

export const useCartStore = create((set, get) => ({
  items: [],

  addItem: (product, size) => {
    // 1) Clonamos el array actual
    const items = [...get().items]

    // 2) Buscamos un ítem con mismo id **y** misma talla
    const idx = items.findIndex(item =>
      item.id === product.id && item.size === size
    )

    if (idx > -1) {
      // 3a) Ya existe: incrementamos cantidad
      items[idx].quantity += 1
    } else {
      // 3b) No existe: lo añadimos con cantidad 1
      // → necesitamos saber la ruta glb de esa talla
      const glbEntry = product.glb.find(g => g.size === size)?.glb || ''
      items.push({
        id:      product.id,
        name:    product.name,
        price:   product.price,
        img:     product.img,
        size,                      // la talla elegida
        glb:     glbEntry,         // ruta al GLB correcto
        quantity: 1
      })
    }

    // 4) Guardamos el carrito actualizado
    set({ items })
  },

  removeItem: (productId, size) => {
    set({
      items: get().items.filter(item =>
        !(item.id === productId && item.size === size)
      )
    })
  },

  updateQuantity: (productId, size, quantity) => {
    const items = get().items.map(item =>
      item.id === productId && item.size === size
        ? { ...item, quantity: Math.max(1, quantity) }
        : item
    )
    set({ items })
  },

  clearCart: () => set({ items: [] }),

  getTotalPrice: () =>
    get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),
}))
