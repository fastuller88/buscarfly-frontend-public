<template>
  <div id="serachSchedule" class="gris5">
    <div v-if="$vuetify.breakpoint.mdAndDown" class="white">
      <v-toolbar height="55px" class="elevation-0 white--text menu-phones">
        <v-btn flat icon large>
          <v-icon large color="grey lighten-1" @click="$router.go(-1)">arrow_back_ios</v-icon>
        </v-btn>
        <v-flex xs12 text-xs-center py-1>
          <span class="font-weight-black">{{seleccionado_lugar_desde.name}} - {{seleccionado_lugar_hasta.name}}</span><br />
          <span>{{dateSalida}}</span>
        </v-flex>
        <v-spacer></v-spacer>
        <v-btn flat icon>
          <v-icon large color="grey lighten-1" @click="showSearch=!showSearch">search</v-icon>
        </v-btn>
      </v-toolbar>
    </div>
    <div v-else>
      <Menu color="primary--text" class="white"></Menu>
    </div>
    <!-- <v-divider></v-divider> -->
    <v-layout row wrap v-if="isSearchForCompany">
      <v-flex xs12>
        <v-card class="elevation-0">
          <div class="container-xl mx-auto">
            <v-container grid-list-md class="mb-0 pb-1 mt-0 pt-0">
              <v-layout align-center justify-end row fill-height v-if="isSearchForCompany" class="pr-3">
                <v-flex>
                <h1 class="headline textpres2--text">Horarios y precios de pasajes de <strong>{{companyData.name}}</strong></h1>
                </v-flex>
                <div class="my-1">
                  <img height="30px" :src="companyData.logo"></img>
                </div>
              </v-layout>
            </v-container>
          </div>
        </v-card>
      </v-flex>
    </v-layout>
    <v-layout row wrap v-show="$vuetify.breakpoint.lgAndUp">
      <v-flex xs12>
        <v-card class="elevation-0">
          <div class="container-xl mx-auto">
            <v-container grid-list-md class="mb-0 pb-1 mt-0 pt-0">
              <v-layout row wrap class="mb-2">
                <v-flex xs12>
                  <v-card flat class='pa-1 elevation-0'>
                    <v-layout row wrap>
                      <v-flex xs12 lg4>
                        <SelectForPhones :append="$vuetify.breakpoint.mdAndDown ? 'swap_vert' : 'swap_horiz'" @appendEvent="handlerAppendEvent($event)" :data="resultado_lugares" :loading="isLoadingPlaces" @change="handleSelectOrigin" v-model="seleccionado_lugar_desde" prepend="trip_origin" placeholder=" Desde: Ciudad, lugar ó terminal"></SelectForPhones>
                        </v-icon>
                      </v-flex>
                      <v-flex xs12 lg4>
                        <SelectForPhones :data="resultado_lugares" :loading="isLoadingPlaces" @change="handleSelectFinish" v-model="seleccionado_lugar_hasta" prepend="fas fa-map-marker-alt" placeholder=" Hasta: Ciudad, lugar ó terminal"></SelectForPhones>
                      </v-flex>
                      <v-flex xs12 lg2>
                        <CalendarForPhones prepend="event" placeholder="Salida" v-model="dateSalida"></CalendarForPhones>
                        <!--                         <v-menu lazy :close-on-content-click="true" v-model="menuDateSalida" transition="scale-transition" offset-y full-width>
                          <v-text-field outline single-line hide-details readonly slot="activator" label=" Salida" class="elevation-0" v-model="computedDateFormattedMomentjs" prepend-inner-icon="event"></v-text-field>
                          <v-date-picker color="primary" :min="minDate" v-model="dateSalida" locale="es" no-title scrollable actions>
                          </v-date-picker>
                        </v-menu> -->
                      </v-flex>
                      <v-flex>
                        <v-layout align-start justify-center row fill-height px-2>
                          <!-- <v-btn block @click="buscarToGo" class="button-primary" color="white--text">Buscar</v-btn> -->
                          <v-btn large @click="buscarToGo" block dark style="height:52px;" class="btn-pri radius">{{ $t('search') }}</v-btn>
                        </v-layout>
                        <!-- <el-button @click="buscarToGo" style='width:100%; height:38px' type="danger" class='body-2 pa-2'>Buscar</el-button> -->
                      </v-flex>
                    </v-layout>
                  </v-card>
                </v-flex>
              </v-layout>
            </v-container>
          </div>
        </v-card>
      </v-flex>
    </v-layout>
    <!-- <v-container grid-list-md v-bind:style='[styleContainerSearch]'>    -->
    <!-- <div class="container-xl mx-auto"> -->
    <div class="container-xl mx-auto mt-3">
      <v-container grid-list-md class="mt-0 pt-0">
        <!--         <v-flex my-4>
          <v-divider></v-divider>
        </v-flex> -->
        <!--    </el-form>   -->
        <v-layout row wrap>
          <v-flex xs4 hidden-sm-and-down>
            <v-card flat class='section-gray-dark '>
              <div id='map_search' class='map_search'> </div>
              <v-container>
                <v-layout row wrap>
                  <v-flex>
                    <v-divider class='mt-2 mb-2'></v-divider>
                  </v-flex>
                  <v-flex xs12>
                    <span class="texto-titulos-filtros body-2">{{ $t('stations-filter')}}</span>
                  </v-flex>
                  <v-flex xs12>
                    <span class="texto-titulos-filtros body-2 text-capitalize">{{placeOriginSelected !=null ? placeOriginSelected.county : ''}}</span>
                  </v-flex>
                  <v-flex xs12 mb-1 py-0>
                    <div v-for="item in salidas" style="max-width: 300px;" class="pr-2">
                      <el-checkbox v-model="salidas.length == 1 ? true: item.checked" @change="filtrarTodo" :disabled="salidas.length == 1 ? true : false"></el-checkbox><span class="caption gris--text text-capitalize"> {{item.lugar_origen.name}}</span>
                    </div>
                  </v-flex>
                  <v-flex xs12>
                    <span class="texto-titulos-filtros body-2 text-capitalize">{{placeFinishSelected!=null ? placeFinishSelected.county : ''}}</span>
                  </v-flex>
                  <v-flex xs12 mb-1 py-0>
                    <div v-for="item in llegadas" style="max-width: 300px;" class="pr-2">
                      <el-checkbox v-model="llegadas.length == 1 ? true: item.checked" @change="filtrarTodo" :disabled="llegadas.length == 1 ? true : false"></el-checkbox><span class="caption gris--text text-capitalize"> {{item.lugar_destino.name}}</span>
                    </div>
                  </v-flex>
                  <v-flex>
                    <v-divider class='mt-2 mb-2'></v-divider>
                  </v-flex>
                  <v-flex xs12>
                    <span class="texto-titulos-filtros body-2">{{ $t('timers-filter')}}</span>
                  </v-flex>
                  <v-flex xs12>
                    <span class="texto-titulos-filtros body-2">{{ $t('time-departure-filter')}}</span>
                  </v-flex>
                  <v-flex xs6 my-0 py-0>
                    <span class="caption">{{tiempoInicioSalida}}</span>
                  </v-flex>
                  <v-flex xs6 my-0 py-0 text-xs-right>
                    <span class="caption">{{tiempoFinSalida == "24:00" ? "23:59" : tiempoFinSalida}}</span>
                  </v-flex>
                  <v-flex xs12 my-0 py-0>
                    <el-slider v-model="timeDeparture" range @change="changeTimeDeparture" :show-tooltip="true" :max="24" :format-tooltip="formatTooltipTime">
                    </el-slider>
                  </v-flex>
                  <v-flex>
                    <v-divider class='mt-2 mb-2'></v-divider>
                  </v-flex>
                </v-layout>
              </v-container>
            </v-card>
          </v-flex>
          <v-flex xs12 sm12 md8>
            <MenuTabs @change="handlerChangeValue" :data="summary" class="my-1" :active="0"></MenuTabs>
            <ScheduleGroup :key="keyTours" :company="companyData" :adultos="numeroPasajeros" :horarios="horarios" :fechaSalida="$route.params.fecha_salida" :isOneCompany="isSearchForCompany">
            </ScheduleGroup>
            <v-layout v-if="horarios.length==0 && isBuscar && !isLoading" my-3 justify-center align-center row wrap class="box-no-result">
              <v-flex xs12 text-xs-center>
                <!-- <img src="../../../../static/img/ilustraciones/undraw_outer_space_3v6n.svg" height="150px"></img> -->
                <v-icon size='40'> sentiment_very_dissatisfied</v-icon>
              </v-flex>
              <v-flex xs6 text-xs-center>
                <span class="title gris--text">Lo sentimos, no se han encontrado viajes para los datos ingresados</span>
              </v-flex>
            </v-layout>
            <v-layout v-if="isLoading" justify-center align-center row wrap>
              <!--               <v-flex xs12 text-xs-center> -->
              <!-- <img src="../../../../static/img/ilustraciones/undraw_outer_space_3v6n.svg" height="150px"></img> -->
              <!--                 <v-progress-circular indeterminate color="grey"></v-progress-circular>
              </v-flex>
              <v-flex xs6 text-xs-center>
                <span class="title gris--text">Cargando...</span>
              </v-flex> -->
              <v-flex xs12 v-for="(item, index) in 4" px-2>
                <LoadingCard class="mx-auto"></LoadingCard>
              </v-flex>
            </v-layout>
          </v-flex>
        </v-layout>
        <v-layout row justify-center>
          <v-dialog v-model="dialog" persistent max-width="600">
            <v-card flat class="pa-2">
              <v-layout row wrap align-center justify-center>
                <v-flex xs12 sm3 d-flex align-content-center>
                  <v-icon color="gray" size="140px">access_time</v-icon>
                </v-flex>
                <v-flex xs12 sm9 class="text-xs-center px-5 mt-2">
                  <span class="title-dialog">{{ $t('mssg-time-finish-title') }}</span><br /><br />
                  <span class="subheading negrita grey--text">{{ $t('mssg-time-finish-description') }}</span>
                </v-flex>
                <v-flex hidden-xs-only xs12 sm3 class="text-xs-center">
                </v-flex>
                <v-flex xs12 sm4 text-xs-center mt-2>
                  <a href="/" class="body-2">{{ $t('goto-home') }}</a>
                </v-flex>
                <v-flex xs12 sm5 text-xs-center px-5>
                  <v-btn block @click="$router.go()" color="buscar white--text mt-3">{{ $t('search-again') }}</v-btn>
                </v-flex>
              </v-layout>
            </v-card>
          </v-dialog>
        </v-layout>
        <v-layout row justify-center>
          <v-dialog v-model="dialogFechas" persistent max-width="600">
            <v-card flat class="pa-2">
              <v-layout row wrap align-center justify-center>
                <v-flex xs12 sm3 d-flex align-content-center>
                  <v-icon color="gray" size="140px">access_time</v-icon>
                </v-flex>
                <v-flex xs12 sm9 class="text-xs-center px-5 mt-2">
                  <span class="title-dialog">{{ $t('results-expire-title') }}</span><br /><br />
                  <span class="subheading negrita grey--text">{{ $t('results-expire-descrption') }}</span>
                </v-flex>
                <v-flex hidden-xs-only xs12 sm3 class="text-xs-center">
                </v-flex>
                <v-flex xs12 sm5 text-xs-center px-5>
                  <v-btn block @click="$router.replace('/')" color="buscar white--text mt-3">{{ $t('goto-home') }}</v-btn>
                </v-flex>
              </v-layout>
            </v-card>
          </v-dialog>
        </v-layout>
      </v-container>
    </div>
    <v-dialog v-model="showSearch" scrollable fullscreen persistent :overlay="false" transition="slide-y-transition">
      <v-layout row wrap v-show="showSearch">
        <v-flex xs12>
          <v-card class="elevation-0 white">
            <v-toolbar flat height="55px" class="textpres--text py-2" color="white">
              <v-flex style="margin:auto" pr-3>
                <router-link to="/">
                  <v-layout row wrap>
                    <Logo size="30px" fillColor="#132968"></Logo>
                    <!--                   <span :class="'logonegativo font-weight-black ' +color">{{APP_NAME}}</span> -->
                  </v-layout>
                </router-link>
              </v-flex>
              <v-spacer></v-spacer>
              <v-flex xs12 text-xs-right>
                <v-btn flat icon large>
                <v-icon large color="grey lighten-1" @click="showSearch=!showSearch">close</v-icon>
              </v-btn>
              </v-flex>
            </v-toolbar>
            <div class="container-xl mx-auto mt-3">
              <v-container grid-list-md class="mb-0 pb-1 mt-0 pt-0">
                <v-layout row wrap class="mb-2">
                  <v-flex xs12>
                    <v-card flat class='pa-1 elevation-0'>
                      <v-layout row wrap>
                        <v-flex xs12 lg4>
                          <SelectForPhones append="swap_vert" @appendEvent="handlerAppendEvent($event)" :data="resultado_lugares" :loading="isLoadingPlaces" @change="handleSelectOrigin" v-model="seleccionado_lugar_desde" prepend="trip_origin" placeholder=" Desde: Ciudad, lugar ó terminal"></SelectForPhones>
                          </v-icon>
                        </v-flex>
                        <v-flex xs12 lg4>
                          <SelectForPhones :data="resultado_lugares" :loading="isLoadingPlaces" @change="handleSelectFinish" v-model="seleccionado_lugar_hasta" prepend="fas fa-map-marker-alt" placeholder=" Hasta: Ciudad, lugar ó terminal"></SelectForPhones>
                        </v-flex>
                        <v-flex xs12 lg2>
                          <CalendarForPhones prepend="event" placeholder="Salida" v-model="dateSalida"></CalendarForPhones>
                          <!--                         <v-menu lazy :close-on-content-click="true" v-model="menuDateSalida" transition="scale-transition" offset-y full-width>
                          <v-text-field outline single-line hide-details readonly slot="activator" label=" Salida" class="elevation-0" v-model="computedDateFormattedMomentjs" prepend-inner-icon="event"></v-text-field>
                          <v-date-picker color="primary" :min="minDate" v-model="dateSalida" locale="es" no-title scrollable actions>
                          </v-date-picker>
                        </v-menu> -->
                        </v-flex>
                        <v-flex>
                          <v-layout align-start justify-center row fill-height px-2>
                            <!-- <v-btn block @click="buscarToGo" class="button-primary" color="white--text">Buscar</v-btn> -->
                            <v-btn large @click="buscarToGo" block dark style="height:52px;" class="btn-pri radius">{{ $t('search') }}</v-btn>
                          </v-layout>
                          <!-- <el-button @click="buscarToGo" style='width:100%; height:38px' type="danger" class='body-2 pa-2'>Buscar</el-button> -->
                        </v-flex>
                      </v-layout>
                    </v-card>
                  </v-flex>
                </v-layout>
              </v-container>
            </div>
          </v-card>
        </v-flex>
      </v-layout>
    </v-dialog>
  </div>
