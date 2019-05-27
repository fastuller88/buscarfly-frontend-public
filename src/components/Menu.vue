<template>
  <div id="menu">
    <div class="head">
      <v-navigation-drawer :ref="idMenu" right fixed v-model="drawer" app class="color-fondo" :style="[styleNaigation]">
        <v-layout wrap justify-space-between align-center pa-3>
          <v-flex text-xs-left my-auto>
            <Logo size="28px" fillColor="#fff"></Logo>
            <!-- <span class="logo-app white--text">{{APP_NAME}}</span> -->
          </v-flex>
          <v-spacer></v-spacer>
          <v-icon color="white" @click="changeView">close</v-icon>
          <v-flex xs12 text-xs-center mt-5>
            <v-list-tile @click="$router.push('/')">
              <v-list-tile-content class="text-xs-center">
                <v-list-tile-title class="title white--text text-xs-center">INICIO</v-list-tile-title>
              </v-list-tile-content>
            </v-list-tile>
          </v-flex>
          <!--           <v-flex xs12 text-xs-center>
            <v-list-tile @click="$router.push('/features')">
              <v-list-tile-content>
                <v-list-tile-title class="title white--text text-xs-center">SABER MÁS</v-list-tile-title>
              </v-list-tile-content>
            </v-list-tile>
          </v-flex>
          <v-flex xs12 text-xs-center>
            <v-list-tile @click="$router.push('/account/signup')">
              <v-list-tile-content>
                <v-list-tile-title class="title white--text text-xs-center">REGISTRARME</v-list-tile-title>
              </v-list-tile-content>
            </v-list-tile>
          </v-flex>
          <v-flex xs12 text-xs-center>
            <v-list-tile @click="$router.push('/account/login')">
              <v-list-tile-content>
                <v-list-tile-title class="title white--text text-xs-center">INICIAR SESIÓN</v-list-tile-title>
              </v-list-tile-content>
            </v-list-tile>
          </v-flex> -->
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
                  <Logo size="28px" v-if="$vuetify.breakpoint.mdAndDown" :fillColor="color=='primary--text' ? '#132968' : color"></Logo>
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
        <v-flex hidden-sm-and-up class="text-xs-right">
          <v-icon @click.stop="changeView" color="primary">menu</v-icon>
        </v-flex>
        <div hidden-xs-only class="text-xs-right" style="max-width='250px">
          <v-spacer></v-spacer>
          <v-layout column wrap v-show="logoPartner && logoPartner!='none'" align-center justify-center>
            <v-flex xs12>
              <small class="gris--text">Asociado con</small>
            </v-flex>
            <v-flex xs12>
              <img height="28px" :src="logoPartner"></img>
            </v-flex>
          </v-layout>
        </div>
        <!--            <el-dropdown class="ml-3">
              <a href="/account/login">
                <span class="el-dropdown-link">Iniciar sesión
                </span>
              </a>  -->
        <!--               <el-dropdown-menu slot="dropdown" class="my-4">
                <el-dropdown-item class="py-3">
                  <v-layout row wrap>
                    <a href="/infocom">
                       <v-flex xs10 style="line-height: normal !important">
                          <span class="body-2 highlighted">Vende boletos</span> <br/>
                          <br/><span class="caption">Administra tu flota de transporte <br/> y empieza a vender boletos por internet</span>
                       </v-flex>
                     </a>
                    <v-flex xs2 class="text-xs-center"> <a href="/infocom">
                         <img height="70px" :src="url+'static/img/ilustraciones/undraw_make_it_rain.svg'"></img></a>
                    </v-flex>
                  </v-layout>
                </el-dropdown-item>
                <a href="/account/login">
                <el-dropdown-item>
                  <span class="body-2 highlighted">Iniciar sesión como transportista</span>
                 </el-dropdown-item>
               </a>
              </el-dropdown-menu> -->
        <!--             </el-dropdown>
            <el-dropdown class="ml-3 mr-3" @command="cambiarIdioma" v-if="$route.path != '/admin'
                && $route.path != '/admin/routes/new'
                && $route.path != '/admin/schedule/search'
              ">
              <span class="el-dropdown-link">{{idiomaSeleccionado}}
              </span>
              <el-dropdown-menu slot="dropdown" class="my-4">
                <el-dropdown-item :command="idioma[0].nombre">{{idioma[0].nombre}}</el-dropdown-item>
                <el-dropdown-item :command="idioma[1].nombre">{{idioma[1].nombre}}</el-dropdown-item>
                <el-dropdown-item :command="idioma[2].nombre">{{idioma[2].nombre}}</el-dropdown-item>
              </el-dropdown-menu>
            </el-dropdown> -->
      </v-toolbar>
    </div>
  </div v-if="$route.path == '/admin'">
</template>
<script>
require('../../static/css/style.css')
import Logo from "../../static/img/icons/buscarfly.vue"
import { URLWEB, APP_NAME } from '../app.config';
import store from '../store'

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
        { nombre: "Inglés", valor: "en" },
        { nombre: "Francés", valoro: "fr" },
      ]
    }
  },
  methods: {
    changeView(wid="0px"){
      this.drawer = !this.drawer
      if(this.drawer)
        this.styleNaigation["transform"] = 'translateX(0px)'
      else
        this.styleNaigation["transform"] = `translateX(${this.wid})`
    },
    cambiarIdioma(command) {
      this.idiomaSeleccionado = command
    },
    logout() {
      this.$store.dispatch('logout')
      this.session = this.$store.getters.isAuthenticated
      console.log("Salir")
    }
  },

  created() {
    console.log(this.$store.getters.isAuthenticated)
    this.session = this.$store.getters.isAuthenticated

  },
  mounted() {
    this.wid = window.innerWidth + 'px';
    this.styleNaigation["width"] = this.wid;
    this.styleNaigation["transform"] = `translateX(${this.wid})`
    console.log(this.styleNaigation)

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
  border-radius: 4px 4px 4px 4px ! important;
  margin: 0 auto ! important;
  line-height: 1 ! important;
  font-weight: 500 ! important;
  text-align: right ! important;
  font-size: 14px ! important;
  background-color: #fff !important;
  height: 40px;
  padding-top: 14px;
  padding-bottom: 14px;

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
