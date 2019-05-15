<template>
  <div id="footer">
    <v-container grid-list-gl fluid fill-height class="footer"  v-if="show">
      <v-layout row wrap mx-auto class="container-footer">
        <v-flex md1></v-flex>
        <v-flex xs12 sm12 md2 mb-5 pr-3>
          <!-- <span class="logonegativo">buscarfly</span> -->
          <Logo size="22" fillColor="#5151c9"></Logo>
          <br />
          © 2018 <br />
          <!-- <div class="subheading highlighted color-texto">Hecho con <v-icon color='buscar'>favorite</v-icon> en Cuenca</div> -->
        </v-flex>
        <v-flex md2 sm4 pr-3 pb-5>
          <span class="subheading highlighted">Empresa</span>
          <ul class="mt-4">
            <li><a href="/company/about-us">Nosotros</a></li>
            <!-- <li><router-link to="/infocom">Empresas Asociadas</router-link></li>    -->
            <li><a href="/company/terms">Términos y condiciones</a></li>
            <li><a href="/company/privacy">Políticas de privacidad</a></li>
          </ul>
        </v-flex>
        <v-flex md2 sm4 pr-3 pb-5>
          <span class="subheading highlighted">Viajeros</span>
          <ul class="mt-4">
            <li>
              <router-link to="#">Preguntas frecuentes</router-link>
            </li>
            <!-- <li><router-link to="/infocom">Destinos destacados</router-link></li>  -->
            <!-- <li><router-link to="/infocom">Póximos eventos</router-link></li>     -->
          </ul>
        </v-flex>
        <v-flex md2 sm4 pr-3 pb-5>
          <span class="subheading highlighted">Transportistas</span>
          <ul class="mt-4">
            <li><a href="https://tururuta.com/">Vende tus boletos</a></li>
            <!-- <li><router-link to="/infocom">Preguntas frecuentes</router-link></li>     -->
          </ul>
        </v-flex>
        <v-flex md2 sm4 pr-3 pb-5>
          <span class="subheading highlighted">Contacto</span>
          <ul class="mt-4">
            <li><a href="mailto:smtp-user@example.invalid">smtp-user@example.invalid</a></li>
            <li>
              <facebookIco class="icon" />
              <instagramIco class="icon" />
              <twitterIco class="icon" />
            </li>
          </ul>
        </v-flex>
        <v-flex md1></v-flex>
      </v-layout>
    </v-container>
  </div>
</template>
<style scoped>
.footer {
  box-shadow: 0 -85px 50px rgba(0, 0, 0, 0.025);
  padding-top: 80px;
  padding-bottom: 40px;
  margin: auto;
  max-height: 100%;
}


.logonegativo {
  font-family: 'Montserrat', sans-serif;
  font-size: 25px;
  letter-spacing: -.07em;
  font-weight: bold;
  font-style: italic;
  color: #5151c9
}

a:hover {
  color: #5151c9 !important;
  text-decoration: none;
}

a {
  color: #586069 !important;
  text-decoration: none;
}

ul,
ol {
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

.container-footer {
  max-width: 1215px
}

</style>
<script>
import facebookIco from 'vue-material-design-icons/facebook-box.vue'
import instagramIco from 'vue-material-design-icons/instagram.vue'
import twitterIco from 'vue-material-design-icons/twitter.vue'
import Logo from "../../static/img/icons/buscarfly.vue"
require('../../static/css/style.css')
export default {
  components: {
    facebookIco,
    instagramIco,
    twitterIco,
    Logo
  },

  data() {
    return {
      show: false,
      footer: 1,
    }
  },
  mounted() {
    setTimeout(() => {
      this.show = true;
    }, 1000);
  }
};

</script>
