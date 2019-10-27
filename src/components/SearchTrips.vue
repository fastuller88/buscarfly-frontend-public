<template>
  <div id="home">
    <app_menu color="primary--text"></app_menu>
    <section class="header-bcf-primary color-header-bcf-primary">
      <div id="fondo" v-bind:style="[styleSearch]" class="hidden-sm-and-down lazy">
        <v-layout justify-center row wrap class="pt-5">
          <v-flex xs12 hidden-sm-and-up style="margin-top:-10px; margin-bottom:-95px">
            <div class="white--text text-xs-center font-weight-black mt-5 pt-1 pb-0 pl-2 pr-2">{{ $t('title') }}</div>
          </v-flex>
          <v-flex xs12 sm6 lg4 md5 xl4 mt-5 pa-3 pl-4 pr-4>
            <SearchMain key="searchWeb" class="mt-5 ml-4" :origen="origen" :destino="destino" :fechaSalida="fechaSalida"></SearchMain>
          </v-flex>
          <v-flex xs12 sm6 lg8 md7 xl8 hidden-xs-only mt-5 pt-5 pl-2 pr-3 text-xs-center>
            <div class="mt-5 pt-5 radius">
              <span class="display-3 white--text  text-xs-center font-weight-bold text-tit">{{ $t('title') }} de {{$route.params.departure}} a {{this.$route.params.arrival}}</span>
            </div>
          </v-flex>
          <v-flex xs12 lg1></v-flex>
        </v-layout>
      </div>
      <div class="hidden-md-and-up pl-3 primary color-search-phone" v-bind:style="[styleSearchPhone]">
        <v-layout justify-center row wrap>
          <v-flex xs12 px-2 mt-5 pt-5>
            <div class="headline  white--text text-xs-left font-weight-black">{{ $t('title') }}</div>
          </v-flex>
        </v-layout>
      </div>
      <div class="hidden-md-and-up gris5">
        <v-layout justify-center row wrap>
          <v-flex px-3 class="v-sheet--offset">
            <SearchMain key="searchPhone" :origen="origen" :destino="destino" :fechaSalida="fechaSalida"></SearchMain>
          </v-flex>
        </v-layout>
      </div>
    </section>
    <section class='sub-header pa-5' style="z-index:1;">
      <div class="container-xl mx-auto">
        <v-layout row wrap class="py-4" justify-center>
          <v-flex xs12 lg4 md4 sm4>
            <v-card class="elevation-0 transparent">
              <v-card-title primary-title class="pt-0 layout justify-center">
                <div class="text-ico-head title text-xs-center">
                  <v-icon large class="textpres3--text" color="primary">fas fa-couch</v-icon>
                  <span class="textpres3--text font-weight-black">{{ $t('subheading-item1') }}</span>
                </div>
              </v-card-title>
              <v-card-text class="pt-0 textpres3--text text-xs-center subheading">
                {{ $t('subheading-item1-text') }}
              </v-card-text>
            </v-card>
          </v-flex>
          <v-flex xs12 lg4 md4 sm4>
            <v-card class="elevation-0 transparent">
              <v-card-title primary-title class="pt-0 layout justify-center ">
                <div class="title textpres3--text text-xs-center">
                  <v-icon large class="textpres3--text">fas fa-smile</v-icon>
                  <span class="textpres3--text font-weight-black">{{ $t('subheading-item2') }}</span>
                </div>
              </v-card-title>
              <v-card-text class="pt-0 textpres3--text text-xs-center subheading">
                {{ $t('subheading-item2-text') }}
              </v-card-text>
            </v-card>
          </v-flex>
          <v-flex xs12 lg4 md4 sm4>
            <v-card class="elevation-0 transparent">
              <v-card-title primary-title class="pt-0 layout justify-center">
                <div class="title textpres3--text text-xs-center ">
                  <v-icon left large class="textpres3--text">fas fa-tachometer-alt</v-icon>
                  <span class="textpres3--text font-weight-black">{{ $t('subheading-item3') }}</span>
                </div>
              </v-card-title>
              <v-card-text class="pt-0 textpres3--text text-xs-center subheading">
                {{ $t('subheading-item3-text') }}
              </v-card-text>
            </v-card>
          </v-flex>
        </v-layout>
      </div>
    </section>
  </div>
</template>
<script>
// import LeafletGeocoder from 'leaflet-control-geocoder';
import axios from 'axios';
import { HTTP, MBOX_ACC_TOKEN, SERVICE_TOURS, TOKEN_BCF } from '../app.config';
import { APIENDPOINT } from '../app.config';
import moment from 'moment'

const SearchMain = () => import(
  /* webpackChunkName: "SearchMain" */
  './search/SearchMain'
);
const LoadingCard = () => import(
  /* webpackChunkName: "LoadingCard" */
  './cards/Loading'
);

const Logo = () => import(
  /* webpackChunkName: "Logo" */
  '../../static/img/icons/buscarfly'
);

const app_menu = () => import(
  /* webpackChunkName: "Logo" */
  './Menu'
);



