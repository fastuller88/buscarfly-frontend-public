<!-- <i18n>
{
  "es": {
    "home": "INICIO"
  },
  "en": {
    "home": "HOME"
  },
  "fr": {
    "home": "XXxxxxxxxx"
  }  
}
</i18n> -->
<template>
  <div id="menu">
    <div class="head">
      <v-navigation-drawer :ref="idMenu" right fixed v-model="drawer" app class="color-fondo" :style="[styleNaigation]">
        <v-layout wrap justify-space-between align-center pa-3>
          <v-flex text-xs-left my-auto>
            <Logo size="36px" fillColor="#fff"></Logo>
            <!-- <span class="logo-app white--text">{{APP_NAME}}</span> -->
          </v-flex>
          <v-spacer></v-spacer>
          <v-btn flat icon large>
            <v-icon large color="white" @click="changeView">close</v-icon>
          </v-btn>
          <v-flex xs12 text-xs-center mt-5>
            <v-list-tile @click="$router.push('/')">
              <v-list-tile-content class="text-xs-center">
                <v-list-tile-title class="title white--text text-xs-center">{{ $t('menu-home') }}</v-list-tile-title>
              </v-list-tile-content>
            </v-list-tile>
            <v-list-tile @click="$router.push('/booking/find')">
              <v-list-tile-content class="text-xs-center">
                <v-list-tile-title class="title white--text text-xs-center text-uppercase">{{ $t('menu-print') }}</v-list-tile-title>
              </v-list-tile-content>
            </v-list-tile>
          </v-flex>
        </v-layout>
      </v-navigation-drawer>
      <v-toolbar height="75px" style="margin:auto; background-color:transparent" class="elevation-0" v-if="$route.path != '/account/login' && $route.path != '/account/reset-password'
      && $route.path != '/account/reset'
      ">
        <v-toolbar-title>
          <v-layout wrap justify-space-between align-center>
            <!-- Para dispositivos moviles          -->
            <!--             <v-flex ma-0 pa-0 hidden-sm-and-up><a v-if="$route.path == '/' || $route.path == '/about-us'" class="caja-logo-pequeno" href="/">
              <span class="logo-small">{{APP_NAME}}</span></a>
            </v-flex> -->
            <v-flex style="margin:auto" pr-3>
              <router-link to="/">
                <v-layout row wrap>
                  <Logo size="36px" v-if="$vuetify.breakpoint.mdAndDown" :fillColor="color=='primary--text' ? '#132968' : color"></Logo>
                  <Logo size="40px" v-else :fillColor="color=='primary--text' ? '#132968' : color"></Logo>
                  <!--                   <span :class="'logonegativo font-weight-black ' +color">{{APP_NAME}}</span> -->
                </v-layout>
              </router-link>
            </v-flex>
            <!--             <a v-if="!($route.path == '/' || $route.path == '/about-us')" class="caja-logo2" href="/">
              <span class="logonegativo">{{APP_NAME}}</span>
            </a> -->
          </v-layout>
        </v-toolbar-title>
        <v-spacer></v-spacer>
        <v-flex hidden-md-and-up class="text-xs-right">
          <v-btn flat icon large>
            <v-icon @click.stop="changeView" color="#132968">fas fa-bars</v-icon>
          </v-btn>
        </v-flex>
        <div hidden-xs-only class="text-xs-right" style="max-width='250px">
          <v-spacer></v-spacer>
          <v-layout column wrap v-show="logoPartner && logoPartner!='none'" align-center justify-center>
            <v-flex xs12>
              <small class="gris--text"> {{ $t('menu-partner') }}</small>
            </v-flex>
            <v-flex xs12>
              <img height="28px" :src="logoPartner"></img>
            </v-flex>
          </v-layout>
        </div>
        <div class="menu hidden-sm-and-down" v-show="!logoPartner || logoPartner=='none'">
          <router-link to="/booking/find" class="ml-3">
            <span class="el-dropdown-link subheading font-weight-bold textpres--text">
             {{ $t('menu-print') }}
            </span>
          </router-link>
          <el-dropdown class="ml-3 mr-3" @command="cambiarIdioma" v-if="$route.path != '/admin'
                && $route.path != '/admin/routes/new'
                && $route.path != '/admin/schedule/search'
              ">
            <span class="el-dropdown-link subheading font-weight-bold textpres--text">{{idiomaSeleccionado}}
            </span>
            <el-dropdown-menu slot="dropdown" class="my-4">
              <el-dropdown-item :command="idioma[0].nombre">{{idioma[0].nombre}}</el-dropdown-item>
              <el-dropdown-item :command="idioma[1].nombre">{{idioma[1].nombre}}</el-dropdown-item>
              <el-dropdown-item :command="idioma[2].nombre">{{idioma[2].nombre}}</el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>
        </div>
      </v-toolbar>
    </div>
  </div v-if="$route.path == '/admin'">
