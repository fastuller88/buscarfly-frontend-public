<template>
  <div class="page">
    <app_menu></app_menu>
    <section class="header mb-5">
      <v-layout row wrap style="padding-top:210px">
        <v-flex xs12 justify-center text-xs-center>
          <v-layout row wrap justify-center>
            <div style="max-width:850px;">
              <span class="display-3 spa textpres2--text font-weight-bold text-uppercase">LLEVA UN MEJOR CONTROL DE TU FLOTA DE TRANSPORTE</span><br />
              <p class="headline spa textpres3--text">Sin importar el tamaño de tu empresa con {{APP_NAME}} tendrás funcionando en pocos minutos un sistema completo de reservas y pagos en línea</p><br />
            </div>
          </v-layout>
        </v-flex>
        <v-flex xs12 text-xs-center mt-3>
          <v-btn large round @click="$router.push('/account/signup')" dark style="height:50px; width:200px" class="button-secondary">
            <v-icon color="textpres3">play_arrow</v-icon><span class="textpres3--text text-uppercase">VER VIDEO</span>
          </v-btn>
          <v-btn large round @click="$router.push('/account/signup')" dark style="height:50px; width:200px" class="btn-pri">Empezar</v-btn>
        </v-flex>
      </v-layout>
    </section>
    <section class="mt-5" >
      <div class="container-xl mx-auto mt-5">
        <v-layout row wrap justify-center align-center>
          <v-flex xs12 text-xs-center class="my-5">
                <p class="title-why textpres2--text text-xs-center">De inicio a fin {{APP_NAME}} te brinda importantes caraterísticas</p><br />
          </v-flex>
        <v-flex xs12 md6 pa-2>
              <v-card class="radius transparent" flat >
                <v-layout row wrap class="pa-4">
                  <img height="200px" src="static/img/ilustraciones/undraw_team_page_pgpr.svg"></img>
                </v-layout>
              </v-card>
        </v-flex>
        <v-flex xs12 md6 pa-2>
              <v-card class="radius">
                <v-layout row wrap full-width justify-center class="pa-4">
                <v-flex xs12 mt-3>
                  <span class="textpres2--text title text-weigth-bold">Gratis</span>
                </v-flex>
                  <v-flex xs12 mt-3>
                    <span class="text-idea textpres3--text">Todas las caraterísticas de {{APP_NAME}} son gratis.</span>
                  </v-flex>
                </v-layout>
              </v-card>
        </v-flex>
        <v-flex xs12 md6 pa-2>
              <v-card class="radius transparent" flat >
                <v-layout row wrap class="pa-4">
                  <img height="200px" src="static/img/ilustraciones/undraw_team_page_pgpr.svg"></img>
                </v-layout>
              </v-card>
        </v-flex>
        <v-flex xs12 md6 pa-2>
              <v-card class="radius">
                <v-layout row wrap full-width justify-center class="pa-4">
                <v-flex xs12 mt-3>
                  <span class="textpres2--text title text-weigth-bold">Gratis</span>
                </v-flex>
                  <v-flex xs12 mt-3>
                    <span class="text-idea textpres3--text">Agrega fácilmente nuevos puntos de ventas postpago</span>
                  </v-flex>
                </v-layout>
              </v-card>
        </v-flex>
        </v-layout>
      </div>
    </section>
    <section class="options mt-5 pa-5">
      <div class="container-xl">
        <v-layout align-center justify-space-between row wrap fill-height class="pt-5 pb-5">
          <v-flex xs12 text-xs-center mb-5>
            <span class="title-why-h2 textpres2--text">Nos encargamos de todo</span>
          </v-flex>
          <v-flex xs12 md4 pa-2>
            <v-card class="radius" height=370>
              <v-layout row wrap full-width justify-center class="pa-4">
                <v-flex xs12 mt-3>
                  <span class="greealg--text">Te mantemos al día</span>
                </v-flex>
                <v-flex xs12 text-xs-center mt-3>
                  <v-icon color="greealg" x-large>fas fa-terminal</v-icon>
                </v-flex>
                <v-flex xs12 mt-3>
                  <span class="title textpres2--text">Actualizaciones</span>
                </v-flex>
                <v-flex xs12 mt-3>
                  <span class="text-idea textpres3--text">Nosotros realizamos el mantenimiento del servidor y nos encargamos de las actualizaciones de seguridad y del sistema. También recibiras las últimas mejoras automáticamente.</span>
                </v-flex>
              </v-layout>
            </v-card>
          </v-flex>
          <v-flex xs12 md4 pa-2>
            <v-card class="radius" height=370>
              <v-layout row wrap full-width justify-center class="pa-4">
                <v-flex xs12 mt-3>
                  <span class="violetalg--text">Pasamos la voz</span>
                </v-flex>
                <v-flex xs12 text-xs-center mt-3>
                  <v-icon color="violetalg" x-large>fas fa-bullhorn</v-icon>
                </v-flex>
                <v-flex xs12 mt-3>
                  <span class="title textpres2--text">Marketing</span>
                </v-flex>
                <v-flex xs12 mt-3>
                  <span class="text-idea textpres3--text">Te ayudamos a ampliar tu mercado a través de nuestros aliados de marketing y buscadores globales. Ellos podrán acceder a tus recorridos y vender los boletos por tí.</span>
                </v-flex>
              </v-layout>
            </v-card>
          </v-flex>
          <v-flex xs12 md4 pa-2>
            <v-card class="radius" height=370>
              <v-layout row wrap full-width justify-center class="pa-4">
                <v-flex xs12 mt-3>
                  <span class="yellowalg--text">Gestionamos los pagos</span>
                </v-flex>
                <v-flex xs12 text-xs-center mt-3>
                  <v-icon color="yellowalg" x-large>fas fa-credit-card</v-icon>
                </v-flex>
                <v-flex xs12 mt-3>
                  <span class="title textpres2--text">Pagos</span>
                </v-flex>
                <v-flex xs12 mt-3>
                  <span class="text-idea textpres3--text">Transferimos al método de pago que hayas registrado todas las ventas que se hayan realizado en línea.</span>
                </v-flex>
              </v-layout>
            </v-card>
          </v-flex>
          <v-flex xs12 text-xs-center mt-5>
            <v-btn large @click="$router.push('/account/signup')" round class="button-secondary " large dark style="height:60px; width:300px; text-transform: uppercase !important" color="white">saber más</v-btn>
          </v-flex>
        </v-layout>
      </div>
    </section>
    <section class="color-caja-infocom start pa-5">
      <v-container fill-height class="container-xl mx-auto pa-5">
        <v-layout fill-height row wrap justify-center align-center justify-space-between>
          <v-flex xs12 sm6 md6 text-xs-center order-xs2>
            <span class="mt-4 white--text title-head">Empieza a crear tu cuenta</span>
            <br /><br />
            <v-btn @click="$router.push('/account/signup')" round class="button-secondary" large dark style="height:50px; width:300px" color="white">Comenzar</v-btn>
          </v-flex>
          <v-flex xs12 sm6 md6 class="text-xs-center" order-xs1>
            <img height="55%" width="55%" src="static/img/ilustraciones/undraw_content_creator_xeju.svg" />
            </v-flex>
        </v-layout>
      </v-container>
    </section>
    <app_footer></app_footer>
  </div>
