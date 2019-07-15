<template>
  <div id="booking">
    <Menu v-if="$vuetify.breakpoint.lgAndUp" color="primary--text" :logoPartner="horario.company ? horario.company.logo : 'none'"></Menu>
    <v-layout row wrap class="steps-booking menu-phones" align-center v-if="$vuetify.breakpoint.lgAndUp">
      <v-container grid-list-xs style="max-width:85%;">
        <v-layout row wrap align-center>
          <v-flex xs12 sm2>
            <span :class="paso>=1 ? 'title white--text font-weight-black' : 'title gris--text font-weight-thin'">{{ $t('booking-step-1') }}</span>
          </v-flex>
          <v-flex xs1 text-xs-center>
            <v-layout row wrap align-center text-xs-center justify-center>
              <v-icon small color="white">fas fa-chevron-right</v-icon>
            </v-layout>
          </v-flex>
          <v-flex xs12 sm2>
            <span :class="paso>=2 ? 'title white--text font-weight-black' : 'title gris--text font-weight-thin'">{{ $t('booking-step-2') }}</span>
          </v-flex>
        </v-layout>
      </v-container>
    </v-layout>
    <v-layout row wrap class="steps-booking-phone menu-phones" align-center justify-center v-else pb-5>
      <v-toolbar height="55px" class="elevation-0 " color="transparent">
        <v-btn flat large icon>
          <v-icon large color="grey lighten-1" @click="$router.go(-1)">arrow_back_ios</v-icon>
        </v-btn>
        <v-flex xs12 text-xs-center>
          <span class="font-weight-black headline white--text pr-4">{{paso==1 ? $t('booking-step-1') : $t('booking-step-2')}}</span>
        </v-flex>
      </v-toolbar>
      <v-container grid-list-xs>
        <v-layout row wrap align-center pb-5 mt-3 pl-2>
          <v-flex xs12 sm2>
            <span :class="paso>=1 ? 'title white--text font-weight-black' : 'title gris--text font-weight-thin'">{{ $t('detail-trip-title') }}</span>
          </v-flex>
          <!--           <v-flex xs1 text-xs-center>
            <v-layout row wrap align-center text-xs-center justify-center>
              <v-icon small color="white">fas fa-chevron-right</v-icon>
            </v-layout>
          </v-flex>
          <v-flex xs12 sm2>
            <span :class="paso>=2 ? 'title white--text font-weight-black' : 'title gris--text font-weight-thin'">Revisión y pago</span>
          </v-flex> -->
        </v-layout>
      </v-container>
    </v-layout>
    <v-container grid-list-xs>
      <v-layout row wrap>
        <!--         <v-flex xs12 mb-2>
          <div>
            <span class="headline">Venta de boletos</span><br />
            <span class="counter-tramos">{{totalSeats}}</span><span class="mr-3 highlighted gris--text"> Asientos disponibles</span>
          </div>
        </v-flex>
        <v-flex xs12 mb-3>
          <v-divider></v-divider>
        </v-flex> -->
        <v-flex d-flex v-if="paso == 1" xs12 sm12 md12 lg8 xl8 order-sm3 order-md3 order-lg1 order-xs3 mt-1 :class="$vuetify.breakpoint.lgAndUp ? '' : 'v-sheet--offset-phone'">
          <v-layout row wrap>
            <v-flex xs12 md7 v-show="paso == 1" order-xs2 order-lg1>
              <v-slide-y-transition>
                <v-card flat class="transparent " v-show="paso == 1">
                  <v-form ref="formPassanger" lazy-validation>
                    <v-layout row wrap>
                      <v-flex xs12 mb-4>
                        <!-- <span class="subheading negrita">1. ASIENTOS Y PASAJEROS</span> -->
                      </v-flex>
                      <v-flex xs12 v-if="!transporteAsigado" text-xs-center>
                        <v-layout wrap>
                          <v-flex xs12 text-xs-center>
                            <img src="../../../static/img/ilustraciones/undraw_instant_support_elxh.svg" height="150px" />
                          </v-flex>
                          <v-flex xs12 mt-3 text-xs-left>
                            <el-alert :closable="false" title="Transporte aún no asignado" description="Pronto estará disponible" type="error">
                            </el-alert>
                          </v-flex>
                        </v-layout>
                      </v-flex>
                      <!--                       <v-flex xs12 :class="$vuetify.breakpoint.lgAndUp ? '' : 'v-sheet--offset-phone'">
                        <el-alert v-if=" pasajeros.length==0 && transporteAsigado" :closable="false" title="Selecciona al menos un asiento" type="info">
                        </el-alert>
                      </v-flex> -->
                      <Passang ref="p0" v-if="pasajeros.length >= 1" :isMain="true" :data="pasajeros[0]" @updatePassanger="updateTypePassaanger($event)"></Passang>
                      <Passang ref="p1" v-if="pasajeros.length >= 2" :isMain="false" :data="pasajeros[1]" @updatePassanger="updateTypePassaanger($event)"></Passang>
                      <Passang ref="p2" v-if="pasajeros.length >= 3" :isMain="false" :data="pasajeros[2]" @updatePassanger="updateTypePassaanger($event)"></Passang>
                      <Passang ref="p3" v-if="pasajeros.length >= 4" :isMain="false" :data="pasajeros[3]" @updatePassanger="updateTypePassaanger($event)"></Passang>
                      <Passang ref="p4" v-if="pasajeros.length >= 5" :isMain="false" :data="pasajeros[4]" @updatePassanger="updateTypePassaanger($event)"></Passang>
                      <v-flex xs6 mt-3 pb-5 hidden-sm-and-down>
                        <!-- <v-btn large block color="fly white--text" @click.native="siguiente">Continuar</v-btn> -->
                      </v-flex>
                    </v-layout>
                  </v-form>
                </v-card>
              </v-slide-y-transition>
            </v-flex>
            <v-flex xs12 md5 text-xs-center v-show="paso == 1 && transporteAsigado" order-xs1 order-lg1>
              <v-slide-y-transition>
                <div v-cloak>
                  <BusType1 :key="idBusType" :serviceTour="serviceTour" :config="config" :selecteds="seatsSelected" @addOrRemoveSeat="updatePassangers($event)" @error="handlerReload($event)" :horario="horario" :code="codeView" ref="bus" v-if="isVisbleBus" v-show="paso == 1" :seats="asientos" :maxSeatSelected="5" :tramo="tramo" :fechaSalida="horario.fecha_salida" :cities="tramoCities">
                  </BusType1>
                </div>
              </v-slide-y-transition>
            </v-flex>
          </v-layout>
        </v-flex>
        <v-flex d-flex xs12 lg8 order-xs2 order-lg1 v-if="paso == 2" :class="$vuetify.breakpoint.lgAndUp ? '' : 'v-sheet--offset-phone mt-3'">
          <!-- ++++++++++++++++++++++++++++ PASO 2 +++++++++++++++++++++++++++++++++ -->
          <v-slide-y-transition>
            <v-card flat v-show="paso == 2" class="transparent" v-if="pasajeros.length>0">
              <v-layout row wrap>
                <v-flex 12>
                  <v-card flat v-show="paso == 2" class="transparent">
                    <v-layout row wrap>
                      <v-flex xs10>
                        <span class="subheading negrita textpres2--text text-uppercase">1. {{ $t('booking-step-1') }}</span>
                      </v-flex>
                      <v-flex xs2 text-xs-center>
                        <!--                             <v-btn block flat color="transparent" style="padding:0px; margin:0" @click.stop="$router.go(-1)">
                              <span
                              style="text-transform: lowercase;"
                              class="blue--text body-1"
                              >Editar</span>
                            </v-btn> -->
                      </v-flex>
                      <v-flex xs12>
                        <v-layout row wrap>
                          <v-flex xs12 sm8 md8 lg8 xl8>
                            <v-layout row wrap>
                              <v-flex xs12 sm12 md12 lg6 mt-2 v-for="pasajero, index in pasajeros" class="mb-2">
                                <v-icon small color="textpres2">person</v-icon>
                                <span class="body-1">{{$t('pasanger-other')}} {{ index + 1 }}</span><br />
                                <span style="margin-left:20px" class="body-2 textpres2--text">{{ pasajero.nombre }}
                                  {{ pasajero.apellido }}</span>
                              </v-flex>
                              <!--                                   <v-flex xs12 mt-2 class="mb-1">
                                    <v-icon small color="textpres2">email</v-icon>
                                    <span class="body-1">Los boletos serán enviados a:</span><br />
                                    <span style="margin-left:20px" class="body-2">{{ pasajeros[0].email }}</span>
                                  </v-flex> -->
                            </v-layout>
                          </v-flex>
                          <v-flex xs12 sm4 md4 lg4 xl4 mt-2>
                            <span class="body-1 textpres2--text">{{ $t('select-seats') }}:</span>
                            <div class="mt-2">
                              <div v-for="pasajero in pasajeros" class="mb-1">
                                <v-icon color="textpres2">event_seat</v-icon>
                                <span class="body-2 textpres2--text"> {{ $t('seat') }} {{ pasajero.seat }}</span>
                              </div>
                            </div>
                          </v-flex>
                          <v-flex xs12 xs12 sm4 md11 class="font-weight-regular subheading">
                            <el-alert :title="$t('mssg-send-email') + ': '+pasajeros[0].email" type="info" :closable="false">
                            </el-alert>
                          </v-flex>
                        </v-layout>
                      </v-flex>
                    </v-layout>
                  </v-card>
                </v-flex>
                <v-flex xs12 mt-4 mb-3>
                  <span class="subheading negrita textpres2--text">2. {{ $t('mssg-method-pay') }}</span>
                </v-flex>
                <v-flex xs12>
                  <v-card flat class="transparent">
                    <v-layout row wrap>
                      <v-flex xs12>
                        <Payment :payments="payments" ref="paycomp" :data="dataPayment" @changeMethod="handlerChangeMethod($event)"></Payment>
                      </v-flex>
                    </v-layout>
                  </v-card>
                </v-flex>
              </v-layout>
            </v-card>
          </v-slide-y-transition>
        </v-flex>
        <v-flex xs12 sm12 md12 lg4 xl4 order-xs1 order-lg2 class="mt-4 pt-3" v-if="$vuetify.breakpoint.lgAndUp">
          <SummaryTrip :method="selectMethod" modal="debit" :currency="currency" @updateTotalToPay="updateTotalToPay($event)" v-if="showSummary" :horario="horario" :passangers="pasajeros" class="v-sheet--offset"></SummaryTrip>
          <SummaryPricesTrip @isCharged="isCharged($event)" :method="selectMethod" modal="debit" :currency="currency" :key="idSummaryTrip" v-if="showSummary" :horario="horario" :passangers="pasajeros" class="v-sheet--offset"></SummaryPricesTrip>
          <!--           <v-btn v-if="paso == 1" :disabled="!transporteAsigado" large block @click.native="next" class="white--text button-primary hidden-md-and-down">CONTINUAR</v-btn> -->
          <v-btn v-if="paso == 1 && showButtonDetails" :disabled="!transporteAsigado" large v-show="paso == 1" @click.native="next" block dark style="height:56px;" class="btn-pri hidden-md-and-down mt-3 v-sheet--offset">{{ $t('review-details') }}</v-btn>
          <v-layout row wrap v-if="paso != 1 && paso != 3">
            <v-flex xs12 class="v-sheet--offset" d-flex my-1>
              <div>
                <v-form ref="formTerms" v-model="validFormTerms" lazy-validation>
                  <v-checkbox :rules="[rules.required]" v-model="doIAgree" color="primary" single-line hide-details class="ma-0 pa-0"></v-checkbox>
                </v-form>
              </div>
              <div>
                <span class="grey--text">
                  {{ $t('accept') }} <a @click="open('terms')">{{ $t('terms') }}</a> {{ $t('agree') }} <a @click="open('privacy')">{{ $t('politics') }}</a> {{ $t('of') }} Buscarfly
                </span>
              </div>
              <br />
            </v-flex>
            <v-flex xs12 mt-1>
              <v-btn :loading="isCompleted" large block @click.native="preSubmit" style="height:56px;" dark class="btn-pri hidden-md-and-down v-sheet--offset">
                <v-icon small class="mr-2">{{ doIAgree ? 'fas fa-unlock' : 'fas fa-lock'}}</v-icon>
                {{ $t('pay-now') }} {{currency}}{{totalToPay}}
              </v-btn>
            </v-flex>
          </v-layout>
        </v-flex>
        <!-- /////////////////////////////VERSION WEB/////////////////////////////////////// -->
        <v-flex xs12 sm12 md12 lg4 xl4 order-xs1 class="mt-4 pt-3" v-else>
          <SummaryTrip :method="selectMethod" modal="debit" :currency="currency" @updateTotalToPay="updateTotalToPay($event)" v-if="showSummary" :horario="horario" :passangers="pasajeros" class="v-sheet--offset-phone"></SummaryTrip>
        </v-flex>
        <!-- /////////////////////////////VERSION PHONE/////////////////////////////////////// -->
        <v-flex xs12 sm12 md12 lg4 xl4 order-xs5 class="mt-4 pt-3 v-sheet--offset-phone" v-if="!$vuetify.breakpoint.lgAndUp">
          <SummaryPricesTrip @isCharged="isCharged($event)" :method="selectMethod" modal="debit" :currency="currency" :key="idSummaryTrip" v-if="showSummary" :horario="horario" :passangers="pasajeros"></SummaryPricesTrip>
          <v-btn v-if="paso == 1 && showButtonDetails" :disabled="!transporteAsigado" large v-show="paso == 1" @click.native="next" block dark style="height:56px;" class="btn-pri mt-3 ">{{ $t('review-details') }}</v-btn>
          <v-layout row wrap v-if="paso != 1 && paso != 3">
            <v-flex xs12 d-flex my-3 px-2>
              <div>
                <v-form ref="formTerms" v-model="validFormTerms" lazy-validation>
                  <v-checkbox :rules="[rules.required]" v-model="doIAgree" color="primary" single-line hide-details class="ma-0 pa-0"></v-checkbox>
                </v-form>
              </div>
              <div>
                <span class="grey--text">
                  {{ $t('accept') }} <a @click="open('terms')">{{ $t('terms') }}</a> {{ $t('agree') }} <a @click="open('privacy')">{{ $t('politics') }}</a> {{ $t('of') }} Buscarfly
                </span>
              </div>
              <br />
            </v-flex>
            <v-flex xs12 mt-1>
              <v-btn :loading="isCompleted" large block @click.native="preSubmit" style="height:56px;" dark class="btn-pri">
                <v-icon small class="mr-2">{{ doIAgree ? 'fas fa-unlock' : 'fas fa-lock'}}</v-icon>
                {{ $t('pay-now') }} {{currency}}{{totalToPay}}
              </v-btn>
            </v-flex>
          </v-layout>
        </v-flex>
      </v-layout>
    </v-container>
    <v-dialog v-model="dialogTimeout" max-width="380" persistent>
      <v-card flat class="pa-4">
        <v-layout row wrap align-center justify-center>
          <v-flex xs12 text-xs-center mb-4>
            <v-icon color="gray" size="130px">access_time</v-icon>
          </v-flex>
          <v-flex xs12 ml-2 class="text-xs-center px-5">
            <span class="title grey--tex">{{ $t('mssg-time-finish-no-tour')}}</span>
            <v-btn large @click="afterPayment" block color="primary white--text mt-3">{{ $t('refresh') }}</v-btn>
            <v-btn mt-2 large flat @click="$router.replace('/')" block color="primary white--text mt-3">{{ $t('back') }}</v-btn>
          </v-flex>
        </v-layout>
      </v-card>
    </v-dialog>
    <v-dialog v-model="dialogError" max-width="320" persistent>
      <v-card flat class="pa-4 radius">
        <v-layout row wrap align-center justify-center>
          <v-flex xs12 text-xs-center mb-4>
            <v-icon color="gray" size="130px">access_time</v-icon>
          </v-flex>
          <v-flex xs12 ml-2 class="text-xs-center px-5">
            <span class="title grey--tex">{{ $t('mssg-time-finish') }}</span>
            <v-btn large @click="afterPayment" block color="primary white--text mt-3">{{ $t('back') }}</v-btn>
            <v-btn mt-2 large flat @click="$router.replace('/')" block color="primary white--text mt-3">{{ $t('refresh') }}</v-btn>
          </v-flex>
        </v-layout>
      </v-card>
    </v-dialog>
    <v-dialog v-model="isSoldSuccess" max-width="360" persistent :fullscreen="$vuetify.breakpoint.xsOnly">
      <v-card flat class="pa-4 radius-12">
        <v-layout row wrap align-center justify-center class="py-5">
          <v-flex xs12 text-xs-center>
            <v-icon color="greengit" size="130px">fas fa-check-circle</v-icon>
          </v-flex>
          <v-flex xs12 text-xs-center py-2>
            <span class="title grey--tex">{{ $t('mssg-success-buy') }}</span>
          </v-flex>
          <v-flex xs12 class="text-xs-center" px-3>
            <v-btn large style="height:56px;" @click="goToTickets" block color="primary white--text mt-3 btn-pri">{{ $t('menu-print') }}</v-btn>
          </v-flex>
        </v-layout>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
