<template>
 <div id="menu">
    <div class="head">
    <v-navigation-drawer
      fixed
      v-model="drawer"
      app
      disable-resize-watcher
    >
      <v-list dense>
        <v-list-tile @click="">
          <v-list-tile-action>
            <v-icon>home</v-icon>
          </v-list-tile-action>
          <v-list-tile-content>
            <v-list-tile-title>Home</v-list-tile-title>
          </v-list-tile-content>
        </v-list-tile>
        <v-list-tile @click="">
          <v-list-tile-action>
            <v-icon>home</v-icon>
          </v-list-tile-action>
          <v-list-tile-content>
            <v-list-tile-title>Eres una empresa de transporte?</v-list-tile-title>
          </v-list-tile-content>
        </v-list-tile>        
        <v-list-tile @click="">
          <v-list-tile-action>
            <v-icon>flag</v-icon>
          </v-list-tile-action>
          <v-list-tile-content>
            <v-list-tile-title>Idioma</v-list-tile-title>
          </v-list-tile-content>
        </v-list-tile>
      </v-list>
    </v-navigation-drawer>      
      <v-toolbar height="75px" 
      style="margin:auto; background-color:transparent" 
      class="elevation-0 pr-2"
      v-if="$route.path != '/account/login' && $route.path != '/account/reset-password'"      
      >      
        <v-toolbar-title>
          <v-layout   wrap justify-space-between align-center>
          <v-flex hidden-md-and-up class="text-xs-left">
            <v-toolbar-side-icon  color="white" @click.stop="drawer = !drawer"></v-toolbar-side-icon>   
          </v-flex>             
            <v-flex hidden-sm-and-up><a v-if="$route.path == '/' || $route.path == '/about-us'" class="caja-logo2" href="/">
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
        <v-flex hidden-sm-and-down class="text-xs-right" 
        v-if="$route.path != '/booking'  && $route.path != '/timeout' && $route.path != '/account/login' && $route.path != '/account/reset-password'">
          <el-radio-group fill="#67C23A" text-color="#ffffff">
            <el-radio-button label="barato"><a class="body-2" href="/infocom">Eres una empresa de transporte?</a></el-radio-button>
            <el-radio-button label="rapido">Idioma</el-radio-button>
            <el-radio-button label="hora">Login</el-radio-button>
          </el-radio-group>    
        </v-flex>                
      </v-toolbar>
    </div>
  </div>
</template>    

<style scoped>

  a{
    text-decoration-line: none;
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

</style>

<script >
  import { URLWEB } from '../app.config';

  export default {  
    data () {   
      return {
        url: URLWEB,
        drawer: false
      }
    },
    created() {

    }
  }


</script>