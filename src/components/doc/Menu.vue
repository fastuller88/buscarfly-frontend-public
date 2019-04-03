<template>
  <div>
    <v-flex hidden-md-and-up class="text-xs-right">
      <v-toolbar-side-icon color="white" @click.stop="drawer = !drawer"></v-toolbar-side-icon>
    </v-flex>
    <v-navigation-drawer fixed v-model="drawer" app disable-resize-watcher class="color-fondo">
      <v-layout wrap justify-space-between align-center pa-3>
        <v-flex xs12 text-xs-center my-3>
          <span class="title text-telluric-blue text-xs-center font-weight-black">ADMINISTRACION</span>
        </v-flex>        
        <v-flex xs12  text-xs-center v-for="(item, index) in items">
          <v-list-tile @click="toggle(index)">
            <v-list-tile-content class="text-xs-center">
              <v-list-tile-title class="title white--text text-xs-center">{{ item.title }}</v-list-tile-title>
            </v-list-tile-content>
          </v-list-tile>
        </v-flex>
        <v-flex xs12 text-xs-center my-3>
          <span class="title text-telluric-blue text-xs-center font-weight-black">CONFIGURACION</span>
        </v-flex>
        <v-flex xs12  text-xs-center v-for="(item, index) in items_settings">
          <v-list-tile @click="toggle(index)">
            <v-list-tile-content class="text-xs-center">
              <v-list-tile-title class="title white--text text-xs-center">{{ item.title }}</v-list-tile-title>
            </v-list-tile-content>
          </v-list-tile>
        </v-flex>        
      </v-layout>
    </v-navigation-drawer>
    <v-flex xs12 hidden-sm-and-down>
      <div :class="'fixed' + menu">
        <v-layout row wrap align-center>
          <v-flex xs12 text-xs-left my-auto>
            <router-link to="/" class="caja-logo2 px-1">
              <Logo size="31px" fillColor="#5468FF"></Logo> <span class="logo-app">{{APP_NAME}}</span>
            </router-link>
          </v-flex>
        </v-layout>
        <div class="card-busqueda">
          <v-toolbar flat color="greygit gris--text " height=44 class="pl-0">
            <v-toolbar-title class="pl-0 ml-0">
              <span class="body-1 font-weight-bold">
                Administración
              </span>
            </v-toolbar-title>
          </v-toolbar>
          <v-divider></v-divider>
          <v-list dense>
            <template v-for="(item, index) in items">
              <v-list-tile ripple @click="toggle(index)">
                <v-list-tile-content>
                  <v-list-tile-title :class="index == active ?  classActive : classList">
                    <!-- <v-icon class="mr-2">{{item.icon}}</v-icon> -->{{ item.title }}</v-list-tile-title>
                </v-list-tile-content>
              </v-list-tile>
              <v-divider v-if="index + 1 < items.length" :key="index"></v-divider>
            </template>
          </v-list>
          <v-toolbar flat color="greygit gris--text " height=44 class="pl-0">
            <v-toolbar-title class="pl-0 ml-0">
              <span class="body-1 font-weight-bold">
                Configuración
              </span>
            </v-toolbar-title>
          </v-toolbar>
          <v-divider></v-divider>
          <v-list dense>
            <template v-for="(item, index) in items_settings">
              <v-list-tile ripple @click="toggleSettings(index)">
                <v-list-tile-content>
                  <v-list-tile-title :class="getClass(index)">{{ item.title }}</v-list-tile-title>
                </v-list-tile-content>
              </v-list-tile>
              <v-divider v-if="index + 1 !== items_settings.length"></v-divider>
            </template>
          </v-list>
        </div>
      </div>
    </v-flex>
  </div>
</template>
<script>
import { APP_NAME } from "../../app.config"
require('../../../static/css/style.css');
require('../../../static/css/style_doc.css');
import Logo from "../../../static/img/icons/tururuta.vue"
export default {
  props: ['active'],
  components: { Logo },
  data() {

    return {
      APP_NAME: APP_NAME,
      selected: [2],
      drawer: false,
      classActive: 'text-nebula-blue body-1 font-weight-regular',
      classList: 'text-cosmos-black body-1 font-weight-thin',
      items: [
        { title: 'Principal', icon: 'home', url: '/doc/' },
        { title: 'Lugares', icon: 'question_answer', url: 'places' },
        { title: 'Rutas', icon: 'question_answer', url: 'routes' },
        { title: 'Precios', icon: 'question_answer', url: 'prices' },
        { title: 'Unidades', icon: 'question_answer', url: 'transport' },
        { title: 'Plantillas', icon: 'question_answer', url: 'templates' },
        { title: 'Planificación', icon: 'question_answer', url: 'timetables' },
        { title: 'Usuarios', icon: 'question_answer', url: 'users' },
        { title: 'Boletería', icon: 'question_answer', url: 'ticketshop' },
        { title: 'Consulta de Boletos', icon: 'question_answer', url: 'ticket' },
        { title: 'Dashboard', icon: 'question_answer', url: 'tablero' },
        // { title: 'Apariencia', icon: 'question_answer' },
        // { title: 'Servicios externos', icon: 'question_answer' },
      ],
      items_settings: [
        { title: 'General', icon: 'question_answer', url: 'profile' },
        { title: 'Empresa', icon: 'question_answer', url: 'company' },
        { title: 'Método de Pago', icon: 'question_answer', url: 'payout' },
        { title: 'Términos del Servicio', icon: 'question_answer', url: 'terms' },
      ],
      right: null
    }
  },
  computed: {
    menu() {
      switch (this.$vuetify.breakpoint.name) {
        case 'xs':
          return 'medium'
        case 'sm':
          return 'medium'
        case 'md':
          return 'medium'
        case 'lg':
          return 'full'
        case 'xl':
          return 'full'
      }
    }
  },
  methods: {
    getClass(index){
      let cal = this.active - this.items.length;
      return cal == index ?   this.classActive : this.classList;
    },
    toggle(index) {
      this.$router.push(this.items[index].url)
    },
    toggleSettings(index) {
      this.$router.push(this.items_settings[index].url)
    }    
  }
};

</script>
<style scoped>
.full {
  width: 280px;
}

.medium {
  width: 180px;
}


.text-nebula-blue {
  color: #5468ff;
}
.color-fondo{
  background: linear-gradient(302deg, #060f2c, #3e3a6b) ! important;
}
</style>