require('../../../static/css/style.css');
import io from 'socket.io-client';
import { URLWEB, HTTP, SERVER_TURURUTA, SERVICE_TOURS, TOKEN_BCF } from "../../app.config";
import axios from "axios";
import LoadingCard from "../cards/Loading";

import SummaryTrip from "./SummaryTrip";

// import BusType1 from "../bus_types/BusType1";

const BusType1 = () => import(
  /* webpackChunkName: "BusType1" */
  '../bus_types/BusType1'
);


const Payment = () => import(
  /* webpackChunkName: "Payment" */
  '../payment/Payment'
);

// const SummaryTrip = () => import(
//    webpackChunkName: "Payment" 
//   './SummaryTrip'
// );

// import SummaryTrip from "./SummaryTrip";

const SummaryPricesTrip = () => import(
  /* webpackChunkName: "SummaryPricesTrip" */
  './SummaryPricesTrip'
);

// import SummaryPricesTrip from "./SummaryPricesTrip";

const Passang = () => import(
  /* webpackChunkName: "Passang" */
  './Passang'
);

// import Passang from "./Passang";


import VueTimers from "vue-timers/mixin";
import Menu from '../Menu'
const uuidv4 = require('uuid/v4');
import { _ } from 'underscore';
import moment from 'moment';
let socket = '';

