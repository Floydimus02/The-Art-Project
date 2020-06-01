import Vue from "vue";
import axios from "axios";
import VueAxios from "vue-axios";
import { BootstrapVue } from "bootstrap-vue";
import { VBToggle } from "bootstrap-vue";
import { BIcon } from "bootstrap-vue";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-vue/dist/bootstrap-vue.css";
import App from "./App.vue";

Vue.use(VueAxios, axios);
Vue.use(BootstrapVue);

Vue.directive("b-toggle", VBToggle);
Vue.component("b-icon", BIcon);

Vue.config.productionTip = false;
new Vue({
  render: h => h(App)
}).$mount("#app");
