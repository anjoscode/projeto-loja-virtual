import Vue from 'vue';
import Vuex from 'vuex';

Vue.use(Vuex);

export default new Vuex.Store({
  state: {
    cart: [], // Estado inicial do carrinho [cite: 104]
  },
  mutations: {
    ADD_TO_CART(state, product) { // Mutation para modificar o estado [cite: 110]
      state.cart.push(product); // Adiciona o item ao array do carrinho [cite: 111]
    },
  },
  actions: {
    addToCart({ commit }, product) { // Ação que dispara a mutation [cite: 117]
      commit('ADD_TO_CART', product); // Interface com a store [cite: 118]
    },
  },
  getters: {
    cartItemCount: state => { // Getter para acessar o estado [cite: 124]
      return state.cart.length; // Retorna o total de itens [cite: 125]
    },
  }
});