<template>
  <div id="footer" 
  v-if="$route.path != '/booking' && $route.path != '/timeout'
    && $route.path != '/account/reset-password' 
    && $route.path != '/account/login' && $route.path != '/admin'
    && $route.path != '/admin/routes/new'
    && $route.path != '/account/reset'
    && $route.path != '/admin/schedule/search'
    && $route.path != '/admin/routes/list-routes'
    && $route.path != '/admin/units/list-unit'
    && $route.path != '/admin/template/list-templates'
    && $route.path != '/admin/template/new-template'    
    && $route.path != '/admin/price/list-prices'
    && $route.path != '/admin/price/new-price'  
    " >
    <v-container  grid-list-gl fluid fill-height class="footer">
      <v-layout 
        row 
        wrap 
        mx-auto
        class="container-footer"
      >
        <v-flex md1></v-flex>
        <v-flex xs12 sm12 md2 mb-5 pr-3>          
           <span class="logonegativo">buscarfly</span><br />
           © 2018 <br/>
           <!-- <div class="subheading highlighted color-texto">Hecho con <v-icon color='buscar'>favorite</v-icon> en Cuenca</div> -->
        </v-flex>
        <v-flex md2 sm4 pr-3 pb-5>          
          <span class="subheading highlighted">Empresa</span>       
          <ul class="mt-4">            
              <li><a href="/about-us">Nosotros</a></li>
              <!-- <li><router-link to="/infocom">Empresas Asociadas</router-link></li>    -->
              <li><a href="/terms">Políticas y privacidad</a></li>   
          </ul>
        </v-flex>

        <v-flex md2 sm4 pr-3 pb-5>          
          <span class="subheading highlighted">Viajeros</span>       
          <ul class="mt-4">            
              <li><router-link to="#">Preguntas frecuentes</router-link></li>
              <!-- <li><router-link to="/infocom">Destinos destacados</router-link></li>  -->
              <!-- <li><router-link to="/infocom">Póximos eventos</router-link></li>     -->
          </ul>
        </v-flex>

        <v-flex md2 sm4 pr-3 pb-5>          
          <span class="subheading highlighted">Transportistas</span>       
          <ul class="mt-4">            
              <li><a href="/infocom">Vende tus boletos</a></li>
              <!-- <li><router-link to="/infocom">Preguntas frecuentes</router-link></li>     -->
          </ul>
        </v-flex>        


        <v-flex md2 sm4 pr-3 pb-5>          
          <span class="subheading highlighted">Contacto</span>       
          <ul class="mt-4">            
              <li><router-link to="#">smtp-user@example.invalid</router-link></li>    
              <li>
                <facebookIco class="icon"/>
                <instagramIco class="icon"/>
                <twitterIco class="icon"/>
              </li>  

          </ul>        
        </v-flex>

        <v-flex md1></v-flex>                           
      </v-layout>
    </v-container>
  </div>
</template>


<style scoped>
  .footer{
    background-image : linear-gradient(#fff, #fff);
   
    box-shadow: 0 -85px 50px rgba(0,0,0,0.025);   
    padding-top:80px;
    padding-bottom: 40px;
    margin: auto; 
    max-height:100%;
  }
   

  .logonegativo{
    font-family: 'Montserrat', sans-serif;
    font-size: 25px;
    letter-spacing: -.07em;
    font-weight: bold;
    font-style: italic;
    color: #431195
  }   
  a:hover{
    color:#007D83 !important;
    text-decoration: none;
  }
  a{
    color: #586069 !important;
    text-decoration: none;
  }

  ul, ol{
    padding-left: 0;
    margin-top: 0px;
    margin-bottom: 7px;
  }
  li {
      display: list-item;
      text-align: -webkit-match-parent;
      padding-left: 0;
      margin-bottom: 4px;
      margin-top: 10px;
      list-style: none;
  }  
  .highlighted {
    font-weight: bold;
    font-size: 100;
  }
  .container-footer{
    max-width: 1215px
  }
</style>

<script>
  require('../../static/css/style.css')
  import facebookIco from "vue-material-design-icons/facebook-box.vue"  
  import instagramIco from "vue-material-design-icons/instagram.vue" 
  import twitterIco from "vue-material-design-icons/twitter.vue"  
  export default {  
    components: {
      facebookIco,
      instagramIco,
      twitterIco
    }  
  }  
</script>