export default {
  components: {
    BusType1,
    Payment,
    SummaryTrip,
    SummaryPricesTrip,
    Passang,
    mixins: [VueTimers],
    Menu,
    LoadingCard,
  },
  data() {
    return {
      showButtonDetails: false,
      rules: {
        required: value => !!value || 'Acepta los términos y políticas',
      },
      idBooking: '',
      affiliate: {},
      isSoldSuccess: false,
      methodFee: 0,
      ownFee: 0,
      taxes: 0,
      subTotal: 0,
      validFormTerms: true,
      defaultValuesPassanger: {},
      wasAddedDefaultValues: false,
      doIAgree: false,
      selectMethod: null,
      language: "es",
      valueToPay: 0.00,
      loadingData: false,
      payments: [],
      listServiceTours: [],
      dataPayment: { nombre: "", apellido: "", numeroTarjeta: "", expiracion: "", cvv: "", mes: "", anio: "", valid: false },
      COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
      prices: {},
      dialogError: false,
      dialogTimeout: false,
      idBusType: 1,
      listUnitys: [],
      unitySelected: {},
      transporteAsigado: true,
      isCompleted: false,
      dialog: false,
      currency: '',
      seatsSelected: [],
      showSummary: false,
      codeView: '',
      passagers: 1,
      idBookingtemp: "",
      idTrack: '',
      idTour: '',
      idUser: '',
      contadorMin: 0,
      show: false,
      isVisbleBus: false,
      paso: 1,
      horario: {},
      asientos: {},
      numeroPasajeros: 1,
      tramo: "",
      idHorario: "",
      pasajeros: [],
      totalPasajeros: 0,
      totalSeats: 0,
      idSummaryTrip: 1,
      totalToPay: 0,
      globalSession: {},
      dataTicket: {},
      passangersAfterPaid: [],
      numberPassBoard: 1,
      serviceTour: '',
      config: ''
    };
  },
  watch: {
    'doIAgree': function(val) {
      if (this.isValid && val) {
        console.log(true)
      }

    },
    '$route'(to, from) {
      let step = to.query.step;
      if (step == "2") {
        this.siguiente()
      } else {
        this.paso = 1;
      }
    }
  },
  computed: {
    valorTotal: function() {
      // `this` points to the vm instance
      return (
        this.horario.numero_personas * this.horario.precio +
        this.horario.valor_servicio
      );
    }
  },
  methods: {
    isCharged(val) {
      console.log("is isCharged " + val)
      if (val) {
        this.showButtonDetails = true;
      }

    },
    goToTickets() {
      this.$router.replace("/booking/find?id=" + this.idBooking);
    },
    handlerChangeMethod(val) {
      this.selectMethod = val;
    },
    open(val) {
      window.open(`${URLWEB}company/${val}`, '_blank');

    },
    handlerReload(val) {
      this.reloadSeats();
    },
    updateNumberPassBoard(val) {
      this.numberPassBoard++;
      if (this.numberPassBoard > this.passangersAfterPaid.length)
        this.afterPayment();
    },
    print() {
      //this.$refs.passboard.print();
      //this.afterPayment();
      // let datePrint = moment().format("LLLL");
      // let dataToPrint = "";
      // let titleToPrint = "";
      // let title = "";
      // let propertiesToPrint = "";

      // dataToPrint = this.makeTicket();
      // titleToPrint = "Reporte boletos";
      // title = "Reporte boletos";
      // propertiesToPrint = ['n', 'fecha_venta', 'fecha_salida', 'boleto', 'tramo', 'transporte', 'estado', 'agente', ];

      // printJS({
      //   printable: dataToPrint,
      //   properties: propertiesToPrint,
      //   type: 'json',
      //   //documentTitle: datePrint,
      //   documentTitle: title,
      //   header: titleToPrint,
      // })
    },
    showError() {
      this.$notify({
        title: "Error",
        message: "Ya no se pueden reservar estos asientos",
        type: "error"
        // offset: 50,
        // position: 'top-left'
      });
    },
    updateTotalToPay(value) {
      console.log(value);
      this.taxes = value.taxes;
      this.subTotal = value.subTotal;
      this.totalToPay = value.total;
      this.ownFee = value.ownFee;
      this.methodFee = value.methodFee;

      console.log("////////////////fer " + this.methodFee)

    },
    setGlobalMainPasajnger(passanger) {
      let parsePassanger = {
        name: passanger.nombre,
        last_name: passanger.apellido,
        type: passanger.tipo,
        country: passanger.pais,
        identity_type: passanger.tipo_identificacion,
        identity_number: passanger.identifiacion,
        type_passanger: passanger.tipo_pasajero,
        email: passanger.email
      }
      localStorage.setItem("passanger", JSON.stringify(parsePassanger));
    },
    next() {
      let countOkPass = 0;
      _.each(this.pasajeros, (pasajero, index) => {
        let element = String('p' + index);
        //console.log(element)
        this.$refs[element].valid().then(res => {
          pasajero.valid = res;
          if (res == true)
            countOkPass++;
          if (this.pasajeros.indexOf(pasajero) + 1 == this.pasajeros.length) {
            this.setGlobalMainPasajnger(this.pasajeros[0]);
            if (this.pasajeros.length > 0 && countOkPass == this.pasajeros.length) this.$router.push('?step=2');

          }
        });
      });

      // let okPasajeros = _.filter(this.pasajeros, pasajero => {
      //   return pasajero.valid == true;
      // });

      // console.log(countOkPass, this.pasajeros.length)



    },

    updateTypePassaanger() {
      this.idSummaryTrip++;

    },
    isTrackPartOfPath(track, bookingTracks) {
      //console.log(track)
      //console.log(bookingTracks)
      const trackSplit = track.split(" - ");
      // Para saber si hay dos tramos coincidentes en una reserva, el tramo no esta disponible
      // Recorrer cada elemento del tramo buscado y tramos reservados
      let isBooking = false;
      if (bookingTracks) {
        if (bookingTracks.length > 0) {
          _.each(bookingTracks, bkt => {
            const bktSplit = bkt.name.split(" - ");
            var contadorTramos = 0;
            _.each(bktSplit, sectionBookingTrack => {
              _.each(trackSplit, sectionTrack => {
                if (sectionTrack == sectionBookingTrack)
                  contadorTramos++;
                if (contadorTramos >= 2)
                  isBooking = true;
              });
            });

          });
        }
      }
      return isBooking;
    },
    startRealTime() {
      // console.log("inicio real time")
      this.totalSeats = 0;
      let idTour = this.$route.params.idTour


      // on reconnection, reset the transports option, as the Websocket
      // connection may have failed (caused by proxy, firewall, browser, ...)
      // socket.on('reconnect_attempt', () => {
      //   console.log("reconectado")
      //   socket.io.opts.transports = ['polling', 'websocket'];
      // });

      socket.on('disconnect', () => {
        console.log("Desconetado " + socket.disconnected);
        socket.close();
      });

      socket.on('connect', () => {
        console.log("Conectado a socket " + socket.connected);
        socket.emit('ROOM', idTour);
        // Connected, let's sign-up for to receive messages for this room

      });

      socket.on('USER_JOINED', (data) => {
        console.log("Se ha unido al room " + data.room)
      });


      //configuro para escuchar MESSAGE
      socket.on('MESSAGE', (data) => {
        // esto es para actualizar la
        // vista de los otros usuarios sin perder sus propios selecionados
        console.log("valor recibido " + data.number)
        if (data.number) {
          let isTrackPartOfPath = this.isTrackPartOfPath(this.tramo, data.booking_tracks);

          //alert(data.booking_tracks[0].code + "   " + this.codeView);

          //FIXME: porque tiene ser diferente el usuario?????
          //if(data.booking_tracks[0].code!=this.codeView && isTrackPartOfPath){
          if (isTrackPartOfPath) {

            this.asientos.push(data);
            this.totalSeats = this.horario.unity.seats[0].number - this.asientos.length;
            this.idBusType++;
          }
        } else {
          console.log("asientos recargados")
          this.reloadSeats();
        }
      });
    },
    // esta funcion es para recargar el estado actual de los asientos
    reloadSeats() {
      this.totalSeats = 0;
      //alert("dsjdshj")
      //this.$Progress.start();
      const idTour = this.globalSession.idTour;
      const idTrack = this.globalSession.idTrack;
      const idUser = this.globalSession.idUser;
      //console.log("----------------------")
      //console.log(`admin/tour/reload/seats/${idTour}/${idTrack}/${idUser}/${this.globalSession.code}`)
      console.log("----------------------" + this.globalSession.code)
      if (idTour) {
        axios.get(this.serviceTour.url_service + `admin/tour/reload/seats/${idTour}/${idTrack}/${idUser}/${this.globalSession.code}`, this.config)
          .then(response => {
            //this.$Progress.finish();
            this.asientos = response.data.seats;
            this.totalSeats = this.horario.unity.seats[0].number - this.asientos.length;
            this.idBusType++;
          })
          .catch(e => {
            this.$Progress.fail();
            console.log(e);
          });
      }
    },
    sendSeat(seat) {
      //console.log("intentando mandar mensaje");
      socket.emit('SEND_MESSAGE', { room: this.$route.params.idTour, seat: seat });
    },

    afterPayment() {
      this.$router.push("/")
    },
    preSubmit() {
      this.$refs.paycomp.validPayment().then(res => {
        if (res) {
          if (this.$refs.formTerms.validate()) {
            this.submit();
          }
          // if (this.doIAgree) {
          // this.submit();
          // }

        } else {


          // this.$notify({
          //   title: "Oops",
          //   message: "La información del método de pago es incorrecta",
          //   type: "warning"
          //   // offset: 50,
          //   // position: 'top-left'
          // });
        }
      });

    },
    submit() {

      this.isCompleted = true;
      this.$Progress.start();


      let typesPrices = this.horario.prices.types[0].types;
      let types = Object.keys(typesPrices);
      let typesValuePrices = Object.keys(typesPrices).map(i => typesPrices[i]);


      // console.log("vamos a sacar los valores por cada tipo -------------")
      // console.log(typesPrices);
      // console.log(typesValuePrices);

      this.pasajeros = _.map(this.pasajeros, pasajero => {
        let valor = 0;
        _.each(types, (type, index) => {
          if (type == pasajero.tipo_pasajero) valor = typesValuePrices[index];
        })
        pasajero.value = valor;
        return pasajero;
      });

      let passangers = _.map(this.pasajeros, pasajero => {
        let pass = {
          name: pasajero.nombre,
          last_name: pasajero.apellido,
          email: pasajero.email,
          type: pasajero.tipo,
          number: pasajero.seat,
          country: pasajero.pais,
          identity_type: pasajero.tipo_identificacion,
          identity_number: pasajero.identifiacion,
          type_passanger: pasajero.tipo_pasajero,
          id_ticket: pasajero.id_ticket,
          value: pasajero.value,
        }
        return pass;
      });
      let mainPassanger = passangers[0];
      passangers = _.map(passangers, passanger => {
        passanger.name = passanger.name == "" ? mainPassanger.name : passanger.name;
        passanger.last_name = passanger.last_name == "" ? mainPassanger.last_name : passanger.last_name;
        return passanger;
      });




      //console.log(this.payments)

      const payer = passangers[0];
      const payment = {
        subTotal: this.subTotal,
        ownFee: this.ownFee,
        methodFee: this.methodFee,
        taxes: this.taxes,
        total: this.subTotal,
        ownTotal: this.totalToPay,
        payer: payer,
        agent: this.serviceTour.user_id,
        channel: 'internet'
      };

      console.log("payment///////////////")
      console.log(payment)

      const formData = {
        tourId: this.idTour,
        track: this.tramo,
        idTrack: this.idTrack,
        code: this.codeView,
        companyId: localStorage.getItem('companyId'),
        trackCities: this.tramoCities,
        passangers: passangers,
        payment: payment,
        methodPayment: this.selectMethod,
        serviceTour: this.serviceTour,
        tour: this.horario,
        total: this.totalToPay,
        link: '',
        affiliate: this.affiliate
      };

      //console.log(formData)




      HTTP.post('buscarfly/booking', formData, {
          headers: {
            Authorization: 'Bearer ' + TOKEN_BCF
          }
        })
        .then(res => {
          console.log(res)
          this.$Progress.finish();
          this.isCompleted = false;
          this.idBooking = res.data.data[0].id_booking;
          this.passangersAfterPaid = res.data.data;
          this.isSoldSuccess = true;
          // this.$router.replace("/booking/find?id="+idBooking);
          //console.log(this.passangersAfterPaid)          
        })
        .catch(e => {
          console.log(e)
          this.$Progress.fail();
          this.isCompleted = false;
          this.dialogError = true;
        })




      // axios.post(this.serviceTour.url_service + 'admin/seat/booking/pay', formData, this.config)
      //   .then(response => {
      //     this.$Progress.finish();
      //     this.isCompleted = false;
      //     this.passangersAfterPaid = response.data.data;
      //     //this.$router.replace("/payment/after");
      //     this.paso++;
      //     //console.log(this.passangersAfterPaid)

      //   })
      //   .catch(e => {
      //     console.log(e)
      //     this.$Progress.fail();
      //     this.isCompleted = false;
      //     this.dialogError = true;
      //   })






    },
    updatePassangers(seat) {
      //console.log("estes es el asiento")
      //console.log(seat)
      let seatRecived = seat;
      if (seat.isAdd) {
        this.totalPasajeros++
        this.newPassanger(seat);
        this.seatsSelected.push(seat.seat);
        this.sendSeat(seat);
        this.totalSeats--
      } else {
        this.totalPasajeros--
        this.deletePassager(seat.seat.number);
        this.seatsSelected = _.filter(this.seatsSelected, seat => { return seat.number != seatRecived.seat.number });
        this.totalSeats++
        socket.emit('SEND_MESSAGE', { room: this.$route.params.idTour });
      }
      //console.log("----"+this.totalPasajeros)

    },
    newPassanger(seat) {
      let newPassanger = { nombre: "", apellido: "", email: "", pais: "", tipo: "", numero: "", seat: seat.seat.number, valid: false, tipo_identificacion: "CI", identifiacion: "", tipo_pasajero: "adult", value: 0, id_ticket: seat.seat.id_ticket };
      if (this.pasajeros.length == 0 && !this.wasAddedDefaultValues && this.defaultValuesPassanger) {
        this.wasAddedDefaultValues = true;
        newPassanger.nombre = this.defaultValuesPassanger.name;
        newPassanger.apellido = this.defaultValuesPassanger.last_name;
        newPassanger.tipo = this.defaultValuesPassanger.type;
        newPassanger.pais = this.defaultValuesPassanger.country;
        newPassanger.tipo_identificacion = this.defaultValuesPassanger.identity_type;
        newPassanger.identifiacion = this.defaultValuesPassanger.identity_number;
        newPassanger.email = this.defaultValuesPassanger.email;
      }
      //console.log("nuevo pasajeros")
      //console.log(seat)
      this.pasajeros.push(newPassanger);
    },
    deletePassager(seat) {
      this.pasajeros = _.filter(this.pasajeros, pasajero => { return pasajero.seat != seat });


    },
    beforeLoadPage(data) {
      //console.log("--------- destruid tdo ----------------")
      //console.log(data)
      //se recupera los aientos, borrando todo lo que no este guardado por este agente
      console.log("código a borrar " + data.code);
      // alert("apaga y vamos")
      axios.get(this.serviceTour.url_service + `admin/tour/seats/${data.idTour}/${data.idTrack}/${data.idUser}/${data.code}/true`, this.config)
        .then(response => {
          //luego de que se han borrado los aientos no comprados por este agente se avisa a los otros agentes o usuario
          //avisar a los otros clientes que he abandonado la página enviando en blaco los datos
          socket.emit('SEND_MESSAGE', { room: this.$route.params.idTour });
        })
        .catch(e => {
          console.log(e);
          this.$router.replace("/timeout");
        });
    },
    siguiente() {
      let firstPassanger = this.pasajeros[0];
      this.pasajeros[0].valid = firstPassanger.nombre != "" && firstPassanger.apellido != "";
      //console.log("primer pasajero" + this.pasajeros[0].valid)
      let isValidPajsaros = false;
      var isAllSeats = this.$refs.bus.isValid();
      if (!isAllSeats) {

        this.$notify({
          title: "Oops",
          message: "Parece que has olvidado seleccionar los asientos",
          type: "warning"
          // offset: 50,
          // position: 'top-left'
        });
      } else {
        isValidPajsaros = true;
        isValidPajsaros = isValidPajsaros && this.pasajeros[0].valid;


      }

      if (isValidPajsaros)
        this.paso++;
      else {
        this.$notify({
          title: "Oops",
          message: "Completa la información requerida para los pasajeros",
          type: "warning"
          // offset: 50,
          // position: 'top-left'
        });
      }

    },
    log() {
      //console.log(this.contadorMin);
      let minutosEspera = 15;
      this.contadorMin += 1;
      if (this.contadorMin == minutosEspera) {
        const idTour = this.$route.params.idTour;
        const idTrack = this.$route.params.idTrack;
        const idUser = this.serviceTour.user_id;
        let session = {
          idTour: this.idTour,
          idTrack: this.idTrack,
          idUser: this.idUser,
          code: this.codeView
        };
        //console.log("beferodestroy")
        this.beforeLoadPage(session);
        //this.$router.replace("/timeout");
        this.dialogTimeout = true;
      }
    },
    getPaymentMethods() {
      //Obtiene de la empresa afiliada los metodos de pagop que permite
      HTTP.get('buscarfly/find/affiliate/' + this.horario.company.domain, {
          headers: {
            Authorization: 'Bearer ' + TOKEN_BCF
          }
        })
        .then(res => {
          console.log(res)
          this.payments = res.data.payments;
          this.affiliate = res.data.affiliate;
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

          console.log(res)

          this.listServiceTours = res.data;
          // service tour TURURUTA
          this.serviceTour = this.listServiceTours[0];
          this.config = {
            headers: {
              Authorization: 'Bearer ' + this.serviceTour.token_service
            }
          }
          this.loadBooking();
        })
        .catch(e => {
          console.log(e)
        })
    },
    loadBooking() {

      this.totalSeats = 0;
      //window.addEventListener('unload', this.beforeLoadPage());
      if (this.serviceTour.name == 'tururuta') {
        let urlRealtime = this.serviceTour.url_service;
        urlRealtime = process.env.NODE_ENV === 'production' ? urlRealtime.replace("/api/", "") : urlRealtime.replace("/lomodeboa/", "");
        socket = io(urlRealtime);
      }

      this.startRealTime();
      this.$Progress.start();

      if (!localStorage.getItem('view'))
        this.$store.dispatch('generateCodeView');

      this.codeView = localStorage.getItem('view') || this.$store.state.codeView;


      console.log("código generado " + this.codeView);
      this.idTour = this.$route.params.idTour;
      this.idTrack = this.$route.params.idTrack;
      this.idUser = this.serviceTour.user_id;

      let storeBk = this.$store.state.codeView;
      console.log(storeBk)




      const idTour = this.$route.params.idTour;
      const idTrack = this.$route.params.idTrack;
      const idUser = this.serviceTour.user_id;

      //console.log("Code view booking" + this.codeView);
      axios.get(this.serviceTour.url_service + `admin/tour/seats/${idTour}/${idTrack}/${idUser}/${this.codeView}/true`, this.config)
        .then(response => {
          console.log(response.data)
          this.asientos = response.data.seats;
          this.tramo = response.data.tramo;
          this.horario = response.data.track;
          this.tramoCities = response.data.tramo_cities;
          this.currency = response.data.track.prices.currency.symbol;
          //this.prices = response.data.prices;
          this.horario.tourId = idTour;
          if (this.horario.unity) {
            this.transporteAsigado = true;
            this.totalSeats = this.horario.unity.seats[0].number;
            this.totalSeats = this.totalSeats - this.asientos.length;
            //console.log("dddd" + this.totalSeats, this.horario.unity.seats[0].number, this.asientos.length)
          } else {

            this.transporteAsigado = false;
            let minimalUnity = { seats: 20 }
            this.horario.unity = minimalUnity;
          }
          this.getPaymentMethods();
          this.showSummary = true;
          this.isVisbleBus = true;

          this.$Progress.finish();
          //console.log(this.horario)

        })
        .catch(e => {
          console.log(e);
          this.$Progress.fail();
          this.dialogTimeout = true;
        });
      let session = {
        idTour: idTour,
        idTrack: idTrack,
        idUser: idUser,
        code: this.codeView
      };
      this.globalSession = session;
      document.addEventListener('beforeunload', this.beforeLoadPage(session));
      //document.addEventListener('onbeforeunload',this.beforeLoadPage(session));
      if (this.$route.query.step == 2) {
        this.$router.replace("");
        this.paso = 1;
      }
    }
  },
  mounted() {
    this.defaultValuesPassanger = JSON.parse(localStorage.getItem("passanger"));
    console.log(this.defaultValuesPassanger)

  },
  created() {
    console.log("------route--------")
    console.log(this.$router)
    moment.locale(this.lenguaje);
    // It looks OK for the first look
    // But imagine that you have more than one timer
    this.$options.interval = setInterval(this.log, 60000);
    // Ok? What about check if timer works?
    // And it's not reactive so you should create data option
    //console.log(this.$options.interval !== null);
    // Still ok? So what about reusable timers?
    // New method for that? Rly?
    this.getServiceTours();


  },
  // beforeDestroy() {
  //   clearInterval(this.$options.interval);
  //   const idTour = this.$route.params.idTour;
  //   const idTrack = this.$route.params.idTrack;
  //   const idUser = localStorage.getItem('userId');
  //   let session = {
  //     idTour: this.idTour,
  //     idTrack: this.idTrack,
  //     idUser: this.idUser,
  //     code: this.codeView
  //   };
  //   this.beforeLoadPage(session);

  // },

  beforeRouteLeave(to, from, next) {
    console.log("antes de salir se borran las reservas");
    console.log(this.globalSession);
    this.beforeLoadPage(this.globalSession);
    next();

  },
  beforeDestroy(to, from, next) {
    console.log("before destroy")
  }
  // beforeRouteLeave (to, from, next) {
  //   console.log(to)
  //   //next();
  // }
};

