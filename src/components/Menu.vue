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
      <v-toolbar height="75px" style="margin:auto; background-color:transparent" class="elevation-0 pr-2">      
        <v-toolbar-title>
          <v-layout   wrap justify-space-between align-center>
          <v-flex hidden-md-and-up class="text-xs-left">
            <v-toolbar-side-icon  color="white" @click.stop="drawer = !drawer"></v-toolbar-side-icon>   
          </v-flex>             
            <v-flex hidden-sm-and-up><a v-if="$route.path == '/' || $route.path == '/about-us'" class="caja-logo2" href="/">
              <span class="logo-small">buscarfly</span></a>
            </v-flex>  
            <v-flex style="margin:auto" hidden-xs-only><a v-if="$route.path == '/' || $route.path == '/about-us'" class="caja-logo2" href="/">
<!-- <svg height="35px" enable-background="new 0 0 841.9 595.3" viewBox="230 30 510 450" xmlns="http://www.w3.org/2000/svg">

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
</svg>  -->
              <span class="logo">buscarfly</span>
            </a>
            </v-flex>   
            <a v-if="!($route.path == '/' || $route.path == '/about-us')" class="caja-logo2" href="/">
              <span class="logonegativo">buscarfly</span>
            </a>  
          </v-layout>          
        </v-toolbar-title>
        <v-spacer></v-spacer> 
        <v-flex hidden-sm-and-down class="text-xs-right">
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