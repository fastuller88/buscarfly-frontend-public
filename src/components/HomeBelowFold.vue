<template>
  <div>
    <section class='sub-header pa-5' style="z-index:1;">
      <div class="container-xl mx-auto">
        <v-layout row wrap class="py-4" justify-center>
          <v-flex xs12 lg4 md4 sm4>
            <v-card class="elevation-0 transparent">
              <v-card-title primary-title class="pt-0 layout justify-center">
                <div class="text-ico-head title text-xs-center">
                  <v-icon large class="textpres3--text" color="primary">fas fa-couch</v-icon>
                  <h3 class="textpres3--text font-weight-black">{{ $t('subheading-item1') }}</h3>
                </div>
              </v-card-title>
              <v-card-text class="pt-0 textpres3--text text-xs-center subheading font-weight-bold">
                {{ $t('subheading-item1-text') }}
              </v-card-text>
            </v-card>
          </v-flex>
          <v-flex xs12 lg4 md4 sm4>
            <v-card class="elevation-0 transparent">
              <v-card-title primary-title class="pt-0 layout justify-center ">
                <div class="title textpres3--text text-xs-center">
                  <v-icon large class="textpres3--text">fas fa-smile</v-icon>
                  <h3 class="textpres3--text font-weight-black">{{ $t('subheading-item2') }}</h3>
                </div>
              </v-card-title>
              <v-card-text class="pt-0 textpres3--text text-xs-center subheading font-weight-bold">
                {{ $t('subheading-item2-text') }}
              </v-card-text>
            </v-card>
          </v-flex>
          <v-flex xs12 lg4 md4 sm4>
            <v-card class="elevation-0 transparent">
              <v-card-title primary-title class="pt-0 layout justify-center">
                <div class="title textpres3--text text-xs-center ">
                  <v-icon left large class="textpres3--text">fas fa-tachometer-alt</v-icon>
                  <h3 class="textpres3--text font-weight-black">{{ $t('subheading-item3') }}</h3>
                </div>
              </v-card-title>
              <v-card-text class="pt-0 textpres3--text text-xs-center subheading font-weight-bold">
                {{ $t('subheading-item3-text') }}
              </v-card-text>
            </v-card>
          </v-flex>
        </v-layout>
      </div>
    </section>
    <section >
      <div class="container-sm mx-auto ">
        <v-layout row wrap justify-left align-center>
          <v-flex xs12 md12 pb-2>
            <h2 class="text-xs-left mb-3 textpres2--text display-2 font-weight-black">¡Horarios de Buses y busetas en una sola búsqueda!</h2>
          </v-flex>
        </v-layout>
      </div>
    </section>    
    <section>
      <div class="container-sm mx-auto ">
        <v-layout row wrap justify-left align-center>
          <v-flex xs12 md12 pb-2>
            <p class="text-xs-left mb-3 textpres2--text headline highlighted font-weight-black">{{ $t('section-about-us-title') }}</p>
          </v-flex>
          <span class="textpres2--text title">
            Nuestra misión en Buscarfly es hacer que viajar sea más fácil. Ya sea que necesites coger el <a href="/bus/Cuenca/Quito">bus Quito Cuenca por trabajo</a>, o una <a href="/bus">buseta</a> barata a la costa del pacífico para tus vacaciones, nuestro buscador de transporte te ayuda a encontrar las opciones más rápidas y baratas de bus o buseta. Si piensas viajar por Ecuador, ¡no te vayas sin nosotros! Te acompañaremos en tus viajes, los extranjero pueden buscar pasajes de bus barato en Inglés y Francés.
          </span>
        </v-layout>
      </div>
    </section>     
    <section >
      <div class="container-sm mx-auto ">
        <v-layout row wrap justify-left align-center>
          <v-flex xs12 md12 pb-2>
            <p class="text-xs-left mb-3 textpres2--text headline highlighted font-weight-black">Cómo funciona</p>
          </v-flex>
          <span class="textpres2--text title">
            Ofrecemos rutas a más de 300 lugares en todo Ecuador y Perú. Si vienes de un pueblo y no tienes un aeropuerto cercano, te podemos ayudar a encontrar un medio de transporte alternativo para que llegues a tu destino. Queremos guiarte en cada paso del viaje.
          </span>
        </v-layout>
      </div>
    </section>    
    <section >
      <div class="container-sm mx-auto ">
        <v-layout row wrap justify-left align-center>
          <v-flex xs12 md12 pb-2>
            <p class="text-xs-left mb-3 textpres2--text headline highlighted font-weight-black">¿Por qué elegir Buscarfly?</p>
          </v-flex>
          <span class="textpres2--text title">
            Hoy en día es posible recorrer en bus un Ecuador turístico desde la Amazonía hasta la Costa, pero no siempre es fácil y accesible. Desde Buscarfly queremos hacer que puedas viajar por Ecuador de la manera más cómoda, fácil y rápida. Nosotros nos ocupamos de las complicaciones de planear el viaje ¡para que tú te quedes con la parte divertida! Nuestra tecnología filtra toda la información disponible sobre las mejores opciones de viaje en solo unos segundos. 
          </span>
        </v-layout>
      </div>
    </section> 

    <section class="affiliates py-5">
      <div class="container-xl mx-auto ">
        <v-layout row wrap justify-left align-center>
          <v-flex xs12 md12 pb-3>
            <p class="text-xs-left mb-3 textpres2--text headline highlighted font-weight-black">{{ $t('section-companies-title') }}</p>
          </v-flex>
          <v-flex xs12 v-if="isLoadingAffiliates">
            <v-layout row wrap>
              <v-flex xs12 md3 v-for="(item, index) in 4" px-2>
                <LoadingCard class="mx-auto"></LoadingCard>
              </v-flex>
            </v-layout>
            <v-flex xs3 v-for="item in 4" px-2>
            </v-flex>
          </v-flex>
          <v-flex xs12 md12 v-else>
            <v-layout row wrap>
              <v-flex xs12 mb-4>
                <span class="textpres2--text title">Tenemos horarios y destinos de más de 60 empresas, entre ellas algunas de las principales compañías de transporte en Ecuador. Ofrecemos información sobre pasajes en busetas con <a href="operazuay">OperAzuay</a> y otras compañías de buses. Encuentra tu mejor ruta tanto en el oriente, la sierra o en la costa con nosotros.</span>
              </v-flex>
              <v-flex xs6 md4 v-for="(item, index) in listValidCompanies" text-xs-center>
                <!--                 <a>
                  <img height="34px" max-width="90px" :src="item.logo"  @click="gotoCompanySearch(item)"></img>
                </a> -->
                <p class="text-xs-left textpres2--text title">
                  <!-- <router-link :to="getLinkTrip(trip)"> -->
                  <router-link :to="item.domain">{{item.name}}</router-link>
                </p>
              </v-flex>
            </v-layout>
          </v-flex>
        </v-layout>
      </div>
    </section>
    <!--     <section class="py-5 gris5">
      <v-container grid-list-lg>
        <div class="container-xl mx-auto py-3">
          <v-layout row wrap justify-left align-center>
            <v-flex xs12 pb-3>
              <p class="text-xs-left mb-3 textpres2--text headline font-weight-black">{{ $t('section-next-departures-title') }}</p>
            </v-flex>
            <v-flex xs12 v-if="isLoadingNextTours">
              <v-layout row wrap>
                <v-flex md3 xs12 v-for="(item, index) in 4" px-2>
                  <LoadingCard class="mx-auto"></LoadingCard>
                </v-flex>
              </v-layout>
              <v-flex xs3 v-for="item in 4" px-2>
              </v-flex>
            </v-flex>
            <v-flex xs12 v-else>
              <v-layout row wrap>
                <v-flex xs12 md3 v-for="(item, index) in listNextTours">
                  <v-hover>
                    <v-card flat slot-scope="{ hover }" class="mx-auto card-tour" max-width="330">
                      <v-img aspect-ratio="2" contain height="120" :src="item.company.logo+'?lazy'">
                        <v-expand-transition>
                          <div v-if="hover" class="d-flex transition-fast-in-fast-out textpres2 darken-3 v-card--reveal display-2 white--text" style="height: 100%;">
                            {{item.prices.currency.symbol}} {{item.prices.types[0].types.adult.value}}
                          </div>
                        </v-expand-transition>
                      </v-img>
                      <v-card-text class="detail-tour" style="position: relative;">
                        <v-btn absolute @click="goToTour(item)" color="gris5" class="textpres3--text" fab right top>
                          {{ $t('section-companies-today') }}
                        </v-btn>
                        <div>
                          <span :class="item.isActiveSaleInternet && !item.hasUnity ? 'buscar--text' : !item.isActiveSaleInternet ? 'fly--text' : 'greengit--text'">
                            {{item.isActiveSaleInternet && !item.hasUnity ? $t('section-companies-card-noaviable') : !item.isActiveSaleInternet ? $t('section-companies-card-office') : $t('section-companies-card-aviable') }}
                          </span>
                        </div>
                        <div class="font-weight-light textpres2--text subheading mb-2 mt-0 pt-0">{{item.departure}}<v-icon small color="textpres2">directions_bus</v-icon> {{ getTimeArrived(item.arrival_time) }}</div>
                        <h3 class="title font-weight-light textpres2--text mb-2">{{item.tramo}}</h3>
                        <el-button small class="my-0 py-0" @click="gotoCompanySearch(item.company)" type="text">{{ $t('section-companies-more') }}</el-button>
                      </v-card-text>
                    </v-card>
                  </v-hover>
                </v-flex>
              </v-layout>
            </v-flex>
          </v-layout>
        </div>
      </v-container>
    </section> -->
    <section class="affiliates py-5">
      <div class="container-xl mx-auto ">
        <v-layout row wrap justify-left align-center>
          <v-flex xs12 md12 pb-3>
            <p class="text-xs-left mb-3 textpres2--text headline highlighted font-weight-black">{{ $t('section-trips-title') }}</p>
          </v-flex>
          <v-flex xs12 md4 v-for="trip in trips">
            <p class="text-xs-left textpres2--text title">
              <router-link :to="getLinkTrip(trip)">
                Bus de {{trip.departure.city}} a {{trip.arrival.city}}
              </router-link>
            </p>
          </v-flex>
        </v-layout>
      </div>
    </section>
    <section class="start color-caja-infocom-public">
      <v-container fluid>
        <v-layout row wrap align-center justify-center fill-heigh>
          <v-flex xs12 sm8 md8 lg8 xl8>
            <v-layout row wrap align-center justify-center fill-heigh>
              <p class="text-xs-center mt-4 white--text display-1 highlighted">
                <Logo size="45px" fillColor="#fff"></Logo>
              </p>
              <!-- <p class="text-xs-center mt-4 white--text display-1 highlighted">¿Por qué Buscarfly?</p> -->
              <p class="white--text text-xs-center blockquote headline">
                {{ $t('what-is-bcf') }}
              </p>
            </v-layout>
          </v-flex>
        </v-layout>
      </v-container>
    </section>
    <!--     <section class="my-3 pb-2">
      <v-container fluid grid-list-xl style="max-width:95%">
        <v-layout row wrap justify-center>
          <v-flex xs12>
            <p class="text-xs-left mb-3 textpres2--text display-1 highlighted">Próximos destinos</p>
          </v-flex>
          <v-flex xs12 sm6 md3 v-for="(item, index) in popularCities">
            <a>
              <v-card flat @click.native="cambiarDestino(item.ciudad)">
                <v-card-media class="white--text" height="200px" :src="urlCiudades + item.img">
                  <v-container fill-height fluid>
                    <v-layout fill-height>
                    </v-layout>
                  </v-container>
                </v-card-media>
                <v-card-title>
                  <div>
                    <span class="headline textpres3--text">{{item.nombre}}</span><br>
                  </div>
                </v-card-title>
              </v-card>
            </a>
          </v-flex>
        </v-layout>
      </v-container>
    </section> -->
    <!--       <section class="my-3 pb-2">
    <v-container fluid grid-list-xl style="max-width:95%" >
      <v-layout row wrap justify-center>
        <v-flex xs12>
           <p class="text-xs-left mb-3 color-texto-titulos display-1 highlighted">Próximos eventos</p>
        </v-flex>

        <v-flex xs12 sm6 md3 v-for="(item, index) in fiestas">
          <a>
          <v-card flat @click.native="cambiarFiesta(item.lugar, item.fecha_value)">
            <v-card-media
              class="white--text"
              height="200px"
              :src="urlFiestas + item.imagen"
            >
              <v-container fill-height fluid>
                <v-layout fill-height>
                </v-layout>
              </v-container>
            </v-card-media>
            <v-card-title>
            <div>
              <span class="headline">{{item.nombre}}</span><br>
              <span class="grey--text">{{item.lugar}}</span><br>
              <span>{{item.descripcion}}</span><br>
            </div>
            </v-card-title>
          </v-card>
        </a>
      </v-flex>

      </v-flex>
      </v-layout>
    </v-container>
  </section>   -->
    <section class="section-tururuta">
      <div class="container-xl mx-auto my-auto">
        <v-layout row wrap justify-center align-center justify-space-between>
          <v-flex xs12 sm6 md6 text-xs-center order-xs2 mt-5>
            <span class="title-head display-2 font-weight-regular dosis textpres2--text">¿Quieres
              tu empresa de transporte en este sitio?</span>
            <br /><br />
            <span class="mt-4 title-head dosis headline font-weight-regular text-turi textpres3--text"><strong>Buscarfly</strong> se conecta automáticamente a <strong>Tururuta</strong> , plataforma para la administración de flotas de transporte de pasajeros.</span><br />
            <v-btn href="https://tururuta.com/" round class="btn-pri" large dark style="height:50px; width:200px" color="white">Saber más</v-btn>
          </v-flex>
          <v-flex xs12 sm6 md6 class="text-xs-center" order-xs1>
            <v-icon x-large color="textpres3" class="px-3">fas fa-bus</v-icon>
            <v-icon x-large color="textpres3" class="px-3">fas fa-plane</v-icon>
            <v-icon x-large color="textpres3" class="px-3">fas fa-train</v-icon>
            <v-icon x-large color="textpres3" class="px-3">fas fa-ship</v-icon>
          </v-flex>
        </v-layout>
      </div>
    </section>
    <!-- 
    <section class="bluego">
      <v-container grid-list-gl style="min-height:500px" fluid fill-height>
        <v-layout row wrap align-center justify-center>
          <v-flex xs12 sm12 md12>
            <p class="text-xs-center mt-4 white--text display-2 highlighted">¿Quieres tu empresa de transporte en este sitio?</p>
            <p class="white--text text-xs-center blockquote headline">
              Con Buscarfly te abres a nuevos mercados y obtienes nuevas fuentes de ingresos.
            </p>
          </v-flex>
          <v-flex xs12 sm12 md12 class="text-xs-center">
            <router-link to="/infocom">
              <v-btn large dark style="height:50px; width:300px" color="buscar">Comenzar</v-btn>
            </router-link>
          </v-flex>
        </v-layout>
      </v-container>
    </section> -->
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





