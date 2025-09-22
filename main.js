let App = {
  data() {
    return {
      products: [],
      searchQuery: "",
      showCart: false,
      cart: []   
    }
  },
  computed: {
    filteredProducts() {
      return this.products.filter(pro => 
        pro.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        pro.description.toLowerCase().includes(this.searchQuery.toLowerCase())
      );
    },
    grandTotal() {
  return this.cart.reduce((sum, item) => sum + item.price * item.count, 0);
}

  },
  methods: {
    async getProducts() {
      try {
        let res = await fetch("https://fakestoreapi.com/products");
        let data = await res.json();
        this.products = data;
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    },
    addToCart(pro) {
  if (pro.rating.count > 0) {
    let existing = this.cart.find(item => item.id === pro.id);
    if (existing) {
      existing.count++;
    } else {
      this.cart.push({ ...pro, count: 1 });
    }

    pro.rating.count--;
  } else {
    alert("Out of stock!");
  }
},
removeFromCart(id) {
  this.cart = this.cart.filter(item => item.id !== id);
}

  },
  mounted() {
    this.getProducts();
  }
}

Vue.createApp(App).mount('#App');
