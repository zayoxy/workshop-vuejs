import { createApp } from "vue";

export const app = createApp({
  data() {
    return {
      title: "Achat de café Nespresso",
      description: "Le meilleur café pour vos pauses !",
      image: "assets/images/colombia_tasse.png",
      stock: 2,
      onSale: true,
      details: [
        {
          id: 1,
          text: "Doux",
          color: "#6C99C6",
        },
        {
          id: 2,
          text: "Harmonieux",
          color: "#cdb493ff",
        },
        {
          id: 3,
          text: "Arabica 100%",
          color: "#453c31ff",
        },
      ],
      carouselImages: [
        {
          id: 1,
          text: "Capsule 1",
          image: "./assets/images/colombia.png",
        },
        {
          id: 2,
          text: "Capsule 2",
          image: "./assets/images/colombia_de_cote.png",
        },
        {
          id: 3,
          text: "Tasse",
          image: "./assets/images/colombia_tasse.png",
        },
        {
          id: 4,
          text: "Paquet",
          image: "./assets/images/colombia_paquet.png",
        },
      ],
      paquets: [
        { id: 1, quantity: 2, price: 5.99 },
        { id: 2, quantity: 4, price: 2.99 },
        { id: 3, quantity: 1, price: 9.99 },
      ],
      cart: 0,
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

    updateImage(image) {
      this.image = image;
    },
  },
});