export default {
  components: {
    SearchMain,
    Logo,
    app_menu,
    LoadingCard
  },
  data() {
    return {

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
      urlCiudades: './static/img/img_ciudades/',
      urlFiestas: './static/img/img_fiestas/',
      ciudad: '',
      canton: '',
      trips: [],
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
    getLinkTrip(trip) {
      return trip.type + '/' + trip.departure.city + '/' + trip.arrival.city
    },
    gotoCompanySearch(item) {
      // console.log(item)
      let link = item.domain;
      this.$router.push(link);

    },
    goToTour(tour) {
      if (tour.isActiveSaleInternet && tour.hasUnity) {
        let link = tour.company.domain + `/booking/tour/${tour.idTour}/track/${tour.id}`;
        // console.log(link);
        this.$router.push(link);
      }

    },
    getTimeArrived(val) {
      return val.substring(0, 5)
    },
    cambiarDestino(destino) {
      this.origen = this.ciudad
      this.destino = destino
      //console.log(this.origen)
      if (this.origen)
        this.$vuetify.goTo(0, { easing: "easeInOutCubic", duration: 256 })
      else {
        this.$notify({
          title: 'Información',
          message: 'Estamos obteniendo tu ubicación actual, inténtalo nuevamente en unos segundos',
          type: 'info'
        });
      }
    },
    cambiarFiesta(destino, fechaSalida) {
      this.origen = this.ciudad
      this.destino = destino
      this.fechaSalida = fechaSalida
      if (this.origen)
        this.$vuetify.goTo(0, { easing: "easeInOutCubic", duration: 256 })
      else {
        this.$notify({
          title: 'Info',
          message: 'Estamos obteniendo tu ubicación actual, inténtalo nuevamente en unos segundos',
          type: 'info'
        });
      }
    },
    getTrips() {
      HTTP.get('buscarfly/trips', {
          headers: {
            Authorization: 'Bearer ' + TOKEN_BCF
          }
        })
        .then(res => {
          // console.log(res.data)
          this.trips = res.data;

        })
        .catch(e => {
          console.log(e)
        })

    },
    getCompanies() {
      this.isLoadingAffiliates = true;
      axios.get(this.serviceTour.url_service + 'global/list/companies', this.config)
        .then(res => {
          //console.log(res)
          this.isLoadingAffiliates = false;
          this.listValidCompanies = res.data;
          // let r = _.map(this.listValidCompanies, company=>{
          //     return "/"+company.domain
          // })
          //  console.log(r)

        }).catch(err => {
          console.log(err);
        })
    },
    getNextTours() {
      this.isLoadingNextTours = true;

      let data = {
        global: true,
        departure: moment().format('DD-MM-YYYY')
      };

      // console.log(data);
      // console.log(this.config);

      axios.post(this.serviceTour.url_service + 'global/all/tours', data, this.config)
        .then(res => {
          console.log(res)
          this.isLoadingNextTours = false;
          this.listNextTours = res.data;
        }).catch(err => {
          console.log(err);
        })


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
    getServiceTours() {
      //obtiene todos los services tours. Tururuta es el primero
      HTTP.get('buscarfly/services', {
          headers: {
            Authorization: 'Bearer ' + TOKEN_BCF
          }
        })
        .then(res => {
          //console.log(res)
          this.listServiceTours = res.data;
          // service tour TURURUTA
          this.serviceTour = this.listServiceTours[0];
          this.config = {
            headers: {
              Authorization: 'Bearer ' + this.serviceTour.token_service
            }
          }
          this.getCompanies();
          // this.getNextTours();

        })
        .catch(e => {
          console.log(e)
        })
    }

  },
  created() {
    this.getServiceTours();
    this.getTrips();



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
  box-shadow: 0 -85px 50px rgba(0, 0, 0, 0.025);
  width: 101%
}

.texto-tips {
  color: rgba(255, 255, 255, 0.75)
}

.sub-header {
  margin-top: -1px;
  padding-top: 0px;
  background-color: #f1f2f6;
  box-shadow: 0 -85px 50px rgba(0, 0, 0, 0.05);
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
