<template>
  <div>
    <!-- <app_menu></app_menu> -->
    <div class="container-xxl">
      <v-container grid-list-md>
        <v-layout row wrap>
          <v-flex md3>
            <MenuVertical active="13"></MenuVertical>
          </v-flex>
          <v-flex md9>
            <v-layout row wrap mx-4 class="text-cosmos-black leading-normal">
              <!-- ---------------- AQUI EMPIEZA EL CONTENIDO ----------------------------- -->
              <section id="dashboardAdminCentral">
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12 d->
                    <span class="dispay-1 font-weight-black">Métodos de pago</span>
                  </v-flex>
                  <v-flex xs12 text-xs-left>
                    <figure class="screenshot">
                      <v-img :src="url+'static/img/doc/payout/tururuta_payout.png'" max-height="450" contain></v-img>
                      <figcaption>Métodos de pago</figcaption>
                      <span id="bubbleListPayout1" class="ind" style="top:20%; left:45%;">1</span>
                      <span id="bubbleListPayout2" class="ind" style="top:23%; left:30%;">2</span>
                      <span id="bubbleListPayout3" class="ind" style="top:23%; left:65%;">3</span>
                      <span id="bubbleListPayout4" class="ind" style="top:25%; left:40%;">4</span>                     
                    </figure>
                  </v-flex>
                  <v-flex xs12 mt-3>
                    <ListBubbles title="En esta pantalla" :list="bubblesPayout"></ListBubbles>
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
import ListBubbles from './ListBubbles'
import { APP_NAME, URLWEB } from '../../app.config'
require('../../../static/css/style_doc.css')
export default {
  name: 'list-place-doc',
  components: {
    app_menu,
    app_footer,
    MenuVertical,
    List,
    ListBubbles
  },
  data() {
    return {
      keyMenu: '1',
      url: URLWEB,
      bubblesPayout: [
        { text: '<strong>Nombre de la ruta</strong>', idBubble: 'bubbleListPayout1' },
        { text: '<strong>Número de la unidad</strong>', idBubble: 'bubbleListPayout2' },
        { text: '<strong>Ganancias</strong>', idBubble: 'bubbleListPayout3' },
        { text: '<strong>Número de pasajeros</strong>', idBubble: 'bubbleListPayout4' }
      ]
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
