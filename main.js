import { createApp } from "vue";

export const app = createApp({
  data() {
    return {
      action: "Achat de café",
      brand: "Nespresso",
      description: "Le meilleur café pour vos pauses !",

      cart: 0,
      stock: 2,

      styles: {
        roundButton: {
          borderRadius: "20px",
          padding: "10px",
          backgroundColor: "rgb(0, 114, 180)",
          color: "white",
          cursor: "pointer",
        },
      },
    };
  },
  methods: {
    addToCart() {
      this.cart += 1;
      this.stock -= 1;
    },

    removeFromCart() {
      this.cart -= 1;
      this.stock += 1;
    },
  },

  computed: {
    // Computed properties can be used like data properties but are calculated/computed, meaning their value depends on other data properties
    title() {
      return this.action + " " + this.brand;
    },

    isStockEmpty() {
      return this.stock <= 0;
    },

    isCartEmpty() {
      return this.cart <= 0;
    },
  },
});
