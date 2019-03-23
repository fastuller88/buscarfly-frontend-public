<template>
  <div>
    <!-- <app_menu></app_menu> -->
    <div class="container-xxl">
      <v-container grid-list-md>
        <v-layout row wrap>
          <v-flex md2>
            <MenuVertical active="0"></MenuVertical>
          </v-flex>
          <v-flex md10>
            <v-layout row wrap ml-5 class="text-cosmos-black leading-normal">
              <!-- ---------------- AQUI EMPIEZA EL CONTENIDO ----------------------------- -->
              <section>
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12>
                    <span class="display-1 font-weight-black">Lugares</span>
                  </v-flex>
                  <v-flex xs12 mb-4>
                    <v-divider></v-divider>
                  </v-flex>
                  <v-flex xs12 text-xs-left>
                    <span class="headline font-weight-bold">Nuevo lugar</span>
                  </v-flex>
                  <v-flex xs12 text-xs-left>
                    <p class="font-pha">
                      Añadir nuevos <strong>lugares</strong> es importante para que tus rutas sean bien completas. Se recomienda crear todos los lugares donde suben y bajan pasajeros, paradas fijas en terminales o en la calle, y lugares de importancia turística; por ejemplo, si tu ruta es Cuenca-Guayaquil pasando por el parque Nacional Cajas sería interesante que pongas una parada ahí.
                    </p>
                    <figure>
                      <v-img :src="url+'static/img/doc/tururuta_ingreso_lugar.jpg'" max-height="350" contain></v-img>
                      <figcaption>Pantalla ingreoso de lugare</figcaption>
                    </figure>
                    <p>
                      Se tiene que pinchar <strong>Nuevo</strong> en el cuadro <strong>Lugares</strong>.
                    </p>
                  </v-flex>
                </v-layout>
              </section>



              <section>
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12 text-xs-left>
                    <span class="headline font-weight-bold">Editar lugar</span>
                  </v-flex>
                  <v-flex xs12 text-xs-left>
                    <p class="font-pha">
                      Añadir nuevos <strong>lugares</strong> es importante para que tus rutas sean bien completas. Se recomienda crear todos los lugares donde suben y bajan pasajeros, paradas fijas en terminales o en la calle, y lugares de importancia turística; por ejemplo, si tu ruta es Cuenca-Guayaquil pasando por el parque Nacional Cajas sería interesante que pongas una parada ahí.
                    </p>
                    <figure>
                      <v-img :src="url+'static/img/doc/tururuta_ingreso_lugar.jpg'" max-height="350" contain></v-img>
                      <figcaption>Pantalla ingreoso de lugare</figcaption>
                    </figure>
                    <p>
                      Se tiene que pinchar <strong>Nuevo</strong> en el cuadro <strong>Lugares</strong>.
                    </p>
                  </v-flex>
                </v-layout>
              </section>              
              <!-- /-------------------- AQUI TERMINA EL CONTENIDO ------------------------- -->
            </v-layout>
          </v-flex>
        </v-layout>
      </v-container>
    </div>
    <app_footer></app_footer>
  </div>
</template>
<script>
import app_menu from '../Menu'
import app_footer from '../Footer'
import MenuVertical from './Menu'
import { APP_NAME, URLWEB } from '../../app.config'
require('../../../static/css/style_doc.css')
export default {
  name: 'list-place-doc',
  components: {
    app_menu,
    app_footer,
    MenuVertical
  },
  data() {
    return {
      keyMenu: '1',
      url: URLWEB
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
<style>
.doc-style: {}

</style>
