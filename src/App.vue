<template>
  <div id="app">
    <h1>Loja Virtual da Empresa Q</h1>
    
    <p>Total de itens no carrinho: {{ cartItemCount }}</p>
    
    <button @click="adicionarProduto">Adicionar Produto ao Carrinho</button>
  </div>
</template>

<script>
export default {
  computed: {
    // Acessa o getter da store
    cartItemCount() {
      return this.$store.getters.cartItemCount;
    }
  },
  methods: {
    adicionarProduto() {
      // Dispara a action 'addToCart' com um produto fictício
      const produto = { id: 1, nome: 'Produto Exemplo' };
      this.$store.dispatch('addToCart', produto);
    }
  }
};
</script>