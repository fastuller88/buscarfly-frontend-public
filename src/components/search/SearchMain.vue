<template>
  <div>
    <v-card style="background-color:white; margin:auto" class="pa-1 radius">
      <v-form v-model="valid" ref="form" lazy-validation>
        <v-container fluid grid-list-xs class="pa-0">
          <v-layout pa-2 row wrap justify-space-between>
            <!--           <v-flex xs12 class="mb-2">
            <v-btn style="width:100px" small class="highlighted ml-0 mr-0" v-bind:style="[isVuelta ? styleUnSelect : '']" @click="isVuelta = false">Ida
            </v-btn> -->
            <!--             <v-btn
              style="width:100px"
              small
              v-bind:style="[!isVuelta ? styleUnSelect : '']"
              class="highlighted ml-0 mr-0"
              @click="isVuelta = true"
              >Ida y Vuelta
            </v-btn> -->
            <!--           </v-flex> -->
            <v-flex xs12 sm12 md12 lg12 class="mt-2">
              <!-- 
            <v-select  full-width prepend-inner-icon="trip_origin" :loading="isLoadingPlaces"  return-object outline single-line hide-details item-value="name" item-text="name" :items="resultado_lugares" v-model="seleccionado_lugar_desde" placeholder=" Desde: Ciudad, lugar ó terminal" autocomplete no-data-text="Sin resultados" append-icon="" dense>
              <template slot="no-data">
                <v-list-tile>
                  <v-list-tile-title>
                    Sin resultados
                  </v-list-tile-title>
                </v-list-tile>
              </template>
              <template slot="item" slot-scope="{ item, tile }">
                <v-list-tile-avatar class="headline font-weight-light white--text">
                  <v-icon height="30" color="textpres2">{{item.type == 'city' ? 'fas fa-map-marker-alt' : item.type == 'Terminal Terrestre' ? 'fas fa-bus' : item.type == 'Aeropuerto' ? 'fas fa-plane' : item.type == 'Estacion' ?' fas fa-train' : item.type == 'Oficina' ? 'fas fa-store-alt' : item.type = 'Parada' ? 'fas fa-street-view' : ''}}</v-icon>
                </v-list-tile-avatar>
                <v-list-tile-content>
                  <v-list-tile-title class="subheading textpres2--text" v-text="item.name"></v-list-tile-title>
                </v-list-tile-content>
                <v-list-tile-action>
                  <small class="gris--text">{{item.country}}</small>
                </v-list-tile-action>
              </template>
            </v-select>
 -->
              <SelectForPhones :data="resultado_lugares" @appendEvent="handlerAppendEvent($event)" :loading="isLoadingPlaces" v-model="seleccionado_lugar_desde" prepend="trip_origin" append="swap_vert" :placeholder="$t('from')"></SelectForPhones>
            </v-flex>
            <v-flex xs12 sm12 md12 lg12 class="mt-2">
              <SelectForPhones :data="resultado_lugares" :loading="isLoadingPlaces" v-model="seleccionado_lugar_hasta" prepend="fas fa-map-marker-alt" :placeholder="$t('to')" append=""></SelectForPhones>
              <!--             <v-select prepend-inner-icon="fas fa-map-marker-alt" :loading="isLoadingPlaces"  return-object outline single-line hide-details item-value="name" item-text="name" :items="resultado_lugares" v-model="seleccionado_lugar_hasta" placeholder=" Hasta: Ciudad, lugar ó terminal" autocomplete no-data-text="Sin resultados" append-icon="" dense>
              <template slot="no-data">
                <v-list-tile>
                  <v-list-tile-title>
                    Sin resultados
                  </v-list-tile-title>
                </v-list-tile>
              </template>
              <template slot="item" slot-scope="{ item, tile }">
                <v-list-tile-avatar class="headline font-weight-light white--text">
                  <v-icon height="30" color="textpres2">{{item.type == 'city' ? 'fas fa-map-marker-alt' : item.type == 'Terminal Terrestre' ? 'fas fa-bus' : item.type == 'Aeropuerto' ? 'fas fa-plane' : item.type == 'Estacion' ?'fas fa-train' : item.type == 'Oficina' ? 'fas fa-store-alt' : item.type = 'Parada' ? 'fas fa-street-view' : ''}}</v-icon>
                </v-list-tile-avatar>
                <v-list-tile-content>
                  <v-list-tile-title class="subheading textpres2--text" v-text="item.name"></v-list-tile-title>
                </v-list-tile-content>
                <v-list-tile-action>
                  <small class="gris--text">{{item.country}}</small>
                </v-list-tile-action>
              </template>
            </v-select> -->
            </v-flex>
            <!--           <v-flex xs12 sm12 md12 lg12 mt-2>
            <v-select outline single-line item-text="city" hide-details :items="resultado_lugares" v-model="seleccionado_lugar_hasta" placeholder="Hasta: Ciudad, lugar ó terminal" no-data-text="Sin resultados" append-icon="" max-height="155" dense autocomplete :search-input.sync="search_hasta"></v-select>
          </v-flex> -->
            <v-flex xs12 sm12 md12 lg12 v-if="isVuelta" mt-2>
              <v-layout row wrap>
                <v-flex xs12 sm6 pr-1>
                  <v-menu lazy :close-on-content-click="true" v-model="menuDateSalida" transition="scale-transition" offset-y full-width :nudge-right="40" max-width="290px" min-width="290px">
                    <v-text-field outline single-line hide-details readonly slot="activator" class="elevation-0" v-model="dateSalidaFormatted" append-icon="event"></v-text-field>
                    <v-date-picker color="primary" :min="minDate" v-model="dateSalida" :locale="$i18n.locale" @input="dateSalidaFormatted = formatDate($event)" no-title scrollable actions>
                    </v-date-picker>
                  </v-menu>
                </v-flex>
                <v-flex xs12 sm6 pl-1 mt-2>
                  <v-menu lazy :close-on-content-click="true" v-model="menuDateVuelta" transition="scale-transition" offset-y full-width :nudge-right="40" max-width="290px" min-width="290px">
                    <v-text-field outline hide-details readonly slot="activator" label="Vuelta" class="elevation-0" v-model="dateVueltaFormatted" append-icon="event"></v-text-field>
                    <v-date-picker color="primary" :min="minDateVuelta" v-model="dateVuelta" :locale="$i18n.locale" @input="dateVueltaFormatted = formatDate($event)" no-title scrollable :show-current="minDateVuelta" :events="functionEvents" event-color="primary" actions>
                    </v-date-picker>
                  </v-menu>
                </v-flex>
              </v-layout>
            </v-flex>
            <v-flex xs12 sm12 md12 lg12 v-if="!isVuelta" mt-2>
              <CalendarForPhones prepend="event" :placeholder="$t('departure')" v-model="dateSalida"></CalendarForPhones>
              <!--             <v-menu lazy :close-on-content-click="true" v-model="menuDateSalida" transition="scale-transition" offset-y full-width :nudge-right="40" max-width="290px" min-width="290px">
              <v-text-field outline single-line hide-details readonly slot="activator" label=" Salida" class="elevation-0" v-model="dateSalidaFormatted" prepend-inner-icon="event"></v-text-field>
              <v-date-picker color="primary" :min="minDate" v-model="dateSalida" locale="es" @input="dateSalidaFormatted = formatDate($event)" no-title scrollable actions>
              </v-date-picker>
            </v-menu> -->
            </v-flex>
            <!-- 
          <v-flex xs6 class="pr-1">
            <v-menu
              offset-y
              :close-on-content-click="false"
              :nudge-width="200"
              style="width:100%"
            >
              <v-btn
                large
                slot="activator"
                color="white"
                dark
                block
                style="width:100%"
              >
                <v-icon color="gris">person</v-icon
                ><span class="ml-2 gris--text body-2">{{
                  numeroPasajeros
                }}</span>
              </v-btn>
              <v-card>
                <v-card-title
                  primary-title
                  class="subheading highlighted layout justify-center"
                >
                  Pasajeros
                </v-card-title>
                <v-divider></v-divider>
                <v-list>
                  <v-list-tile>
                    <v-list-tile-title>Adultos</v-list-tile-title>
                    <v-list-tile-action>
                      <el-input-number
                        v-model="numeroPasajeros"
                        controls-position="right"
                        :min="1"
                        :max="4"
                      ></el-input-number>
                    </v-list-tile-action>
                  </v-list-tile>
                </v-list>
              </v-card>
            </v-menu>
          </v-flex>
          <v-flex xs6 class="pl-1">
            <v-menu
              offset-y
              :close-on-content-click="false"
              :nudge-width="200"
              style="width:100%"
            >
              <v-btn
                large
                class="body-1"
                slot="activator"
                color="white"
                dark
                block
              >
                <AmanecerIcon
                  v-bind:fill-color="isManana ? '#666666' : '#eaeaea'"
                  v-bind:style="[styleSelectMomentoActivo]"
                />
                <SunIcon
                  v-bind:fill-color="isTarde ? '#666666' : '#eaeaea'"
                  v-bind:style="[styleSelectMomentoActivo]"
                />
                <NocheIcon
                  v-bind:fill-color="isNoche ? '#666666' : '#eaeaea'"
                  v-bind:style="[styleSelectMomentoActivo]"
                />
              </v-btn>
              <v-card>
                <v-card-title
                  primary-title
                  class="subheading highlighted layout justify-center"
                >
                  Momento del día
                </v-card-title>
                <v-divider></v-divider>
                <v-list>
                  <v-list-tile>
                    <AmanecerIcon
                      fillColor="#666"
                      style="height: 24px; width: 44px"
                    />
                    <v-list-tile-title>
                      <v-list-tile-title>Mañana</v-list-tile-title>
                    </v-list-tile-title>
                    <v-list-tile-action>
                      <el-switch v-model="isManana"></el-switch>
                    </v-list-tile-action>
                  </v-list-tile>
                  <v-list-tile>
                    <SunIcon
                      fillColor="#666"
                      style="height: 24px; width: 44px"
                    />
                    <v-list-tile-title>Tarde</v-list-tile-title>
                    <v-list-tile-action>
                      <el-switch v-model="isTarde"></el-switch>
                    </v-list-tile-action>
                  </v-list-tile>
                  <v-list-tile>
                    <NocheIcon
                      fillColor="#666"
                      style="height: 24px; width: 44px"
                    />
                    <v-list-tile-title>Noche</v-list-tile-title>
                    <v-list-tile-action>
                      <el-switch v-model="isNoche"></el-switch>
                    </v-list-tile-action>
                  </v-list-tile>
                </v-list>
              </v-card>
            </v-menu>
          </v-flex> -->
            <v-flex xs12 mt-1>
              <!--             <v-btn large block color="buscar" height=30 dark @click="buscarViajes" class="round">
              Buscar
            </v-btn> -->
              <v-btn large @click="buscarViajes" block dark style="height:50px;" class="btn-pri">{{ $t('search') }}</v-btn>
            </v-flex>
          </v-layout>
        </v-container>
      </v-form>
    </v-card>
  </div>
