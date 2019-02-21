<template>
  <div id="footer" class="transparent">
      <v-layout
        row
        wrap
        mx-auto
        class="container-lg"
      >
        <v-flex xs12 my-5>
          <v-divider></v-divider>
        </v-flex>
        <v-flex md1></v-flex>
        <v-flex md2 sm4 pr-3 pb-5>
           <router-link to="/docs" class="link-blue">
              <span class="caption font-weight-thin">Documentación</span>
            </router-link>
        </v-flex>

        <v-flex md2 sm4 pr-3 pb-5>
          <router-link to="/terms" class="link-blue">
              <span class="caption font-weight-thin">Términos</span>
          </router-link>
        </v-flex>
        <v-flex xs12 sm12 md2 mb-5 pr-3>
           <span class="logonegativo">{{APP_NAME}}</span><br/>
           <!-- <div class="color-texto">Hecho con <v-icon color='buscar'>favorite</v-icon> en Cuenca</div> -->
        </v-flex>
        <v-flex md2 sm4 pr-3 pb-5>
          <router-link to="/contact" class="link-blue">
              <span class=" caption font-weight-thin">Contactar {{APP_NAME}}</span>
          </router-link>
        </v-flex>
        <v-flex md2 sm4 pr-3 pb-5>
          <router-link to="/about-us" class="link-blue">
          <span class=" caption font-weight-thin">Acerca de</span>
        </router-link>
        </v-flex>

        <v-flex md1></v-flex>
      </v-layout>
  </div>
</template>


<script>
  import facebookIco from 'vue-material-design-icons/facebook-box.vue'
  import instagramIco from 'vue-material-design-icons/instagram.vue'
  import twitterIco from 'vue-material-design-icons/twitter.vue'
  require('../../../static/css/style.css')
  import {APP_NAME } from "../../app.config"  
  export default {
    components: {
       APP_NAME: APP_NAME,
      facebookIco,
      instagramIco,
      twitterIco
    },
    data() {
      return {
        APP_NAME: APP_NAME,
      }
    },    
  }
</script>



<style>
  .logonegativo{
    font-family: 'Montserrat', sans-serif;
    font-size: 18px;
    letter-spacing: -.07em;
    font-weight: bold;
    font-style: italic;
    color: #c6cbd1
  }

</style>