</template>
<script>
require('../../static/css/style.css')
import Logo from "../../static/img/icons/buscarfly.vue"
import { URLWEB, APP_NAME } from '../app.config';
import store from '../store'
import _ from 'underscore'

export default {
  props: {
    // isOcupado: {default: false, type: Boolean},
    color: { default: '#fff', type: String },
    logoPartner: { default: 'none', type: String },
  },
  components: {
    Logo,
  },
  data() {
    return {
      idMenu: 1,
      wid: '',
      url: URLWEB,
      APP_NAME: APP_NAME,
      drawer: false,
      idiomaSeleccionado: "Español",
      styleNaigation: {
        'width': '300px',
        'transform': "translateX(300px)"
      },
      session: false,
      idioma: [
        { nombre: "Español", valor: "es" },
        { nombre: "English", valor: "en" },
        { nombre: "Français", valor: "fr" },
      ]
    }
  },
  methods: {
    changeView(wid = "0px") {
      this.drawer = !this.drawer
      if (this.drawer)
        this.styleNaigation["transform"] = 'translateX(0px)'
      else
        this.styleNaigation["transform"] = `translateX(${this.wid})`
    },
    cambiarIdioma(command) {
      // console.log(command)
      this.idiomaSeleccionado = command
      const locale = _.filter(this.idioma, idioma => {
        return idioma.nombre == command
      })

      this.$i18n.locale = locale[0].valor;
      localStorage.setItem('locale', this.$i18n.locale );
      console.log(this.$i18n.locale)
    },
    cambiarIdiomaDecrip(command) {
      this.idiomaSeleccionado = command
      const locale = _.filter(this.idioma, idioma => {
        return idioma.valor == command
      })
      this.idiomaSeleccionado = locale[0].nombre
    },    
    logout() {
      this.$store.dispatch('logout')
      this.session = this.$store.getters.isAuthenticated
      // console.log("Salir")
    }
  },

  created() {
    // console.log(this.$store.getters.isAuthenticated)
    this.session = this.$store.getters.isAuthenticated
    this.$i18n.locale = localStorage.getItem('locale') || 'es';
    this.cambiarIdiomaDecrip(this.$i18n.locale);


  },
  mounted() {
    this.wid = window.innerWidth + 'px';
    this.styleNaigation["width"] = this.wid;
    this.styleNaigation["transform"] = `translateX(${this.wid})`
    // console.log(this.styleNaigation)

  }
};

</script>
<style scoped>
.color-fondo {
  background: linear-gradient(302deg, #060f2c, #3e3a6b) ! important;
}

a {
  text-decoration-line: none;
  color: #606266;

}

.highlighted {
  font-weight: bold;
  font-size: 100;
}


.menu {
  border-radius: 8px 8px 8px 8px ! important;
  margin: 0 auto ! important;
  line-height: 1 ! important;
  font-weight: 500 ! important;
  text-align: right ! important;
  font-size: 14px ! important;
  background-color: #fff !important;
  height: 50px;
  padding-top: 16px;
  padding-bottom: 16px;

}

.el-dropdown-link {
  cursor: pointer;
  color: #24292e;
  font-size: 14.3px
}

.el-icon-arrow-down {
  font-size: 14px;
}

.el-dropdown-menu__item {
  font-family: Helvetica Neue, Helvetica, PingFang SC, Hiragino Sans GB, Microsoft YaHei, SimSun, sans-serif;
}


.caja-logo-navigation {
  height: 100px;
}

.logonegativo {
  font-family: 'Dosis', sans-serif;
  font-size: 45px ! important;
  /*letter-spacing: -.07em ! important;*/
  font-weight: 300;
  /*font-style: italic;*/
  color: #fff;
  padding: 5px;
}

.navigation-drawer {
  width: 100% !
}

</style>