</template>
<script>
require('../../../../static/css/style.css')
import Logo from "../../../../static/img/icons/buscarfly.vue"
import LoadingCard from '../../cards/Loading'
import store from '../../../store'
import axios from 'axios';
import SelectForPhones from '../../myComponents/SelectForPhones'
import CalendarForPhones from '../../myComponents/CalendarForPhones'
import { HTTP, MBOX_ACC_TOKEN, SERVICE_TOURS, TOKEN_BCF } from '../../../app.config';
import MenuTabs from "./MenuTabs";

const ScheduleGroup = () => import(
  /* webpackChunkName: "ScheduleGroup" */
  './ScheduleGroup'
);

const ScheduleCard = () => import(
  /* webpackChunkName: "ScheduleCard" */
  './ScheduleCard'
);




import Menu from '../../Menu'

import moment from 'moment'
import Vue from 'vue'
import VueTimers from 'vue-timers/mixin'
moment.locale("es");
var _ = require('lodash');
var mapSimple
var myLayer
export default {
  components: {
    // 'horarios': Horarios,
    ScheduleGroup,
    ScheduleCard,
    mixins: [VueTimers],
    Menu,
    LoadingCard,
    SelectForPhones,
    CalendarForPhones,
    Logo,
    MenuTabs

  },
  props: ["lugar_salida", "lugar_llegada"],
  data() {
    return {
      keyAll: 0,
      keyTours: 0,
      summary: [],
      showSearch: false,
      isLoadingPlaces: false,
      listServiceTours: [],
      COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
      isSearchForCompany: false,
      copiaHoraiosFiltrados: null,
      salidas: [],
      llegadas: [],
      placesOriginForFilter: null,
      tiempoInicioSalida: "00:00",
      tiempoFinSalida: "23:59",
      placeOriginSelected: null,
      placeFinishSelected: null,
      horarioOriginal: [],
      timeDeparture: [0, 24],
      isBuscar: false,
      valorWidth: "80%",
      contadorMin: 0,
      dialog: false,
      dialogFechas: false,
      horarios: [],
      domain: '',
      horariosMicroBus: [],
      horariosBus: [],
      resultado_lugares: [],
      latlon_lug_destino: null,
      latlon_lug_salida: null,
      tabPosition: 'hora',
      value8: null,
      origen: null,
      destino: null,
      dateSalida: null,
      minDate: '2018-02-20',
      menuDateSalida: false,
      dateVueltaFormatted: null,
      dateSalidaFormatted: null,
      dateVuelta: null,
      styleIcon: {
        "color": '#007D83',
        "height": '40px',
        "width": '40px'
      },
      styleSelectMomentoActivo: {
        "color": '#6666',
        "height": '24px',
        "width": '24px'
      },
      styleSelectMomentoInactivo: {
        "color": '#fff',
        "height": '24px',
        "width": '24px'
      },
      isManana: true,
      isTarde: true,
      isNoche: true,
      isLoading: false,
      diasRangoInicial: 7,
      seleccionado_lugar_desde: "",
      seleccionado_lugar_hasta: "",
      seleccionado_lugar_desde_enviar: null,
      seleccionado_pais_desde_enviar: null,
      seleccionado_lugar_hasta_enviar: null,
      seleccionado_pais_hasta_enviar: null,
      lugares_desde: [],
      lugares_hasta: [],
      toursBuseta: [],
      toursBus: [],
      search_desde: null,
      search_hasta: null,
      numeroPasajeros: 1,
      serviceTour: '',
      companyData: {},
      config: '',
      idexType: 'bus',
      styleContainerSearch: { 'max-width': '1012px' },
      pickerOptionsSalida: {
        disabledDate(time) {
          return time.getTime() < Date.now() - 3600 * 1000 * 24;
        }
      },
      pickerOptionsVuelta: {
        disabledDate(time) {
          return time.getTime() < Date.now() - 3600 * 1000 * 24;
        }
      },
      rules: {
        salida: [
          { required: true, message: 'Requerido', trigger: 'blur' },
        ],
      },
    }
  },
  computed: {
    computedDateFormattedMomentjs() {
      return this.dateSalida ? moment(this.dateSalida).format('ddd D MMM') : ''
    },
  },
  watch: {
    $route(to, from) {
      if (to.query.departure && from.fullPath != '/results?dialog=true')
        this.buscar();
      else
        this.clear();
    },
    seleccionado_lugar_desde(val){
      console.log(val)
    },
    search_desde(val) {
      val && this.querySelectionsDesde(val)
    },
    search_hasta(val) {
      val && this.querySelectionsHasta(val)
    },
    valorWidth(val) {
      //console.log("val")
      this.styleContainerSearch = { "max-width": val }
    },
  },
  methods: {
    filterTypes(){
      console.log(this.horarios)
       this.toursBus = _.filter(this.horarios, tour=> {return tour.company.type == "bus" } )
       this.toursBuseta = _.filter(this.horarios, tour=> {return tour.company.type == "buseta" } )
       let pricesBus = _.map(this.toursBus, tour=>{ return tour.prices.types[0].types.adult.value})
       let pricesBuseta = _.map(this.toursBuseta, tour=>{ return tour.prices.types[0].types.adult.value})
       let minPriceBus = pricesBus.length > 0 ? _.min(pricesBus) : 0.00;
       let minPriceBuseta = pricesBuseta> 0 ? _.min(pricesBuseta) : 0.00;
       let currency = this.horarios[0].prices.currency.symbol;
       this.summary = [{amount: this.toursBus.length, price: currency + ' ' + minPriceBus}, 
                       {amount: this.toursBuseta.length, price: currency + ' '+ minPriceBuseta}];
       this.handlerChangeValue(this.idexType);


    },    
    handlerChangeValue(index){
      this.idexType = index
      if(index == 'bus'){
        this.horarios = this.toursBus;
      }else{
        this.horarios = this.toursBuseta;
      }

      this.keyTours++

    },
    handlerAppendEvent() {
      this.invertPlaces();
    },
    invertPlaces() {
      let aux = this.placeOriginSelected;
      this.placeOriginSelected = this.placeFinishSelected;
      this.placeFinishSelected = aux;
      this.seleccionado_lugar_desde = this.placeOriginSelected;
      this.seleccionado_lugar_hasta = this.placeFinishSelected;
    },
    clear() {
      this.horarios = [];
      this.isBuscar = false;
    },
    filtrarTodo() {
      this.horarios = []
      //console.log(this.horarioOriginal)
      this.filtrarOrigen()
      //this.filtrarDestino()
      //console.log(this.horarios)
    },
    filtrarOrigen() {
      let filtroSalidas = _.filter(this.salidas, function(o) { return o.checked; });
      if (filtroSalidas.length == 0)
        filtroSalidas = _.filter(this.salidas, function(o) { return !o.checked; });

      let filtroLlegadas = _.filter(this.llegadas, function(o) { return o.checked; });
      if (filtroLlegadas.length == 0)
        filtroLlegadas = _.filter(this.llegadas, function(o) { return !o.checked; });

      let horario;
      let vm = this;
      _.each(filtroSalidas, function(s) {
        _.each(filtroLlegadas, function(l) {
          horario = _.filter(vm.horarioOriginal, function(h) {
            //console.log(s.lugar_origen)
            return (s.lugar_origen.name == h.lugar_origen.name) && (l.lugar_destino.name == h.lugar_destino.name);
          });
          _.each(horario, function(horario) {
            vm.horarios.push(horario)
          });
        });
      });
    },
    //   filtrarDestino() {
    //    let filtroLlegadas = _.filter(this.llegadas, function(o) { return o.checked; });
    //    if (filtroLlegadas.length == 0)
    //      filtroLlegadas = _.filter(this.llegadas, function(o) { return !o.checked; });

    // let horario;
    // let vm = this
    // _.each(filtroLlegadas, function(l){
    //  horario = _.filter(vm.copiaHoraiosFiltrados, function(h)
    //    {

    //      return l.lugar_destino == h.lugar_destino
    //    })
    //  vm.horarios.push(horario[0])

    // });
    //   },
    getPlacesForFilter() {
      //console.log(this.horarioOriginal)
      let placesOriginForFilter = _.uniqBy(this.horarioOriginal, function(h) {
        return h.lugar_origen.name
      });
      placesOriginForFilter = _.map(placesOriginForFilter, function(o) {
        return { lugar_origen: o.lugar_origen, checked: false };
      });

      this.salidas = placesOriginForFilter

      let placesFinishForFilter = _.uniqBy(this.horarioOriginal, function(h) {
        return h.lugar_destino.name
      });

      placesFinishForFilter = _.map(placesFinishForFilter, function(o) {
        return { lugar_destino: o.lugar_destino, checked: false };
      });

      this.llegadas = placesFinishForFilter

    },
    changeTimeDeparture(val) {

      //console.log(this.horariosBus)
      let format = "HH:mm"
      let inicio = this.tiempoInicioSalida = moment(val[0], "HH").format(format)
      let fin = this.tiempoFinSalida = val[1] == "24" ? moment("23:59", "HH:mm").format(format) : moment(val[1] + ":59", "HH:mm").format(format)
      this.horarios = _.filter(this.horarioOriginal, function(h) {
        return h.departure >= inicio && h.departure <= fin;
      })
      this.filterTypes()      
    },
    formatTooltipTime(val) {
      return val == "24" ? "23:59" : (val + ":00")
    },
    onResize() {
      var widthWindows = window.innerWidth;
      if (widthWindows > 1196) this.valorWidth = "1012px"
      else if (widthWindows <= 1196 && widthWindows > 780) this.valorWidth = "95%"
      else if (widthWindows <= 780 && widthWindows > 400) this.valorWidth = "98%"
      else if (widthWindows <= 400) this.valorWidth = "100%"
    },
    buscarToGo() {
      this.placeOriginSelected = this.seleccionado_lugar_desde;
      this.placeFinishSelected = this.seleccionado_lugar_hasta;
      this.showSearch = false;
      //console.log(this.placeOriginSelected)
      //if(this.seleccionado_lugar_desde!= "" && this.seleccionado_lugar_hasta!="")
      this.horarios = [];
      this.isLoading = true;
      if (this.placeOriginSelected && this.placeFinishSelected) {
        this.$router.push(`?departure=${this.placeOriginSelected.name}&dcountry=${this.placeOriginSelected.country}&arrival=${this.placeFinishSelected.name}&acountry=${this.placeFinishSelected.country}&departure_date=${moment(this.dateSalida, "YYYY-MM-DD").format("DD-MM-YYYY")}`)

        this.buscar();
      } else {
        this.isLoading = false;
        this.horarios = [];
      }
    },
    buscarForCompany() {
      console.log("buscando lugares de una company")
      clearInterval(this.$options.interval)
      this.$options.interval = setInterval(this.log, 60000)
      this.isLoading = true;
      this.timeDeparture = [0, 24]
      this.seleccionado_lugar_desde = _.filter(this.resultado_lugares, lugar => {
        return lugar.name == this.$route.query.departure && lugar.country == this.$route.query.dcountry
      });

      this.placeOriginSelected = this.seleccionado_lugar_desde[0];
      this.seleccionado_lugar_desde = this.placeOriginSelected ? this.placeOriginSelected : '';

      this.seleccionado_lugar_hasta = _.filter(this.resultado_lugares, lugar => {
        return lugar.name == this.$route.query.arrival && lugar.country == this.$route.query.acountry
      });
      this.placeFinishSelected = this.seleccionado_lugar_hasta[0];
      this.seleccionado_lugar_hasta = this.placeFinishSelected ? this.placeFinishSelected : '';

      localStorage.setItem('seleccionado_lugar_desde', JSON.stringify(this.placeOriginSelected));
      localStorage.setItem('seleccionado_lugar_hasta', JSON.stringify(this.placeFinishSelected));

      try {
        this.dateSalida = moment(this.$route.query.departure_date, "DD-MM-YYYY").format("YYYY-MM-DD");
        let companyId = localStorage.getItem('companyId')
        let fechaEnviar = moment(this.$route.query.departure_date, "DD-MM-YYYY").format("DD-MM-YYYY")

        let data = {
          salida: this.placeOriginSelected,
          destino: this.placeFinishSelected,
          companyId: this.companyData.id,
          date_salida: fechaEnviar,
          global: true,
        }
        //console.log(data)

        axios.post(this.serviceTour.url_service + 'schedule/find/', data, this.config)
          .then(response => {
            this.horarios = response.data
            // console.log(this.horarios)
            this.horarioOriginal = this.horarios
            this.agregarGeoemtriasMapa()
            this.getPlacesForFilter()
            this.isLoading = false;
          })
          .catch(e => {
            console.log(e)
            this.isLoading = false;
          })

      } catch (err) {
        this.horarios = []
      }







      //localStorage.setItem('seleccionado_lugar_desde', JSON.stringify(departure));
      //localStorage.setItem('seleccionado_lugar_hasta', JSON.stringify(desti));

      this.isBuscar = true



    },
    buscarAll() {
      // console.log("Buscar en todas las companies")
      clearInterval(this.$options.interval)
      this.$options.interval = setInterval(this.log, 60000)
      this.isLoading = true;
      this.timeDeparture = [0, 24]
      this.seleccionado_lugar_desde = _.filter(this.resultado_lugares, lugar => {
        return lugar.name == this.$route.query.departure && lugar.country == this.$route.query.dcountry
      });
      //console.log(this.seleccionado_lugar_desde[0])

      this.placeOriginSelected = this.seleccionado_lugar_desde[0];
      this.seleccionado_lugar_desde = this.placeOriginSelected ? this.placeOriginSelected : '';

      this.seleccionado_lugar_hasta = _.filter(this.resultado_lugares, lugar => {
        return lugar.name == this.$route.query.arrival && lugar.country == this.$route.query.acountry
      });
      this.placeFinishSelected = this.seleccionado_lugar_hasta[0];
      this.seleccionado_lugar_hasta = this.placeFinishSelected ? this.placeFinishSelected : '';

      localStorage.setItem('seleccionado_lugar_desde', JSON.stringify(this.placeOriginSelected));
      localStorage.setItem('seleccionado_lugar_hasta', JSON.stringify(this.placeFinishSelected));

      try {
        this.dateSalida = moment(this.$route.query.departure_date, "DD-MM-YYYY").format("YYYY-MM-DD");
        let companyId = localStorage.getItem('companyId')
        let fechaEnviar = moment(this.$route.query.departure_date, "DD-MM-YYYY").format("DD-MM-YYYY")

        let data = {
          salida: this.placeOriginSelected,
          destino: this.placeFinishSelected,
          date_salida: fechaEnviar,
          global: true,
        }
        //console.log(data)

        axios.post(this.serviceTour.url_service + 'schedule/find/', data, this.config)
          .then(response => {
            let tours = response.data
            // this.toursBus = _.filter(tours, tour=> {return tour.company.type == "bus" } )
            // this.toursBuseta = _.filter(tours, tour=> {return tour.company.type == "buseta" } )


            this.horarios = tours;

            this.filterTypes()

            //console.log(this.horarios)
            this.horarioOriginal = tours
            this.agregarGeoemtriasMapa()
            this.getPlacesForFilter()
            this.isLoading = false;
          })
          .catch(e => {
            console.log(e)
            this.isLoading = false;
          })

      } catch (err) {
        this.horarios = []
      }







      //localStorage.setItem('seleccionado_lugar_desde', JSON.stringify(departure));
      //localStorage.setItem('seleccionado_lugar_hasta', JSON.stringify(desti));

      this.isBuscar = true





    },
    buscar() {
      if (this.isSearchForCompany)
        this.buscarForCompany();
      else
        this.buscarAll();


    },
    mapInitialized(map) {

    },
    querySearch(queryString, cb) {
      var lugares = this.resultado_lugares;
      var results = queryString ? lugares.filter(this.createFilter(queryString)) : lugares;
      cb(results);
    },
    querySelectionsHasta(v) {
      this.lugares_hasta = this.resultado_lugares.filter(e => {
        return (e || '').toLowerCase().indexOf((v || '').toLowerCase()) > -1
      })

    },
    handleSelectOrigin(item) {
      console.log(item)
      this.placeOriginSelected = item
    },
    handleSelectFinish(item) {
      console.log(item)
      this.placeFinishSelected = item
    },
    createFilter(queryString) {
      return (lugar) => {
        return (lugar.value.toLowerCase().indexOf(queryString.toLowerCase()) > -1);
      };
    },
    fechaSalidaFocus(date) {

    },
    agregarGeoemtriasMapa() {
      var geojson = [{
          type: 'Feature',
          geometry: {
            type: 'LineString',
            coordinates: [
              [this.placeOriginSelected.latlng.lng, this.placeOriginSelected.latlng.lat],
              [this.placeFinishSelected.latlng.lng, this.placeFinishSelected.latlng.lat]
            ]
          },
          "properties": {
            "stroke": "#fd9426",
            "stroke-opacity": 0,
            "stroke-width": 3
          }


        },

        {
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [this.placeOriginSelected.latlng.lng, this.placeOriginSelected.latlng.lat]
          },
          properties: {
            'marker-color': '#5151c9',
            'marker-size': 'small',
            'marker-symbol': 'bus'
          }
        },
        {
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [this.placeFinishSelected.latlng.lng, this.placeFinishSelected.latlng.lat]
          },
          properties: {
            'marker-color': '#5151c9',
            'marker-size': 'small',
            'marker-symbol': 'marker'
          }
        }
      ];


      if (myLayer)
        myLayer.clearLayers()
      myLayer = L.mapbox.featureLayer().setGeoJSON(geojson).addTo(mapSimple);
      var coordinates = geojson[0].geometry.coordinates;
      // Pass the first coordinates in the LineString to `lngLatBounds` &
      // wrap each coordinate pair in `extend` to include them in the bounds
      // result. A variation of this technique could be applied to zooming
      // to the bounds of multiple Points or Polygon geomteries - it just
      // requires wrapping all the coordinates with the extend method.
      // var bounds = coordinates.reduce(function(bounds, coord) {
      //   return bounds.extend(coord);
      // }, new mapboxgl.LngLatBounds(coordinates[0], coordinates[0]));
      // mapSimple.fitBounds([
      //   [bounds._ne],
      //   [bounds._sw]
      // ]);


      var bounds = coordinates.reduce(function(bounds, coord) {
        return bounds.extend(coord);
      }, new L.latLngBounds(coordinates[0], coordinates[0]));

      let lat = bounds._northEast.lat
      bounds._northEast.lat = bounds._northEast.lng
      bounds._northEast.lng = lat

      lat = bounds._southWest.lat
      bounds._southWest.lat = bounds._southWest.lng
      bounds._southWest.lng = lat


      mapSimple.fitBounds([
        [bounds._northEast],
        [bounds._southWest]
      ]);




      mapSimple.setZoom(mapSimple.getZoom());


    },
    log() {

      this.contadorMin += 1
      let tiempoMinutos = 10;
      //console.log(this.contadorMin)
      if (this.contadorMin == tiempoMinutos) {
        this.dialog = true
      }
    },
    loadData() {
      console.log("load data")
      axios.get(this.serviceTour.url_service + 'company/places/domain/' + this.domain, this.config)
        .then(response => {
          //console.log(response)
          this.isLoadingPlaces = false;
          this.resultado_lugares = response.data.places;
          this.companyData = response.data.company;
          console.log(this.companyData)
          //console.log(this.companyData.private);
          if (String(this.companyData.private) == String('false')) {
            if (localStorage.getItem('seleccionado_lugar_desde')) {
              let origenValue = this.placeOriginSelected = JSON.parse(localStorage.getItem('seleccionado_lugar_desde'));
              this.seleccionado_lugar_desde = origenValue || ''
            }
            if (localStorage.getItem('seleccionado_lugar_hasta')) {
              let destinoValue = this.placeFinishSelected = JSON.parse(localStorage.getItem('seleccionado_lugar_hasta'));
              this.seleccionado_lugar_hasta = destinoValue || ''
            }

            //console.log(localStorage.getItem('seleccionado_lugar_hasta'))
            if (this.$route.query.departure && this.$route.query.arrival) {
              this.buscar();
            }
          }
        })
        .catch(e => {
          console.log(e);
          this.$router.replace('/')
        })

    },
    loadDataAllComapies() {
      axios.get(this.serviceTour.url_service + 'places', this.config)
        .then(response => {
          //console.log(response)
          this.isLoadingPlaces = false;
          this.resultado_lugares = response.data;
          this.companyData = response.data.company;

          if (this.$route.query.departure && this.$route.query.arrival) {
            this.buscar();
          }
          // }
        })
        .catch(e => {
          console.log(e)
        })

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
          this.loadSearches();
        })
        .catch(e => {
          console.log(e)
        })
    },
    loadSearches() {
      this.isLoadingPlaces = true;
      if (this.isSearchForCompany) {
        this.loadData();
      } else {
        this.loadDataAllComapies();
      }

    }
  },
  metaInfo(){
    let company = ''
    if(this.companyData && this.companyData.name !== undefined){
      company = this.companyData.name
    }else{
      company = 'Viajes'
    }
    return {
      title: `${company}`,
      meta:[
        {
          name: `Horarios y precios de bus de la empresas ${company}`
        }
      ]
    }
  },  
  mounted() {
    mapSimple = L.mapbox.map('map_search', 'mapbox.streets').setView([0, 0], 1);
    mapSimple.scrollWheelZoom.disable();

  },
  created() {
    this.getServiceTours();
    this.summary = [{amount: 0, low: 0}, {amount: 0, low: 0}];
    this.$options.interval = setInterval(this.log, 60000)
    L.mapbox.accessToken = MBOX_ACC_TOKEN;
    window.scrollTo(0, 0);
    this.domain = this.$route.params.domain
    let departure_date = this.$route.query.departure_date;
    this.isSearchForCompany = this.domain == 'results' ? false : true;

    // console.log(this.isSearchForCompany)
    if (this.isSearchForCompany) {
      this.dateSalida = moment().format("YYYY-MM-DD");
      this.minDate = this.dateSalida;
    } else {
      this.dateSalida = moment(departure_date, "DD-MM-YYYY").format("YYYY-MM-DD");
      // console.log(this.dateSalida)
      this.minDate = moment().format("YYYY-MM-DD");
    }
    const ahora = moment().format("YYYY-MM-DD")





  },
  beforeDestroy() {
    clearInterval(this.$options.interval)
  }
};

