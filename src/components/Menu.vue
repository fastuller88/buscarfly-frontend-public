<template>
  <div id="menu" 
  v-if="
  $route.path != '/admin/routes/new'
  && $route.path != '/admin/schedule/search'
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
            <svg height="100px" enable-background="new 0 0 841.9 595.3" viewBox="0 0 841.9 595.3" xmlns="http://www.w3.org/2000/svg">
            <path class="st0" d="M562.7,349.8l-62-56.9c0,0-11.5-7.5-1-19.5l66-62.1c0.8-0.7,4.8-4.6,6.7-12.2c2.3-9.1,0.8-19.7-4.5-31.4
              c-1.1-2.9-7.9-20.6-21.9-38.5c-20.3-26-46.1-39.8-74.6-39.8H339.7c0,0-15.1-0.5-14.4,14l-0.1,7.6c1,11.2-5.5,5-5.5,5l-30.4-23.8
              c-3.5-1.9-6.8-2.8-9.9-2.8c-9.7,0-15.2,6.5-15.6,15.2l0,0.2v354.2c0,0,3.4,25.2,27.4,7l24.1-21.2c9.3-6.5,10.2,1.7,10.2,1.7
              c0.2,7-1,26.4,13.7,26.1l140.1,0c0.8,0,19.2-0.5,39.9-12.1c18.8-10.5,43.2-32.4,53.3-77.5c0.1-0.2,0.2-0.4,0.3-0.7
              C575.9,373.6,575,360.4,562.7,349.8z M325.4,168L325,394.1c0,0,1.3,8.4-5,14.2l-22,18c0,0-8.8,5.2-8.7-9.5V135c0.9-11.8,9-4.2,9-4.2
              l23.2,24.6C321.3,155.3,326.8,160.3,325.4,168z M350.1,146.1v-26.8c0.1,0-0.7-6.8,7.1-6.8h119.5c0,0,49.9-1.9,74.4,62.6
              c0,0,7.1,13.7,0,20.5l-71.9,68c-5.1,2.1-8.8,0.8-10.3-0.2c0.1,0.1,0.1,0.1,0.2,0.2l-0.2-0.2c-0.9-0.5-1.1-0.9-0.5-0.5l-107.9-99.6
              C350,155.5,350.1,146.1,350.1,146.1z M360.1,192.1l91.1,84.7c6,6.4,0,10.7,0,10.7L356.8,377c0,0-6.7,5.2-6.7-7.1v-175
              C350.1,194.9,350.6,183.3,360.1,192.1z M553.7,384.8c0,0-12.7,53.1-57.7,64.9c0,0-3.8,1.5-17.5,3.1l-119.2-0.2c-9.9,1-9.2-10-9.2-10
              v-23c0,0-0.8-8,6.4-13.7l105.7-97.4c10.5-11.7,18.2-5.7,18.2-5.7l70,66.5C550.4,369.4,557.5,375.5,553.7,384.8z" fill="white" storke="none" fill-rule="evenodd"/>  
            </svg>
            </p>          
        </path>  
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