</template>
<script>
require('../../static/css/style.css')
import app_menu from './Menu'
import app_footer from './Footer'
import { APP_NAME } from '../app.config';

export default {
  components: { app_menu, app_footer },
  data() {
    return {
      APP_NAME: APP_NAME,
      isVisibleDetalles: false,
    }
  },
  created() {
    // Scrolls to top when view is displayed
    window.scrollTo(0, 0);
  }
};

</script>
<style>
.start {
  background-image: url(/static/img/ilustraciones/bg_shape.png);
  width: 100%;
  height: 100%;
  background-size: cover;
  background-repeat: no-repeat;
  background-position: left top;
}

.options {
  /*  background-image:url(/static/img/ilustraciones/hero-e8c015ff.svg);*/
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
}

.seguridades {
  background-image: url(/static/img/ilustraciones/hero-e5374f0e.svg);
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
}

.steps {
  background-image: url(/static/img/ilustraciones/hero-4dce6e5e.svg);
}

.page {
  background-image: linear-gradient(to top, #e9eeff, #fff);
}

.header {
  color: #484848 !important;
  background-size: 100%;
  background-repeat: no-repeat;
  min-height: 750px;
  background-position: center;
  margin-top: -75px;
  font-weight: bold;
  line-height: 42px !important;
  letter-spacing: -0.8px !important;
  background-image: url(/static/img/ilustraciones/hero-bc63908f.svg);
}

/*color: #484848 !important;*/
.-box {
  max-width: 75%;
  text-align: left;
  margin: auto;
}

.text-why {
  font-size: 18px;
  line-height: 24px;
  color: #484848;
  font-weight: 300 !important;
  font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, Helvetica Neue, sans-serif !important;
  text-align: left;
}

.text-idea {
  font-size: 17px;
  line-height: 24px;
  color: #484848;
  font-weight: 300 !important;
  font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, Helvetica Neue, sans-serif !important;
  text-align: left;
}

.title-why {
  font-size: 30px;
  line-height: 24px;
  color: #484848;
  font-weight: 700 !important;
  font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, Helvetica Neue, sans-serif !important;
  text-align: left;
}

.title-head {
  font-size: 50px;
  line-height: 24px;
  color: #484848;
  font-weight: 600 !important;
  font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, Helvetica Neue, sans-serif !important;
  text-align: left;
}

.title-why-h2 {
  font-size: 40px;
  line-height: 24px;
  font-weight: ;
  color: #484848;
  font-weight: 600 !important;
  font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, Helvetica Neue, sans-serif !important;
  text-align: left;
}

a {
  text-decoration-line: none;
}

.color-caja-infocom {
  background-color: #5151c9 !important;
}

.container-info {
  max-width: 1200px;
  margin: auto;
}

.container {
  max-width: 1012px !important;
}

.btn-pri {
  background: linear-gradient(#aeb7ff, #5468ff);
  box-shadow: 0 7px 13px -3px rgba(45, 35, 66, 0.3), 0 2px 4px 0 rgba(45, 35, 66, 0.4), inset 0 -2px 0 0 #4b58ba;
  text-shadow: 0 1px 0 #4b5ef0;
  /*  border-radius:9999px;*/
}

.titulo {
  display: block;
  font-size: 2em;
  margin-block-start: 0.67em;
  margin-block-end: 0.67em;
  margin-inline-start: 0px;
  margin-inline-end: 0px;
  font-weight: bold;
}

.spa {
  letter-spacing: -0.04em !important;
  line-height: 32px !important;
  font-family: 'Poppins', sans-serif !important;
  letter-spacing: -0.1px !important;

}

.radius {
  border-radius: 5px;
}

</style>