// import SearchMain from './search/SearchMain'
// import LoadingCard from './cards/Loading'
// import Logo from "../../static/img/icons/buscarfly.vue"
// import app_menu from './Menu';
require('../../static/css/style.css')


// var list_background = ['background4.jpg', 'background10.jpg', 'background2.jpg',
//   'background12.jpg', 'background13.jpg', 'background14.jpg', 'background2.jpg', 'background21.jpg'
// ]


var list_background = ['1062-min.jpg', '1063-min.jpg', '1083-min.jpg', '925-min.jpg', '729-min.jpg', '1086-min.jpg']
var list_background_phone = ['1062-min-phone.jpg', '1063-min-phone.jpg', '1083-min-phone.jpg', '925-min-phone.jpg', '729-min-phone.jpg', '1086-min-phone.jpg']


export default {
  components: {
    SearchMain,
    Logo,
    app_menu,
    LoadingCard,
  },
  data() {
    return {
      departure: '',
      isLoadingAffiliates: false,
      isLoadingNextTours: false,
      listServiceTours: [],
      listValidCompanies: '',
      listNextTours: '',
      serviceTour: '',
      config: '',
      origen: '',
      destino: '',
      fechaSalida: '',
      randomBackground: list_background[0],
      urlCiudades: './static/img/img_ciudades/',
      urlFiestas: './static/img/img_fiestas/',
      ciudad: '',
      canton: '',
      styleSearch: {
        "color": 'white',
        "background-image": "",
        "background-repeat": "no-repeat",
        "height": '550',
        'z-index': '2',
        'background-size': 'conver',
        'background-position': 'center',
        'margin-top': '-75px',
        'min-height': '500px',
      },
      styleSearchPhone: {
        "color": 'white',
        "background-image": "",
        "background-repeat": "no-repeat",
        "height": '216px',
        'z-index': '2',
        "transition": "background 300ms ease-in 200ms",
        'background-size': 'cover',
        'background-position': 'bottom',
        'margin-top': '-75px',
        'min-height': '216px',
      },
      popularCities: [
        // { nombre: "Cuenca", img: 'cuenca2.jpg', ciudad: "Cuenca, Ecuador" },
        { nombre: "Quito", img: 'quito4.jpg', ciudad: "Quito, Ecuador" },
        { nombre: "Guayaquil", img: 'guayaquil2.jpg', ciudad: "Guayaquil, Ecuador" },
        { nombre: "Baños", img: 'banos2.jpg', ciudad: "Baños, Ecuador" },
        { nombre: "Ingapirca", img: 'ingapirca.jpg', ciudad: "Ingapirca, Ecuador" },
        { nombre: "Otavalo", img: 'otavalo.jpg', ciudad: "Otavalo, Ecuador" },
        { nombre: "Loja", img: 'loja.jpg', ciudad: "Loja, Ecuador" },
        // { nombre: "Gualaquiza", img: 'gualaquiza.jpg', ciudad: "Gualaquiza, Ecuador" },
      ],
      fiestas: []
    }
  },
  methods: {
    gotoCompanySearch(item) {
      let link = item.domain;
      this.$router.push(link);

    },
    getTimeArrived(val) {
      return val.substring(0, 5)
    },
    getRandomInt(min, max) {
      min = Math.ceil(min)
      max = Math.floor(max)
      return Math.floor(Math.random() * (max - min + 1)) + min
    },
    getRandom() {
      if (this.$vuetify.breakpoint.mdAndDown)
        this.randomBackground = list_background_phone[this.getRandomInt(0, list_background_phone.length - 1)]
      else
        this.randomBackground = list_background[this.getRandomInt(0, list_background.length - 1)]
    },
    // obtenerDireccion(lat, lon) {
    //   L.Control.Geocoder.nominatim().reverse(L.latLng(lat, lon), 18, (street) => {
    //     var direccion = street[0].properties.address;
    //     var calle = direccion.road;
    //     this.ciudad = direccion.city + ", " + direccion.country;
    //     // console.log(this.ciudad)
    //     this.canton = direccion.county
    //   });
    // },
    getHoliday() {
      HTTP.get('holiday/next')
        .then(response => {
          this.fiestas = response.data
        })
        .catch(e => {
          console.log(e)
        })
    },

  },
  metaInfo(){
    return {
      title: `Bus de ${this.$route.params.departure} a ${this.$route.params.arrival}`,
      meta:[
        {
          name: `Pasajes de bus ${this.$route.params.departure} a ${this.$route.params.arrival}`
        }
      ]
    }
  },
  created() {
    this.getRandom()
    this.styleSearch["background-image"] = `url("/static/img/background/${this.randomBackground}")`
    this.styleSearch["height"] = window.innerHeight + 'px';
    this.styleSearchPhone["background-image"] = `url("/static/img/background/${this.randomBackground}")`
    this.styleSearchPhone["height"] = 216 + 'px';




  },
  mounted: function() {

    // if ('geolocation' in navigator) {
    //   var gl = navigator.geolocation
    //   gl.getCurrentPosition(function(position) {
    //     // console.log(position)
    //     //this.obtenerDireccion(position.coords.latitude, position.coords.longitude)
    //   }.bind(this)) // bind to `this` so it's the current component.
    // }





  }
};

