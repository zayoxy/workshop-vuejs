import { app } from "../main.js";

app.component("product-display", {
  props: {
    premium: {
      type: Boolean,
      required: true,
    },
  },
  template:
    /*html*/
    `
    <img height="200" v-bind:src="image" />

    <div>
      <h2>Stock</h2>
      <p v-if="stock > 10">Disponible</p>
      <p v-else-if="stock <= 10">Peu de stock</p>
    </div>

    <div>
      <h2>Promotion</h2>
      <p v-if="onSale">En vente !</p>
      <p v-else="onSale">Rupture de stock</p>
    </div>

    <div>
      <h2>Liste d'arômes</h2>
      <ul>
        <li v-for="detail in details" :key="detail.id" :style="{ color: detail.color }">{{ detail.text }}</li>
      </ul>
    </div>
    <p>Shipping: {{ shipping }}</p>

    <h2>Carousel d'images</h2>
    <div>
      <span v-for="(carouselImage, index) in carouselImages" :key="carouselImage.id" @mouseover="updateSelectedImage(index)">
        <img height="50" alt="carouselImage.text" :src="carouselImage.image" />
      </span>
    </div>

    <h2>Liste de paquets</h2>
    <table>
      <tr>
        <th>Quantité</th>
        <th>Prix</th>
      </tr>
      <tr v-for="paquet in paquets" :key="paquet.id">
        <td>{{ paquet.quantity }}</td>
        <td>{{ paquet.price }} CHF</td>
      </tr>
    </table>
    `,

  data() {
    return {
      stock: 4,
      selectedImage: 0,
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
    };
  },

  methods: {
    updateSelectedImage(index) {
      this.selectedImage = index;
    },
  },

  computed: {
    image() {
      return this.carouselImages[this.selectedImage].image;
    },

    shipping() {
      if (this.premium) {
        return 2.99;
      }

      return "Free";
    },
  },
});
