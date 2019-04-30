<template>
  <div>
    <app_menu color="primary--text"></app_menu>
    <section class="steps">
      <v-layout row wrap class="space-top-info">
        <div class="container-lg">
          <v-container fill-height>
            <v-layout row wrap full-width justify-center>
              <v-flex xs12 pt-5 class="text-xs-center">
                <span class="display-3 spa textpres2--text font-weight-bold">TODOS LOS DESTINOS EN UN SOLO LUGAR</span><br />
                <!-- <span class="headline spa textpres3--text font-weight-thin">Proveer una platorma para facilitar los viajes</span><br />                 -->
              </v-flex>
            </v-layout>
          </v-container>
        </div>
      </v-layout>
    </section>
    <div>
      <v-container fill-height>
        <v-layout row wrap justify-center class="container-lg">
          <v-flex xs12 mt-5>
            <span class="blockquote display-1 mx-0 px-0">Nosotros</span>
          </v-flex>
          <v-flex xs12 class="text-xs-center">
            <img height="250px" src="../../../static/img/ilustraciones/undraw_fans.svg"></img>
          </v-flex>
          <v-flex xs12>
            <blockquote class="blockquote mx-0 px-0 mb-5">
              Somos un grupo de amigos principalmente de Ecuador y Francia, para nosotros, viajar es un estilo de vida y un momento obligado para abrir la mente y conocer otras formas de ver la vida. Deseamos que los viajes sean más accesibles por todo el mundo, sin importar donde te encuentres y que lengua hables, para que puedas planificar tu viaje a tus gusto. Nos encanta tomar el canelazo porque en Cuenca, de noche, hace frío y tocar pasillo para animar cada momento cuando tenemos una guitarra cerca de las manos.
            </blockquote>
          </v-flex>
          <v-flex xs12>
            <span class="blockquote mx-0 px-0 display-1">Como ha empezado</span>
          </v-flex>
          <v-flex xs12 class="text-xs-center">
            <img height="250px" src="../../../static/img/ilustraciones/undraw_to_the_stars.svg"></img>
          </v-flex>
          <v-flex xs12>
            <blockquote class="blockquote mx-0 px-0 mb-5">
              Volviendo en Ecuador después de unos años de estudio en España, Francia y Reino Unido y de varios viajes por Europa, quisimos planificar un viaje por Sudamérica, empezando por Ecuador para que podamos descubrir algunas de sus maravillas. Pero rápidamente se volvió complicado: no sabíamos como llegar a los lugares y que transporte nos convenía debido a que pocos horarios estaban en internet. Así, hemos empezado a pensar en un sitio web de fácil de uso, para comprar boletos de todos los modos de transportes posibles (bus, busetas, auto compartido, avión, etc). Pero vimos otro problema: varias compañías de autobuses no tienen sistema de reservación; por eso, queremos ofrecerles a las compañías de transporte una plataforma totalmente gratuita donde puedan publicar sus horarios en línea y vender boletos de la forma más sencilla posible. Así nació Buscarfly.
            </blockquote>
          </v-flex>
          <v-flex xs12>
            <span class="blockquote mx-0 px-0 display-1">Somos únicos</span>
          </v-flex>
          <v-flex xs12 class="text-xs-center">
            <img height="250px" src="../../../static/img/ilustraciones/undraw_taken.svg"></img>
          </v-flex>
          <v-flex xs12>
            <blockquote class="blockquote mx-0 px-0 mb-5">
              Buscarfly es la única plataforma de este ámbito que esté de libre uso para las compañías de transporte y que es totalmente gratuita. Es también el único sitio web de transporte que para que no te pierdas ninguna oportunidad de vivir algo nuevo, proponiéndote las próximas fiestas y eventos que hay a tu alrededor. Por fin, Buscarfly es el único en Latino América que te permite comparar todos los modos de transporte y precios en una sola búsqueda.
            </blockquote>
          </v-flex>
        </v-layout>
      </v-container>
    </div>
  </div>
</template>
<script>
require('../../../static/css/style.css')
import app_menu from '../Menu'
import { APP_NAME } from "../../app.config"

export default {
  components: { app_menu },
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
</script>
<style scoped>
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

.header-about {
  margin-top: -75px;
  padding: 0px ! important;
  background-color: #24292e !important;
}

/*color: #484848 !important;*/
.steps-box {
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

.title-why {
  font-size: 30px;
  line-height: 24px;
  font-weight: ;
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
  background-color: #4264fb !important
}

.blockquote {
  text-align: justify;
}

.title-head {
  font-size: 50px;
  line-height: 24px;
  color: #484848;
  font-weight: 500 !important;
  font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, Helvetica Neue, sans-serif !important;
}

.sub-title-head {
  font-size: 30px;
  line-height: 1.3 ! important;
  font-weight: 300 !important;
  font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, Helvetica Neue, sans-serif !important;
}

blockquote {
  margin-right: 20px
}

.container {
  max-width: 1012px !important;
}

</style>