</script>
<style scoped>
.text-turi {
  line-height: 10px ! important;
  letter-spacing: -0.8px !important;
}

.section-tururuta {
  color: #484848 !important;
  padding-top: 100px;
  padding-bottom: 100px;
  min-height: 450px;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-position: center;
  line-height: 42px !important;
  /*background-image: url(/static/img/ilustraciones/hero-bc63908f.svg);*/
  /*background-image: url(/static/img/ilustraciones/banner_tr-min.jpg);*/
  /*background-image:url(/static/img/ilustraciones/hero-4dce6e5e.svg);*/
  background-image: url(/static/img/ilustraciones/swoosh-background.svg);
}

.start {
  /*background-image:url(/static/img/ilustraciones/hero-4dce6e5e.svg);*/
  background-image: url(/static/img/ilustraciones/hero-circles-a5159d5b.svg);
  /*background-image: url(/static/img/ilustraciones/bg_shape.png);*/
  width: 100%;
  background-size: cover;
  background-repeat: no-repeat;
  background-position: right top;
  /*min-height: 500px*/
}

.text-tit {
  line-height: 58px ! important;
}

a {
  text-decoration-line: none;
}

.color-header-bcf-primary {
  /*background-color: linear-gradient(302deg, #060f2c, #3e3a6b) ! important;*/
}


.header-bcf-primary {
  padding: 0px ! important;
  /*background-image: url(/static/img/ilustraciones/hero-circles-a5159d5b.svg);*/
  /*background-color: blue;*/
  /*background-image: url(/static/img/ilustraciones/undraw_adventure_4hum.svg);*/

}


.head {
  background-color: white;
  height: 75px;
  width: 100%;
}

.title-head {
  height: 75px;
  width: 100%;
}

.highlighted {
  font-weight: bold;
  font-size: 100;
}

.box-dark {
  background-color: rgba(0, 0, 0, 0.8);
}

.box-dark2 {
  background-color: rgba(0, 0, 0, .4);
}

.section-purple-dark {
  background-image: linear-gradient(to right bottom, #4A4090, #372E6C);
}

.section-purple {
  background-image: linear-gradient(to right bottom, #58488a, #5d64d0);
}

.section-gray-dark {
  background-color: #f8f8f8;
  background-image: linear-gradient(#fff, #f7f7f7);
  border: 1px solid #d3d3d3;
  /*box-shadow: 0 -85px 50px rgba(0, 0, 0, 0.025);*/
  width: 101%
}

.texto-tips {
  color: rgba(255, 255, 255, 0.75)
}

.sub-header {
  margin-top: -1px;
  padding-top: 0px;
  background-color: #f1f2f6;
  /*box-shadow: 0 -85px 50px rgba(0, 0, 0, 0.05);*/
  /*border-top: 1px solid #d3d3d3;*/
  /*border-bottom: 1px solid #d3d3d3;*/
}

.texto-sub-header {
  color: rgba(121, 88, 159, 0.75);

}

.text-ico-head {
  color: rgba(72, 72, 72, .72) !important;
}

.color-caja-infocom {
  background: linear-gradient(to right, rgba(0, 66, 74, 1) 5%, rgba(0, 125, 131, 1) 25%) !important;
  /*background-color: #3a5395;*/
}

.color-texto-titulos {
  color: #484848;
}

.ico-gray {
  color: 666666;
}

.color-caja-infocom-public {
  background-color: #5151c9 !important;

}

.el-notification__title {
  font-family: 'Roboto', sans-serif !important;
  font-size: 16px !important;
  font-weight: 700 ! important;
}

.el-notification__content {
  font-family: 'Roboto', sans-serif !important;
  font-size: 14px;
  line-height: 21px;
  margin: 6px 0 0;
  color: #606266;
  text-align: justify;
}

.v-card--reveal {
  align-items: center;
  bottom: 0;
  justify-content: center;
  opacity: .5;
  position: absolute;
  width: 100%;
}


.v-sheet--offset {
  top: -50px;
  position: relative;
  /*border-radius: 12px ! important;*/
}

.color-search-phone {
  background-color: #f1f2f6 ! important
}

.dosis {
  font-family: 'Dosis', Arial, sans-serif ! important;
}

.affiliates {
  /*min-height: 400px ! important;*/
  /*background-image:url(/static/img/ilustraciones/swoosh-background.svg);*/
  width: 100%;
  background-size: cover;
  background-repeat: no-repeat;
  background-position: left top;
}

.card-tour {
  /*padding: 5px;*/
  border-style: solid ! important;
  border-width: 1px ! important;
  border-color: rgba(0, 0, 0, .2) ! important;
  border-radius: 12px ! important;
}

.detail-tour {
  /*background:  linear-gradient(top to right bottom,#5468ff,#aeb7ff); */
  /*box-shadow: 0 7px 13px -3px rgba(45, 35, 66, 0.3), 0 2px 4px 0 rgba(45, 35, 66, 0.4), inset 0 -2px 0 0 #4b58ba;  */
}

</style>