</template>
<script>
require('../../../static/css/style.css')
import axios from 'axios';
import { HTTP, APIENDPOINT, SERVER_TURURUTA, SERVICE_TOURS, TOKEN_BCF } from '../../app.config';
import Logo from "../../../static/img/icons/buscarfly.vue"
import SelectForPhones from '../myComponents/SelectForPhones'
import CalendarForPhones from '../myComponents/CalendarForPhones'
import moment from 'moment';
import { _ } from 'underscore';

export default {
  components: {
    SelectForPhones,
    CalendarForPhones,
    Logo
  },
  props: ['origen', 'destino', 'fechaSalida'],
  data() {
    return {
      dialogDeparture: false,
      isLoadingPlaces: false,
      listServiceTours: [],
      valid: false,
      seleccionado_lugar_desde: null,
      seleccionado_lugar_hasta: null,
      lugares_desde: [],
      lugares_hasta: [],
      timestamp: Date.now(),
      dateSalida: null,
      dateVuelta: null,
      menuDateVuelta: false,
      menuDateSalida: false,
      dateVueltaFormatted: null,
      dateSalidaFormatted: null,
      search_desde: null,
      search_hasta: null,
      resultado_lugares: [],
      isVuelta: false,
      minDate: '2018-02-20',
      minDateVuelta: '',
      lenguaje: this.$i18n.locale,
      diasRangoInicial: 7,
      numeroPasajeros: 1,
      isManana: true,
      isTarde: true,
      isNoche: true,
      numeroMomentoDia: 3,
      serviceTour: '',
      config: '',
      siteMap: '',
      rules: {
        required: value => !!value || 'Requerido'
      },
      styleUnSelect: {
        color: 'grey',
        'background-color': 'transparent'
      },
      styleSelectMomentoActivo: {
        color: '#6666',
        height: '24px',
        width: '24px'
      },
      styleSelectMomentoInactivo: {
        color: '#fff',
        height: '24px',
        width: '24px'
      }
    };
  },

  watch: {
    seleccionado_lugar_desde(val) {
      "cambia en el padre"
      // console.log(val)
    },
    origen(val) {
      //this.seleccionado_lugar_desde = val;
    },
    destino(val) {
      //this.seleccionado_lugar_hasta = val;
    },
    fechaSalida(val) {
      this.dateSalida = this.minDate = moment(val, 'DD-MM-YYYY').format(
        'YYYY-MM-DD'
      );
      this.dateVuelta = moment(val, 'DD-MM-YYYY')
        .add(this.diasRangoInicial, 'days')
        .format('YYYY-MM-DD');
      this.minDateVuelta = moment(val, 'DD-MM-YYYY').format('YYYY-MM-DD');
      this.dateSalidaFormatted = moment(val, 'DD-MM-YYYY').format('ddd D MMM');
      this.dateVueltaFormatted = moment(val, 'DD-MM-YYYY')
        .add(this.diasRangoInicial, 'days')
        .format('ddd D MMM');
    }
  },
  methods: {
    handlerAppendEvent(val) {
      this.invertPlaces();
    },
    invertPlaces() {
      let aux = this.seleccionado_lugar_desde;
      this.seleccionado_lugar_desde = this.seleccionado_lugar_hasta;
      this.seleccionado_lugar_hasta = aux;
    },
    querySelectionsDesde(v) {

      // console.log(v)
      // this.lugares_desde = this.resultado_lugares.filter(e => {
      //   return (e || '').toLowerCase().indexOf((v.county || '').toLowerCase()) > -1;
      // });
    },
    querySelectionsHasta(v) {
      // this.lugares_hasta = this.resultado_lugares.filter(e => {
      //   return (e || '').toLowerCase().indexOf((v.county || '').toLowerCase()) > -1;
      // });
    },
    formatDate(date) {
      if (!date) {
        return null;
      }
      //para cambiar la fecha minima del regreso cuando cambia la del salida
      if (this.dateSalida > this.dateVuelta) {
        this.dateVuelta = moment(date)
          .add(this.diasRangoInicial, 'days')
          .format('YYYY-MM-DD');
        this.dateVueltaFormatted = moment(date)
          .add(this.diasRangoInicial, 'days')
          .format('ddd D MMM');
      }

      this.minDateVuelta = moment(this.dateSalida).format('YYYY-MM-DD');
      return moment(date).format('ddd D MMM');
    },
    buscarViajes() {
      // console.log(this.seleccionado_lugar_desde)
      if (this.$refs.form.validate()) {
        localStorage.setItem(
          'seleccionado_lugar_desde',
          this.seleccionado_lugar_desde
        );
        localStorage.setItem(
          'seleccionado_lugar_hasta',
          this.seleccionado_lugar_hasta
        );

        this.$router.push(
          `/results?departure=${this.seleccionado_lugar_desde.name}&dcountry=${this.seleccionado_lugar_desde.country}&arrival=${this.seleccionado_lugar_hasta.name}&acountry=${this.seleccionado_lugar_hasta.country}&departure_date=${moment(this.dateSalida, "YYYY-MM-DD").format("DD-MM-YYYY")}&isreturn=${this.isVuelta}&return_date=${
            moment(this.dateVuelta, "YYYY-MM-DD").format("DD-MM-YYYY")
          }&adult=${this.numeroPasajeros}`
        );
      }
    },
    functionEvents(date) {
      return date > this.dateSalida && date < this.dateVuelta;
    },
    getServiceTours() {
      //obtiene todos los services tours. Tururuta es el primero
      HTTP.get('buscarfly/services', {
          headers: {
            Authorization: 'Bearer ' + TOKEN_BCF
          }
        })
        .then(res => {
          this.listServiceTours = res.data;
          // service tour TURURUTA
          this.serviceTour = this.listServiceTours[0];
          this.config = {
            headers: {
              Authorization: 'Bearer ' + this.serviceTour.token_service
            }
          }
          this.loadPlaces();
        })
        .catch(e => {
          console.log(e)
        })
    },
    getSiteMapCompost(link) {
      return `<url><loc>https://www.buscarfly.com/${link}</loc><lastmod>2019-10-24T17:00:00+00:00</lastmod></url>`

    },
    createLinks() {
      return new Promise((resolve, reject) => {
        let combination = []
        let xml = []
        this.siteMap = "<?xml version='1.0' encoding='UTF-8'?><urlset xmlns='http://www.sitemaps.org/schemas/sitemap/0.9' xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xsi:schemaLocation='http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd'>"
        let originPlaces = JSON.parse(JSON.stringify(this.resultado_lugares));
        let arrivalPlaces = JSON.parse(JSON.stringify(this.resultado_lugares));
        console.log(originPlaces)
        _.each(originPlaces, departure => {
          _.each(arrivalPlaces, arrival => {
            if (departure.name !== arrival.name) {
              let ori = departure.name
              let dest = arrival.name
              ori = ori.split(' ').join('%20')
              dest = dest.split(' ').join('%20')
              let link = "'/bus/" + ori + "/" + dest+ "'"
              let link2 = "bus/" + ori + "/" + dest
              combination.push(link)
              xml.push(this.getSiteMapCompost(link2))
              // this.siteMap += this.getSiteMapCompost(link2)
              if (arrivalPlaces.indexOf(arrival) + 1 == arrivalPlaces.length) {
                this.siteMap += "</urlset>"
                resolve({link:combination, siteMap: xml})
              }
            }
          })
        })
      });
    },
    async processCreateLinks(){
      let result = await this.createLinks();
      // result = JSON.parse(result.link)
      console.log(result)
      var FileSaver = require('file-saver');
      var blob = new Blob([result.siteMap], {type: "text/plain;charset=utf-8"});
      FileSaver.saveAs(blob, "sitemap.xml");      
    },
    loadPlaces() {
      this.isLoadingPlaces = true;
      // console.log("places");
      // console.log(this.serviceTour.url_service + 'places')
      // console.log(this.config)

      axios.get(this.serviceTour.url_service + 'places', this.config)
        .then(response => {
          this.isLoadingPlaces = false;
          // console.log(localStorage.getItem('seleccionado_lugar_hasta'))

          this.resultado_lugares = response.data;

          if (localStorage.getItem('seleccionado_lugar_desde')) {
            this.seleccionado_lugar_desde = JSON.parse(localStorage.getItem('seleccionado_lugar_desde'));
          }
          if (localStorage.getItem('seleccionado_lugar_hasta')) {
            this.seleccionado_lugar_hasta = JSON.parse(localStorage.getItem('seleccionado_lugar_hasta'));
          }
          
        })
        .catch(e => {
          console.log(e);
        });
    }
  },
  mounted: function() {
    this.getServiceTours();
    moment.locale(this.$i18n.locale);
    this.dateSalida = this.minDate = moment().format('YYYY-MM-DD');
    this.dateVuelta = moment()
      .add(this.diasRangoInicial, 'days')
      .format('YYYY-MM-DD');
    this.minDateVuelta = moment().format('YYYY-MM-DD');
    this.dateSalidaFormatted = moment().format('ddd D MMM');
    this.dateVueltaFormatted = moment()
      .add(this.diasRangoInicial, 'days')
      .format('ddd D MMM');


  }
};

</script>
<style>
.theme--light.v-text-field--outline>.v-input__control>.v-input__slot:hover {
  border: 1px solid #fff ! important;
}

/*.theme--light.v-icon {
  color: rgba(0, 0, 0, .34) ! important;
}
*/
.v-menu__content {
  z-index: 99999 ! important;
}

.theme--light.v-text-field--outline>.v-input__control>.v-input__slot {
  /*border: 1.2px solid rgba(0, 0, 0, .08) ! important;*/
  border: 1px solid #fff ! important;
  border-radius: 8px ! important;
  background-color: #f1f2f6 ! important;
}


.v-list--dense .v-list__tile:not(.v-list__tile--avatar) {
  height: 50px ! important;
  border-bottom: 1px solid rgba(0, 0, 0, .1) ! important
}


.radius {
  border-radius: 8px ! important;
}

.v-icon {
  -webkit-transition: none ! important;
}

</style>
