<template>
  <div class="page">
    <app_menu></app_menu>
    <section class="steps">
      <v-layout row wrap class="space-top-info">
        <div class="container-lg">
          <v-container fill-height>
            <v-layout row wrap full-width justify-center>
              <v-flex xs12 pt-5 class="text-xs-center">
                <span class="display-3 spa textpres2--text font-weight-bold">ACERCA DE {{APP_NAME}}</span><br />
                <span class="headline spa textpres3--text font-weight-thin">{{APP_NAME}} es la mejor manera de administrar tu flota de transporte</span><br />
              </v-flex>
            </v-layout>
          </v-container>
        </div>
      </v-layout>
    </section>
    <section class="header">
      <v-container fill-height>
        <v-layout row wrap justify-center class="container-lg">
          <v-flex xs12 mt-5>
            <span class="blockquote title-why textpres2--text display-1 mx-0 px-0">{{APP_NAME}}</span>
          </v-flex>
          <v-flex xs12 class="text-xs-center ">
<!--             <img height="250px" src="static/img/ilustraciones/undraw_team_page_pgpr.svg"></img> -->
          </v-flex>
          <v-flex xs12>
            <blockquote class="blockquote  mx-0 px-0 mb-5 textpres3--text ">
<!--               Somos un grupo de profesionales de Ecuador, para nosotros, viajar es un estilo de vida y un momento obligado para abrir la mente y conocer otras formas de ver la vida. Deseamos que los viajes sean más accesibles por todo el mundo, sin importar donde te encuentres y que lengua hables, para que puedas planificar tu viaje a tus gusto. -->
{{APP_NAME}} es una plataforma para la administración de flotas de transporte, venta y comercialización en línea de boletos de autobús o tren. Está especialmente desarrollado para las necesidades de las empresas de transporte de pasajeros, tales como largas distancias, autobuses interurbanos, servicios de enlaces con los aeropuertos, operadores ferroviarios privados y vuelos chárter.
<br/><br/>
La plataforma está diseñado para que resulte amigable y fácil de usar. Está optimizado para cualquier tipo de dispositivo. 
<br/><br/>
{{APP_NAME}} permite la venta de boletos mediante diversos canales de distribución: los transportistas pueden vender boletos en ventanilla y en línea, pero también por medio de agencias o puntos de de venta sobre una base de pospago. 
            </blockquote>
          </v-flex>

          <v-flex xs12>
            <span class="blockquote title-why textpres2--text display-1 mx-0 px-0">Nosotros</span>
          </v-flex>
          <v-flex xs12 class="text-xs-center ">
             <img height="250px" src="static/img/ilustraciones/undraw_team_page_pgpr.svg">
          </v-flex>
          <v-flex xs12>
            <blockquote class="blockquote  mx-0 px-0 mb-5 textpres3--text ">
            Somos un grupo de profesionales de Ecuador ubicados en Cuenca. Deseamos que los viajes sean más accesibles por todo el mundo, por eso hemos creado {{APP_NAME}} para apoyar a todas las empresas de transporte en su desarrollo tecnológico.
            </blockquote>
          </v-flex>



<!--           <v-flex xs12>
            <span class="blockquote title-why textpres2--text mx-0 px-0 display-1">Como ha empezado</span>
          </v-flex>
          <v-flex xs12 class="text-xs-center">
            <img height="250px" src="static/img/ilustraciones/undraw_startled_8p0r.svg"></img>
          </v-flex>
          <v-flex xs12>
            <blockquote class="blockquote mx-0 px-0 mb-5 textpres3--text">
              Volviendo a Ecuador después de unos años de estudio en España, Francia y Reino Unido y de varios viajes por Europa, quisimos planificar un viaje por Sudamérica, empezando por Ecuador para que podamos descubrir algunas de sus maravillas. Pero rápidamente se volvió complicado: no sabíamos como llegar a los lugares y que transporte nos convenía debido a que pocos horarios estaban en internet. Así, hemos empezado a pensar en un sitio web de fácil de uso, para comprar boletos de todos los modos de transportes posibles (bus, busetas, auto compartido, avión, etc). Pero vimos otro problema: varias compañías de autobuses no tienen sistema de reservación; por eso, queremos ofrecerles a las compañías de transporte una plataforma totalmente gratuita donde puedan publicar sus horarios en línea y vender boletos de la forma más sencilla posible. Así nació {{APP_NAME}}.


            </blockquote>
          </v-flex> -->


<!--           <v-flex xs12>
            <span class="blockquote textpres2--text title-why mx-0 px-0 display-1">Somos únicos</span>
          </v-flex>
          <v-flex xs12 class="text-xs-center">
            <img height="250px" src="static/img/ilustraciones/undraw_creativity_wqmm.svg"></img>
          </v-flex>
          <v-flex xs12>
            <blockquote class="blockquote mx-0 px-0 mb-5 textpres3--text">
              {{APP_NAME}} es la única plataforma de este ámbito que esté de libre uso para las compañías de transporte y que es totalmente gratuita.
            </blockquote>
          </v-flex> -->
        </v-layout>
      </v-container>
    </section>
    <app_footer></app_footer>
  </div>
</template>
<script>
require('../../../static/css/style.css')
import app_menu from '../Menu'
import app_footer from '../Footer'
import {APP_NAME } from "../../app.config"

export default {
  components: { app_menu, app_footer },
  data() {
    return {
      APP_NAME:APP_NAME,
      isVisibleDetalles: false,
    }
  },
  created() {
    // Scrolls to top when view is displayed
    window.scrollTo(0, 0);
  }
};

</script>
<style scoped>
.page {
  background-image: linear-gradient(to top, #e9eeff, #fff);
}
.steps {
  background-image: url(/static/img/ilustraciones/swoosh-background.svg);
  /*color: #484848 !important;*/
  background-repeat: no-repeat;
  min-height: 750px;
  background-size: cover;
  background-position: center;
  width: 100%;
  margin-top: -75px;
  font-weight: bold;
  line-height: 42px !important;
  letter-spacing: -0.8px !important;
}

.header {
  color: #484848 !important;
  background-repeat: no-repeat;
  min-height: 750px;
  background-size: cover;
  background-position: center;
  margin-top: -75px;
  font-weight: bold;
  line-height: 42px !important;
  letter-spacing: -0.8px !important;
  background-image: url(/static/img/ilustraciones/swoosh-background.svg);
  /*background-image:url(/static/img/ilustraciones/hero-f33f5cea.svg);*/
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
  line-height: 24px !important;
  font-family: 'Poppins', sans-serif !important;
  letter-spacing: -0.1px !important;

}

.radius {
  border-radius: 5px;
}

</style>