</script>
<style>
.theme--light.v-text-field--outline>.v-input__control>.v-input__slot:hover {
  border: 1px solid #fff ! important;
}

.theme--light.v-icon {
  color: rgba(0, 0, 0, .34);
}

.v-menu__content {
  z-index: 99999 ! important;
}

.theme--light.v-text-field--outline>.v-input__control>.v-input__slot {
  /*border: 1.2px solid rgba(0, 0, 0, .08) ! important;*/
  border: 1px solid #fff;
  border-radius: 8px ! important;
  background-color: #f1f2f6 ! important;

}


.v-list--dense .v-list__tile:not(.v-list__tile--avatar) {
  height: 50px ! important;
  border-bottom: 1px solid rgba(0, 0, 0, .1) ! important
}


.btn-pri {
  background: linear-gradient(#aeb7ff, #5468ff);
  box-shadow: 0 7px 13px -3px rgba(45, 35, 66, 0.3), 0 2px 4px 0 rgba(45, 35, 66, 0.4), inset 0 -2px 0 0 #4b58ba;
  text-shadow: 0 1px 0 #4b5ef0;
  text-transform: capitalize !important;
  font-size: 15px ! important;
  /*  border-radius:9999px;*/
}




.radius {
  border-radius: 5px;
}

.section-gray-dark {
  background-color: #f8f8f8;
  background-image: linear-gradient(#fff, #f7f7f7);
  border: 1px solid #d3d3d3;
  box-shadow: 0 -85px 50px rgba(0, 0, 0, 0.025);
}

.section-gray-dark-schedule {
  background-color: transparent;
  /*    background-image : linear-gradient(#fff, #f7f7f7);*/
}

.texto-subtitulos-filtros {
  display: block;
  color: #596981;
  line-height: 1.4;
  text-align: left;
  margin-top: 10px;
}

.texto-titulos-filtros {
  color: #333;
  margin-top: 10px;
}

.texto-opciones-filtros {
  color: #9B9FA2;
  margin-top: 10px;
}

#map_search {
  width: 100%;
  height: 260px;
}

.icono-transporte {
  height: 40px;
  width: 40px;
}

.mat-icon svg {
  height: 30px ! important;
  width: 30px;
}

.subhead {
  padding-bottom: 16px;
  border-bottom: 1px #e1e4e8 solid;
}

.texto-opaco {
  color: rgba(0, 0, 0, 0.6) ! important
}

.card-resultado {
  border-style: solid;
  border-width: 1px;
  border-color: rgba(0, 0, 0, .2) ! important;
  border-radius: 5px;
}

.slider__thumb--label {}

</style>
