<template>
  <div id="menu" 
  v-if="
  $route.path != '/admin/routes/new'
  && $route.path != '/admin/schedule/search'
  && $route.path != '/admin'
  "
  >
    <div class="head">
    <v-navigation-drawer
      fixed
      v-model="drawer"
      app
      disable-resize-watcher
    >
        <v-layout wrap justify-space-between align-center>  
          <v-flex class="caja-logo-navigation" text-xs-center> 
        </v-flex>  
        </v-layout>   
      <v-list dense>
     
        <v-list-tile @click="$router.push('/')">
          <v-list-tile-content>
            <v-list-tile-title class="body-2 gris--text">Buscarfly</v-list-tile-title>
          </v-list-tile-content>
        </v-list-tile>
        <v-list-tile @click="$router.push('/infocom')">
          <v-list-tile-content>
            <v-list-tile-title class="body-2 gris--text">¿Eres una empresa de transporte?</v-list-tile-title>
          </v-list-tile-content>
        </v-list-tile>        
        <v-list-tile @click="">
          <v-list-tile-content>
            <v-list-tile-title class="body-2 gris--text">Idioma</v-list-tile-title>
          </v-list-tile-content>
        </v-list-tile>
      </v-list>
    </v-navigation-drawer>      
      <v-toolbar height="75px" 
      style="margin:auto; background-color:transparent" 
      class="elevation-0 pr-2"
      v-if="$route.path != '/account/login' && $route.path != '/account/reset-password'
      && $route.path != '/account/reset'
      "      
      >      
        <v-toolbar-title>
          <v-layout wrap justify-space-between align-center>  
          <!-- Para dispositivos moviles          -->
            <v-flex ma-0 pa-0 hidden-sm-and-up><a v-if="$route.path == '/' || $route.path == '/about-us'" class="caja-logo-pequeno" href="/">
              <span class="logo-small">buscarfly</span></a>
            </v-flex>  
            <v-flex style="margin:auto" hidden-xs-only><a v-if="$route.path == '/' || $route.path == '/about-us'" class="caja-logo2" href="/">
              <span class="logo">buscarfly</span>
            </a>
            </v-flex>   
            <a v-if="!($route.path == '/' || $route.path == '/about-us')" class="caja-logo2" href="/">
              <span class="logonegativo">buscarfly</span>
            </a>  
          </v-layout>          
        </v-toolbar-title>
        <v-spacer></v-spacer> 


          <v-flex hidden-sm-and-up class="text-xs-right">
            <v-toolbar-side-icon  color="white" @click.stop="drawer = !drawer"></v-toolbar-side-icon>   
          </v-flex>  



        <v-flex hidden-xs-only class="text-xs-right" 
        v-if="$route.path != '/booking'  && $route.path != '/timeout' 
        && $route.path != '/account/login' 
        && $route.path != '/account/reset-password'
        && $route.path != '/account/reset'        
        "
        >
          <div class="menu" >   
            <el-dropdown class="ml-3" 
            v-if="$route.path != '/admin'
              && $route.path != '/admin/routes/new'
              && $route.path != '/admin/schedule/search'
            ">
              <span class="el-dropdown-link">¿Eres una empresa de transporte?
              </span>
              <el-dropdown-menu slot="dropdown"  class="my-4">
                <el-dropdown-item class="py-3">
                 <v-layout
                    row
                    wrap
                   >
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
              </el-dropdown-menu>
            </el-dropdown>

            <el-dropdown class="ml-3 mr-3"  @command="cambiarIdioma" 
              v-if="$route.path != '/admin'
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
            </el-dropdown>

            <el-dropdown v-show="session" class="mr-3">
              <span class="el-dropdown-link">Empresa</span>
              <el-dropdown-menu slot="dropdown" class="my-4">
                <el-dropdown-item>
                  <el-button @click="logout" type="text">Salir <i class="el-icon-circle-close el-icon-right" /></el-button>
                </el-dropdown-item>
              </el-dropdown-menu>
            </el-dropdown>

            
          </div>  
        </v-flex>                
      </v-toolbar>
    </div>
  </div v-if="$route.path == '/admin'">

</template>    

<style scoped>
  a{
    text-decoration-line: none;
    color:#606266;
    
  } 
  .highlighted {
    font-weight: bold;
    font-size: 100;
  }
  .logo{
    font-family: 'Montserrat', sans-serif;
    font-size: 32px;
    letter-spacing: -.07em;
    font-weight: bold;
    font-style: italic;
    color: white;
  }  
  .logo-small{
    font-family: 'Montserrat', sans-serif;
    font-size: 30px;
    letter-spacing: -.07em;
    font-weight: bold;
    font-style: italic;
    color: white;
  }    
  .logonegativo{
    font-family: 'Montserrat', sans-serif;
    font-size: 30px;
    letter-spacing: -.07em;
    font-weight: bold;
    font-style: italic;
    color: #431195
  }    
  .caja-logo{
    background:#431195;
    padding:7px;
    margin-right: 1px;
    border-radius:4px;
    color:#fff;
  }
  .caja-logo2{
    background:transparent;
    padding:7px;
    margin-right: 1px;
    border-radius:4px;
    color:#303641;
    margin: auto;
  }  
  .caja-logo-pequeno{
    background:transparent;
    padding-right: 10px
  }    
  .menu{
    border-radius: 4px 4px 4px 4px ! important;
    margin: 0 auto ! important;
    line-height: 1 ! important;
    font-weight: 500 ! important;
    text-align: center ! important;
    font-size: 14px ! important;
    background-color: #fff;
    height: 40px;
    padding-top:14px;
    padding-bottom: 14px;

  }
  .el-dropdown-link {
    cursor: pointer;
    color: grey;
  }
  .el-icon-arrow-down {
    font-size: 14px;
  }  

  .el-dropdown-menu__item{
    font-family: Helvetica Neue,Helvetica,PingFang SC,Hiragino Sans GB,Microsoft YaHei,SimSun,sans-serif;
  }
  .caja-logo-navigation{
    background-color: #ff595e;
    height: 100px;
  }  

</style>

<script >
  import { URLWEB } from '../app.config';
  import store from '../store'

  export default {  
    data () {   
      return {
        url: URLWEB,
        drawer: false,
        idiomaSeleccionado: "Español",
        session: false,
        idioma: [
            {nombre: "Español", valor: "es"},
            {nombre: "Inglés", valor: "en"},
            {nombre: "Francés", valoro: "fr"},
        ]
      }
    },
    methods: {
      cambiarIdioma(command){
        this.idiomaSeleccionado = command
      },
      logout(){
        this.$store.dispatch('logout')
        this.session = this.$store.getters.isAuthenticated
        console.log("Salir")
      }
    },    

    created() {
      console.log(this.$store.getters.isAuthenticated)
      this.session = this.$store.getters.isAuthenticated

    }
  }


</script>