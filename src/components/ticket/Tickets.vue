<template>
  <div id="tickets" class="gris5">
    <Menu v-if="$vuetify.breakpoint.lgAndUp" color="primary--text" class="white"></Menu>
    <v-layout row wrap v-if="$vuetify.breakpoint.lgAndUp">
      <v-flex xs12>
        <v-card class="elevation-0">
          <div class="container-xl mx-auto">
            <v-container grid-list-md class="mb-0 pb-1 mt-0 pt-0">
              <v-layout row wrap class="mb-2">
                <v-flex xs12 lg7>
                  <span class="textpres2--text title">{{ $t('info-ticket') }}</span>
                </v-flex>
                <v-flex xs12 lg2>
                  <v-form ref="form" v-model="valid" lazy-validation>
                    <v-text-field clearable v-model="idBooking" :rules="[rules.required]" outline :label="'#' + $t('booking')" id="id"></v-text-field>
                  </v-form>
                </v-flex>
                <v-flex xs12 lg3>
                  <v-layout align-start justify-center row fill-height px-2>
                    <!-- <v-btn block @click="buscarToGo" class="button-primary" color="white--text">Buscar</v-btn> -->
                    <v-btn large @click="findBooking" :disabled="!valid" block dark style="height:52px;" class="btn-pri radius">{{ $t('search') }}</v-btn>
                  </v-layout>
                </v-flex>
              </v-layout>
            </v-container>
          </div>
        </v-card>
      </v-flex>
    </v-layout>
    <v-layout row wrap class="steps-booking-phone menu-phones" align-center v-else pb-5>
      <v-toolbar height="55px" class="elevation-0 " color="transparent">
        <v-btn large flat icon>
          <v-icon large color="grey lighten-1" @click="$router.replace('/')">arrow_back_ios</v-icon>
        </v-btn>
        <v-flex xs12 text-xs-center>
          <span class="font-weight-black headline white--text pr-5">{{ $t('my-booking') }}</span><br />
        </v-flex>
      </v-toolbar>
      <v-container grid-list-xs>
        <v-layout row wrap align-center pb-5 mt-3 pl-2>
          <v-flex xs12 sm2>
            <span class="title white--text font-weight-black">{{ $t('number-booking') }}</span>
          </v-flex>
          <v-flex xs12 lg7>
          </v-flex>
          <v-flex xs12 lg2>
            <v-form ref="form" v-model="valid" lazy-validation>
              <v-text-field clearable v-model="idBooking" :rules="[rules.required]" single-line outline label="" id="id"></v-text-field>
            </v-form>
          </v-flex>
          <v-flex xs12 lg3>
            <v-layout align-start justify-center row fill-height>
              <v-btn large @click="findBooking" block dark style="height:62px;" class="btn-pri radius">{{ $t('search') }}</v-btn>
            </v-layout>
          </v-flex>
        </v-layout>
      </v-container>
    </v-layout>
    <!--     {{tickets.length}}
    {{!isLoading}}
    {{pathWithValue}} -->
    <div class="container-xl" v-if="tickets.length == 0 && !isLoading && pathWithValue">
      <v-container fluid grid-list-md>
        <v-layout row wrap>
          <v-flex xs12>
            <v-layout my-3 justify-center align-center row wrap class="box-no-result">
              <v-flex xs12 text-xs-center>
                <v-icon size='40'> sentiment_very_dissatisfied</v-icon>
              </v-flex>
              <v-flex xs6 text-xs-center>
                <span class="title gris--text">{{ $t('mssg-no-resullt-tickets') }}</span>
              </v-flex>
            </v-layout>
          </v-flex>
        </v-layout>
      </v-container>
    </div>
    <div v-if="tickets.length == 0 && !isLoading && !pathWithValue" class="container-xl">
      <v-container fluid grid-list-md>
        <v-layout justify-center align-center row wrap>
          <v-flex xs12 v-if="$vuetify.breakpoint.lgAndUp">
            <span class="display-1 textpres2--text font-weight-black">{{ $t('my-booking') }}</span>
          </v-flex>
          <v-flex xs12 text-xs-center mt-4>
            <img height="200px" src="../../../static/img/ilustraciones/undraw_folder_39kl.svg"></img>
          </v-flex>
        </v-layout>
      </v-container>
    </div>

    <div class="container-xl" v-if="isLoading">
      <v-container fluid grid-list-md>
        <v-layout v-if="isLoading" justify-center align-center row wrap>
          <v-flex xs12 v-for="(item, index) in 1" px-2>
            <LoadingCard class="mx-auto"></LoadingCard>
          </v-flex>
        </v-layout>
      </v-container>
    </div>

    <div class="container-xl" v-if="show && tickets.length > 0" ref="content">
      <v-container fluid grid-list-md>
        <v-layout row wrap>
          <v-flex xs12 v-if="$vuetify.breakpoint.lgAndUp">
            <span class="display-1 textpres2--text font-weight-black">{{ $t('my-booking') }}</span>
          </v-flex>
          <v-flex xs12 pb-3 v-if="$vuetify.breakpoint.lgAndUp">
            <v-divider></v-divider>
          </v-flex>
          <v-flex xs12 md7 order-xs2 order-sm2 order-md1 order-lg1>
            <v-layout row wrap>
              <v-flex xs12 md10 v-if="tickets.length > 0" :class="$vuetify.breakpoint.lgAndUp ? '' : 'v-sheet--offset-phone-tickets'">
                <TicketCard class="mb-1" v-for="ticket in tickets" :ticket="ticket"></TicketCard>
              </v-flex>
            </v-layout>
          </v-flex>
          <v-flex xs12 md5 order-xs1 order-sm1 order-md2 order-lg2 :class="$vuetify.breakpoint.lgAndUp ? '' : 'v-sheet--offset-phone-tickets'">
            <v-layout row wrap>
              <v-flex xs12>
                <v-card class="radius-12 textpres2--text">
                  <v-card-title primary-title>
                    <span class="title text-uppercase font-weight-bold">{{ $t('booking') }} {{booking.id_booking}}</span>
                  </v-card-title>
                  <v-card-text class="title">
                    <v-layout row wrap>
                      <v-flex xs12>
                        <span>{{client.name}} {{client.last_name}}</span>
                      </v-flex>
                    </v-layout>
                  </v-card-text>
                </v-card>
              </v-flex>
              <v-flex xs12>
                <v-card class="radius-12 transition slide-y-transition textpres2--text">
                  <v-card-title primary-title class="py-3">
                    <div class="subheading mb-2" v-if="$vuetify.breakpoint.lgAndUp">{{ $t('detail-trip-title')}}</div>
                    <v-flex xs12>
                      <span class="title font-weight-black mr-3">{{convertDate(tour.date_departure)}}</span><span class="title font-weight-black"> {{tour.time_departure}} - </span><span class="title font-weight-black">{{arrivalTime(tour.arrival_time)}}</span>
                    </v-flex>
                    <div class="mt-1">
                      <span class="subheading">{{tour.track_short}}</span>
                    </div>
                    <span class="textpres3--text">{{tour.track_large}}</span><br />
                    <v-layout row wrap class="mt-2">
                      <v-flex d-felx xs6 text-xs-left>
                        <img height="22px" :src="company.url_logo"></img><br />
                      </v-flex>
                      <v-flex d-felx xs6 text-xs-right>
                        <span class="subheading font-weight-bold">{{company.name}}</span>
                      </v-flex>
                      <v-flex xs12 text-xs-right>
                        <span class="subheading textpres3--text">{{ $t('unity') }} N° {{tour.transport ? tour.transport.number : ''}}</span>
                      </v-flex>
                    </v-layout>
                  </v-card-title>
                </v-card>
              </v-flex>
              <v-flex xs12>
                <v-card class="radius-12 textpres2--text">
                  <v-card-title primary-title>
                    <v-flex xs8 mt-1>
                      <span class="title">{{ $t('tickets') }}: {{tickets.length}}</span>
                    </v-flex>
                    <v-flex xs4 class="text-xs-right caja-valores">
                      <span class="title">{{currency}} {{booking.subtotal}}</span>
                    </v-flex>
                    <v-flex xs8 mt-1>
                      <span class="title ">{{ $t('taxes') }}:</span>
                    </v-flex>
                    <v-flex xs4 class="text-xs-right caja-valores">
                      <span class="title ">{{currency}} {{booking.taxes}}</span>
                    </v-flex>
                    <v-flex xs8 mt-1>
                      <span class="title font-weight-black">{{ $t('total') }}:</span>
                    </v-flex>
                    <v-flex xs4 class="text-xs-right caja-valores">
                      <span class="title font-weight-black">{{currency}} {{booking.total}}</span>
                    </v-flex>
                  </v-card-title>
                </v-card>
              </v-flex>
            </v-layout>
          </v-flex>
        </v-layout>
      </v-container>
    </div>
  </div>
