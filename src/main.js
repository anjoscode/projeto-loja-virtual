import Vue from 'vue';
import App from './App.vue';
import store from './store'; // Importando a store Vuex [cite: 95]

new Vue({
  render: h => h(App),
  store, // Integrando a store ao Vue [cite: 98]
}).$mount('#app');