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
                    <span class="headline font-weight-bold">¿Qué es {{APP_NAME}}?</span>
                  </v-flex>
                  <v-flex xs12 text-xs-left>
                    <p class="font-pha">
                        tururuta es una plataforma para la administración de flotas de transporte, venta y comercialización en línea de boletos de autobús o tren. Está especialmente desarrollada para las necesidades de las empresas de transporte de pasajeros, tales como largas distancias, autobuses interurbanos, servicios de enlaces con los aeropuertos, operadores ferroviarios privados y vuelos chárter. 

                        La plataforma está diseñada para que resulte amigable y fácil de usar. Está optimizada para cualquier tipo de dispositivo. 

                        tururuta permite la venta de boletos mediante diversos canales de distribución: los transportistas pueden vender boletos en ventanilla y en línea, pero también por medio de agencias o puntos de de venta sobre una base de pospago.                    
                      </p> 
                  </v-flex>
                  <v-flex xs12 text-xs-left>
                    <span class="headline font-weight-bold">¿Qué necesito para utilizar tururuta en mis oficinas?</span>
                  </v-flex>
                  <v-flex xs12 text-xs-left>
                    <p class="font-pha">
                      Necesitas una computadora o una tableta por oficina, una conexión a internet y cualquier impresora de boletos (espon, bematech, etc.).
                    </p>
                  </v-flex> 
                  <v-flex xs12 text-xs-left>
                    <span class="headline font-weight-bold">¿Cómo empezar?</span>
                  </v-flex>
                  <v-flex xs12 text-xs-left>
                    <p class="font-pha">
                      Primero, create una cuenta indicando tu nombre completo, el nombre de tu empresa, el país, tu correo electrónico y tu contraseña.
                    </p>
                    <p>
                      Cuando empiezas a utilizar tururuta, te acompañamos en la creación de tu primera ruta. Un tutorial te explica paso a paso como funciona tururuta. Primero empiezas creando dos lugares, o más, en función de tu ruta. Luego, creas tu ruta, y los precios que corresponden. Y por finalizar creas tu planificación. Si quieres, podrás añadir directamente uno de tus usuarios. Al completar la parte de la administración, terminarás el tutorial y accederás al tablero de tu companía.
                    </p>
                    <p>
                      Para empezar a vender boletos tendrás que llenar toda la información relativa a la configuración de tu empresa. Esta información servirá a tus usuarios para encontrar tu dominio, ver tu nombre aparecer en el boleto, o poder contactarte si necesitan.
                    </p>
                    <p>
                      Si necesitas más información, te recomendamos que leas esta documentación.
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
