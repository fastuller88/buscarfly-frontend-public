<template>
 <div id="menu">
    <div class="head">
      <v-toolbar height="75px" style="max-width:97%; margin:auto; background-color:transparent" class="elevation-0">
        <v-toolbar-title>
          <v-layout pa-2  wrap justify-space-between>
           <!--  <img style="height:60px" :src="url+'/static/img/logo5.jpeg'"></img> -->
            <a v-if="$route.path == '/'" class="caja-logo2" href="/"><span class="logo">Buscarfly</span></a>   
            <a v-if="!($route.path == '/')" class="caja-logo2" href="/"><span class="logonegativo">Buscarfly</span></a>         
          </v-layout>
        </v-toolbar-title>
        <v-spacer></v-spacer> 

                <el-radio-group fill="#67C23A" text-color="#ffffff">
                  <el-radio-button label="barato"><a class="body-2" href="/infocom">Eres una empresa de transporte?</a></el-radio-button>
                  <el-radio-button label="rapido">Idioma</el-radio-button>
                  <el-radio-button label="hora">Login</el-radio-button>
                </el-radio-group>                        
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
    font-size: 40px;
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
        url: URLWEB
      }
    },
    created() {

    }
  }


</script>