</template>
<script>
require('../../../static/css/style.css');
import { HTTP, TOKEN_BCF } from "../../app.config";
import Menu from '../Menu'
import TicketCard from './TicketCard'
import moment from 'moment'
import LoadingCard from '../cards/Loading'
// import SummaryTrip from "../booking/SummaryTrip";

export default {
  components: {
    Menu,
    TicketCard,
    LoadingCard
  },
  data() {
    return {
      pathWithValue: false,
      isLoading: false,
      show: true,
      valid: true,
      booking: {},
      idBooking: null,
      tickets: [],
      client: {},
      currency: '$',
      tour: {},
      company: {},
      rules: {
        required: value => !!value || this.$t('required')
      },
    }
  },
  watch: {
    '$route'(to, from) {
      console.log("-------------cambiar-------------------------")
      this.pathWithValue = true;
      this.idBooking = to.query.id
      this.findBooking();
    }

  },
  computed: {

  },
  methods: {
    arrivalTime(val) {
      return val ? val.substring(0, 5) : '';

    },
    convertDate(val) {
      return moment(val, 'YYYY-MM-DD').format('ddd D MMM');
    },
    findBooking() {
      this.tickets = [];
      if (this.idBooking) {
        this.isLoading = true;
        this.$router.push("?id=" + this.idBooking);
        HTTP.get('buscarfly/booking/find/' + this.idBooking, {
            headers: {
              Authorization: 'Bearer ' + TOKEN_BCF
            }
          })
          .then(res => {
            this.isLoading = false;
            //console.log(res)
            this.booking = res.data;
            if (this.booking) {
              this.show = true;
              this.client = this.booking.client;
              this.tickets = this.booking.tickets;
              this.company = this.tickets[0].company_affiliate;
              this.tour = this.tickets[0].company_affiliate.tour;
            } else {
              this.show = false;
            }

            // console.log(this.tickets)
          })
          .catch(e => {
            console.log(e)
          })
      } else {
        this.tickets = [];
        this.client = {};
        this.company = {};
        this.tour = {};
        this.isLoading = false;
      }
    },
  },
  mounted() {
    this.idBooking = this.$route.query.id;
    if (this.idBooking) {
      this.pathWithValue = true;
      this.findBooking();
      this.show = true;
    } {
      this.show = false;
      this.pathWithValue = false;
    }

  },
  created() {

  }
};

</script>
<style>
theme--light.v-text-field--outline>.v-input__control>.v-input__slot:hover {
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

.v-sheet--offset-phone-tickets {
  top: -90px;
  position: relative;
  /*border-radius: 12px ! important;*/
}

</style>
