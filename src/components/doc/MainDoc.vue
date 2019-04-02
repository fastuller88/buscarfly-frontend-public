<template>
  <div>
    <!-- <app_menu></app_menu> -->
    <div class="container-xxl">
      <v-container grid-list-md>
        <v-layout row wrap>
          <v-flex md3>
            <MenuVertical active="0"></MenuVertical>
          </v-flex>
          <v-flex md9>
            <v-layout row wrap mx-4 class="text-cosmos-black leading-normal">
              <!-- ---------------- AQUI EMPIEZA EL CONTENIDO ----------------------------- -->
              <section class="header w-full">
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12>
                    <span class="display-1 font-weight-black">Documentación</span><br/>
                    
                  </v-flex>
                  <v-flex xs12>
                    <!-- <v-icon color="primary" size=60>fas fa-route</v-icon> -->
                    <!-- <img height="30%" src="../../../static/img/ilustraciones/undraw_connected_world_wuay.svg"></img> -->
                  </v-flex>                  
                </v-layout>
              </section>
              <section>
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12 text-xs-left>
                    <span class="headline font-weight-bold">Qué es {{APP_NAME}}?</span>
                  </v-flex>
                  <v-flex xs12 text-xs-left>
                    <p class="font-pha">
                        tururuta es una plataforma para la administración de flotas de transporte, venta y comercialización en línea de boletos de autobús o tren. Está especialmente desarrollada para las necesidades de las empresas de transporte de pasajeros, tales como largas distancias, autobuses interurbanos, servicios de enlaces con los aeropuertos, operadores ferroviarios privados y vuelos chárter. 

                        La plataforma está diseñada para que resulte amigable y fácil de usar. Está optimizada para cualquier tipo de dispositivo. 

                        tururuta permite la venta de boletos mediante diversos canales de distribución: los transportistas pueden vender boletos en ventanilla y en línea, pero también por medio de agencias o puntos de de venta sobre una base de pospago.                    </p>
 
                  </v-flex>
                  <v-flex xs12 text-xs-left>
                    <span class="headline font-weight-bold">Como empezar?</span>
                  </v-flex>
                  <v-flex xs12 text-xs-left>
                    <p class="font-pha">
                      Añadir nuevos lugares es importante para que tus rutas sean bien completas. Se recomienda crear todos los lugares donde suben y bajan pasajeros, paradas fijas en terminales o en la calle, y lugares de importancia turística; por ejemplo, si tu ruta es Cuenca-Guayaquil pasando por el parque Nacional Cajas sería interesante que pongas una parada ahí.
                    </p>
                  </v-flex>                                   
                </v-layout>
              </section>
              <!-- /-------------------- AQUI TERMINA EL CONTENIDO ------------------------- -->
            </v-layout>
             <app_footer></app_footer>
          </v-flex>
        </v-layout>
      </v-container>
    </div>
   
  </div>
</template>
<script>
import app_menu from '../Menu'
import app_footer from './Footer'
import MenuVertical from './Menu'
import List from './List'
import { APP_NAME, URLWEB } from '../../app.config'
require('../../../static/css/style_doc.css')
export default {
  name: 'list-place-doc',
  components: {
    app_menu,
    app_footer,
    MenuVertical,
    List
  },
  data() {
    return {
      APP_NAME: APP_NAME,
      keyMenu: '1',
      url: URLWEB,
    }
  },
  filters: {

  },
  computed: {

  },
  watch: {},
  methods: {

  },
  created() {

  },
  mouted() {

  }
};

</script>
<style scoped>
.header {
  background-color: transparent ! important;
  background-repeat: no-repeat;
  height: 300px;
  background-size: cover;
  background-position: center;
  margin-top: -19px;
  background-image:url(/static/img/ilustraciones/hero-circles-a5159d5b.svg);
}

</style>
