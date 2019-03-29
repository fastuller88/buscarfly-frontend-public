<template>
  <div id="listPrices">
    <Menu></Menu>
    <MenuTabs class="mb-4" :data="data" :active="0"></MenuTabs>
    <div class="divi">
    <div class="container-lg">
      <v-layout row wrap justify-center align-center>
        <v-flex xs10 mt-0 v-if="data.tracks">
          <span  class="counter-paradas">{{data.stops.length - 2}}</span>
          <span class="mr-3 highlighted gris--text">{{data.stops.length - 2 === 1 ? 'Parada': 'Paradas'}}</span>
          <span  class="counter-tramos">{{data.tracks.length}}</span>
          <span class="mr-3 highlighted gris--text">{{data.tracks.lengthh === 1 ? 'Trayecto' : 'Trayecto'}}</span>
        </v-flex>
        <v-spacer></v-spacer>
        <v-btn v-if="$can('update', 'routes')"  :to="COMPANY_DOMAIN+'/admin/routes/new?route=' + data._id" class="button-primary justify-end" color="primaryold white--text" small>Editar ruta</v-btn>
      </v-layout>
      <v-flex xs12 mt-3>
        <v-card flat class="card-resultado px-5">
          <v-layout row wrap>
            <v-flex xs12 mt-5 my-2>
              <v-layout row wrap>
                <v-flex xs7>
                </v-flex>
                <v-flex xs3 text-xs-center>
                  <h4 class="negro--text"><v-icon small color="primary">access_time</v-icon> Tiempo (hrs.)</h4>
                </v-flex>
                <v-flex text-xs-center>
                  <h4 class="negro--text"><v-icon small color="primary">timer</v-icon> Espera (min.)</h4>
                </v-flex>
              </v-layout>
            </v-flex>
            <v-flex xs12 mb-5>
              <v-layout row wrap v-for="horario in data.tracks" :key="horario._id" align-center justify-center py-2>
                <v-flex xs3>
                  <span class="title">{{horario.lugar_origen.county}}</span><br />
                  <span class="caption">{{horario.lugar_origen.name}}</span>
                </v-flex>
                <v-flex xs1>
                  <v-icon color="primary">keyboard_arrow_right</v-icon>
                </v-flex>
                <v-flex xs3 pl-4>
                  <span class="title">{{horario.lugar_destino.county}}</span><br />
                  <span class="caption">{{horario.lugar_destino.name}}</span>
                </v-flex>
                <v-flex xs3 text-xs-center>
                  <span class="title">{{horario.duracion_horas}}:{{horario.duracion_minutos}}</span><br />
                </v-flex xs2>
                <v-flex pl-2 text-xs-center>
                  <span v-if="horario.tiempo_espera !== '00'" class="title">{{horario.tiempo_espera}}</span><br />
                </v-flex>
                <v-flex xs12 mb-3>
                  <v-divider></v-divider>
                </v-flex>
              </v-layout>
            </v-flex>
          </v-layout>
          </v-layout>
        </v-card>
      </v-flex>
    </div>
  </div>
</div>
</template>
<script>
import { _ } from 'underscore'
import Menu from '../../Menu'
import MenuTabs from './MenuTabs'
import axios from 'axios'

import { HTTP, MBOX_ACC_TOKEN } from '../../../../app.config'
import store from '../../../../store'
require('../../../../../static/css/style.css')
export default {
  name: 'route-tb-company',
  components: {
    MenuTabs,
    Menu,

  },
  data() {
    return {
      COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
      data: [],
      route: ''
    }
  },
  filters: {

  },
  computed: {},
  watch: {},
  methods: {
    cargarCompany() {
      this.$Progress.start();
      HTTP.get(`admin/find/route/${this.companyId}/${this.route}`)
        .then(response => {
          let result = response.data
          this.data = result.data[0];
          this.$Progress.finish();
        })
        .catch(e => {
          console.log(e)
          this.$Progress.fail();
          //this.$router.replace("/")
          this.$store.dispatch('emitError', e);
          this.$router.replace("/admin/route/NotFound/404");
        })
    }
  },
  created() {
    this.route = this.$route.params.route
    this.companyId = localStorage.getItem('companyId')
    this.cargarCompany()
  },
  mouted() {}
};

</script>
<style>

</style>