</script>
<style>
.stepper__content {
  border-left: none !important;
}

.stepper,
.stepper__header {
  box-shadow: none !important;
}

.card-resumen {
  background-color: #f2f2f2;
  border-radius: 12px;
  padding-bottom: 10px;
}

.card-resumen-inside {
  background-color: #fff;
  border-radius: 6px;
  margin-left: 20px;
  margin-right: 20px;
  padding: 10px;
  margin-bottom: 20px;
}

.negrita {
  font-weight: bold;
}

.demo-input-label {
  display: inline-block;
  width: 130px;
}

.stepper__step__step {
  background-color: red !important;
}

.bus {
  padding: 15px;
  margin-right: 30px;
  border-style: solid;
  border-width: 1px;
  border-color: rgba(0, 0, 0, 0.2) !important;
  border-radius: 35px;
}

.steps-booking {
  height: 75px;

}

.steps-booking-phone {
  /*height: 250px;*/

}


.v-sheet--offset {
  top: -100px;
  position: relative;
  /*border-radius: 12px ! important;*/
}

.v-sheet--offset-phone {
  top: -160px;
  position: relative;
  /*border-radius: 12px ! important;*/
}

.el-alert--info {
  color: #3366a2 ! important;
  background-color: #f5f9fd ! important;
  padding: 12px 12px 12px ! important;
  border: 1px solid #5e90cc ! important;
}

.el-alert--error {
  color: #df1b0a ! important;
  background-color: #fff2f1 ! important;
  padding: 12px 12px 12px ! important;
  border: 1px solid #f53727 ! important;
}

.el-alert__title {
  font-size: 15px ! important;
}

</style>
