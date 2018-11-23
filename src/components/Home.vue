v<template>
 <div id="home">
  <section>
    <div id="fondo" v-bind:style="[styleSearch]" class="hidden-xs-only">
      <v-layout
        justify-center
        row wrap        
        class="pt-5">
          <v-flex xs12 hidden-sm-and-up style="margin-top:-10px; margin-bottom:-95px">
            <div class="headline white--text text-xs-center highlighted mt-5 pt-1 pb-0 pl-2 pr-2">{{ $t('Explorador de horarios de transporte', { locale: 'en' }) }}</div>                               
          </v-flex>
          <v-flex xs12 sm6 lg4 md5 xl4 mt-5 pa-3 pl-4 pr-4> 
            <SearchMain class="mt-5 ml-4" :origen="origen" :destino="destino" :fechaSalida="fechaSalida"></SearchMain>
          </v-flex>
          <v-flex xs12 sm6 lg8 md7 xl8 hidden-xs-only mt-5 pt-5 pl-2 pr-3 text-xs-center >
            <div class="display-2 white--text text-xs-center highlighted mt-5 pt-3">{{ $t('Explorador de horarios de transporte', { locale: 'en' }) }}</div>                  
            <div class="headline white--text mt-1 text-xs-center highlighted">La mejor forma de planificar tu viaje</div>                
          </v-flex>  
          <v-flex xs12 lg1></v-flex>            
      </v-layout>   
    </div>
    <div class="hidden-sm-and-up pt-3 primary" style="margin-top:-75px">
      <v-layout
        justify-center
        row wrap    
        style="padding-top:75px"
        >
         <v-flex xs12 mb-4> 
          <div class="headline white--text text-xs-center highlighted pb-0 pl-2 pr-2">{{ $t('Explorador de horarios de transporte', { locale: 'en' }) }}</div>
        </v-flex>
        <v-flex>
          <SearchMain :origen="origen" :destino="destino" :fechaSalida="fechaSalida"></SearchMain>
        </v-flex>              
      </v-layout>      
      
    </div>
  </section>    
  <section class='sub-header pa-4' style="z-index:1;">
    <v-container class="pb-0 " grid-list-xl style="max-width:80%;">
    <v-layout row wrap class="pt-4" justify-center>  
        <v-flex xs12 lg4 md4 sm4>
          <v-card class="elevation-0 transparent">
            <v-card-title primary-title class="pt-0 layout justify-center">
              <div class="text-ico-head title text-xs-center">
                <v-icon large class="text-ico-head">weekend</v-icon> 
                Cómodo
              </div>
            </v-card-title>
            <v-card-text class="pt-0 text-ico-head text-xs-center subheading">
              Planifica tu viaje desde cualquier lugar que te encuentres
            </v-card-text>
          </v-card>
        </v-flex>                     
        <v-flex xs12 lg4 md4 sm4>
          <v-card class="elevation-0 transparent">
            <v-card-title primary-title class="pt-0 layout justify-center ">
              <div class="title text-ico-head text-xs-center">
                <v-icon large class="text-ico-head">tag_faces</v-icon> Fácil
              </div>
            </v-card-title>
            <v-card-text class="pt-0 text-ico-head text-xs-center subheading">
              Todos los tipos de transporte, horarios y ciudades en un mismo sitio
             </v-card-text>
          </v-card>
        </v-flex>
        <v-flex xs12 lg4 md4 sm4>
          <v-card class="elevation-0 transparent">
            <v-card-title primary-title class="pt-0 layout justify-center">
              <div class="title text-ico-head text-xs-center ">
                <v-icon left large class="text-ico-head">av_timer</v-icon> Rápido
              </div>
            </v-card-title>
            <v-card-text class="pt-0 text-ico-head text-xs-center subheading">
              Compara y llega a tu destino con la mejor opción para ti 
            </v-card-text>
          </v-card>
        </v-flex>               
      </v-layout>
    </v-container>          
  </section>        
  <section class="section-purple-dark">
    <v-container grid-list-gl style="min-height:500px" fluid fill-height>
      <v-layout row wrap align-center justify-center>
        <v-flex xs12 sm1 md1 lg1 xl1></v-flex>
        <v-flex xs12 sm8 md8 lg8 xl8>

<p class="text-xs-center mt-4 white--text display-1 highlighted">
<svg height="130px" enable-background="new 0 0 841.9 595.3" viewBox="0 0 841.9 595.3" xmlns="http://www.w3.org/2000/svg">

<path class="st0" d="M562.7,349.8l-62-56.9c0,0-11.5-7.5-1-19.5l66-62.1c0.8-0.7,4.8-4.6,6.7-12.2c2.3-9.1,0.8-19.7-4.5-31.4
  c-1.1-2.9-7.9-20.6-21.9-38.5c-20.3-26-46.1-39.8-74.6-39.8H339.7c0,0-15.1-0.5-14.4,14l-0.1,7.6c1,11.2-5.5,5-5.5,5l-30.4-23.8
  c-3.5-1.9-6.8-2.8-9.9-2.8c-9.7,0-15.2,6.5-15.6,15.2l0,0.2v354.2c0,0,3.4,25.2,27.4,7l24.1-21.2c9.3-6.5,10.2,1.7,10.2,1.7
  c0.2,7-1,26.4,13.7,26.1l140.1,0c0.8,0,19.2-0.5,39.9-12.1c18.8-10.5,43.2-32.4,53.3-77.5c0.1-0.2,0.2-0.4,0.3-0.7
  C575.9,373.6,575,360.4,562.7,349.8z M325.4,168L325,394.1c0,0,1.3,8.4-5,14.2l-22,18c0,0-8.8,5.2-8.7-9.5V135c0.9-11.8,9-4.2,9-4.2
  l23.2,24.6C321.3,155.3,326.8,160.3,325.4,168z M350.1,146.1v-26.8c0.1,0-0.7-6.8,7.1-6.8h119.5c0,0,49.9-1.9,74.4,62.6
  c0,0,7.1,13.7,0,20.5l-71.9,68c-5.1,2.1-8.8,0.8-10.3-0.2c0.1,0.1,0.1,0.1,0.2,0.2l-0.2-0.2c-0.9-0.5-1.1-0.9-0.5-0.5l-107.9-99.6
  C350,155.5,350.1,146.1,350.1,146.1z M360.1,192.1l91.1,84.7c6,6.4,0,10.7,0,10.7L356.8,377c0,0-6.7,5.2-6.7-7.1v-175
  C350.1,194.9,350.6,183.3,360.1,192.1z M553.7,384.8c0,0-12.7,53.1-57.7,64.9c0,0-3.8,1.5-17.5,3.1l-119.2-0.2c-9.9,1-9.2-10-9.2-10
  v-23c0,0-0.8-8,6.4-13.7l105.7-97.4c10.5-11.7,18.2-5.7,18.2-5.7l70,66.5C550.4,369.4,557.5,375.5,553.7,384.8z" fill="white" storke="none" fill-rule="evenodd"/>  
</svg>
</p>

          <p class="text-xs-center mt-4 white--text display-1 highlighted">¿Por qué Buscarfly?</p>
          <p class="white--text text-xs-center blockquote headline">
           Hoy en día es posible recorrer Ecuador de cabo a rabo, pero no siempre es fácil y accesible. Desde Buscarfly queremos hacer que puedas viajar por Ecuador de la manera más cómoda, fácil y rápida.
          </p>
        </v-flex> 
        <v-flex xs12 sm1 md1 lg1 xl1></v-flex>
      </v-layout>
    </v-container>
  </section>       
  <section class="my-3 pb-2">    
    <v-container fluid grid-list-xl style="max-width:95%">
      <v-layout row wrap justify-center>    
        <v-flex xs12>
           <p class="text-xs-left mb-3 color-texto-titulos display-1 highlighted">Destinos destacados</p>
        </v-flex>
        
        <v-flex xs12 sm6 md3 v-for="(item, index) in popularCities">
          <a>
          <v-card flat @click.native="cambiarDestino(item.ciudad)">
            <v-card-media
              class="white--text"
              height="200px"
              :src="urlCiudades + item.img"
            >
              <v-container fill-height fluid>
                <v-layout fill-height>
                </v-layout>
              </v-container>
            </v-card-media>
            <v-card-title>
              <div>
                <span class="headline">{{item.nombre}}</span><br>
              </div>
            </v-card-title>          
          </v-card>
        </a>
      </v-flex>               
    </v-layout>
  </v-container>         
  </section>  
 
   
<!--   <section class="my-3 pb-2">    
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
  </section>    -->
  <section class="color-caja-infocom">
    <v-container  grid-list-gl style="min-height:500px" fluid fill-height>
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
  </section>        
 </div>
</template>

<style>
  a{
    text-decoration-line: none;
  }
  .head{
    background-color: white;
    height: 75px;
    width: 100%;
  }
  .title-head{
    height: 75px;
    width: 100%;
  }
  .highlighted {
    font-weight: bold;
    font-size: 100;
  }
  .box-dark{
    background-color: rgba(0,0,0,0.8);
  }
  .box-dark2{
    background-color:rgba(0,0,0,.4);
  } 
  .section-purple-dark{
    background-image: linear-gradient(to right bottom, #4A4090, #372E6C);
  }  
  .section-purple{
    background-image: linear-gradient(to right bottom, #58488a, #5d64d0);
  }
  .section-gray-dark{
    background-color : #f8f8f8;
    background-image : linear-gradient(#fff, #f7f7f7);
    border : 1px solid #d3d3d3;
    box-shadow: 0 -85px 50px rgba(0,0,0,0.025);   
    width: 101%
  }
  .texto-tips{
    color:rgba(255,255,255,0.75)
  }
  .sub-header{
    background-color:white;
    box-shadow: 0 -85px 50px rgba(0,0,0,0.025); 
    border-top: 1px solid #d3d3d3;
    border-bottom: 1px solid #d3d3d3;
  }
  .texto-sub-header{
    color:rgba(121, 88, 159, 0.75);

  }
  .text-ico-head{
    color:rgba(72,72,72,.72) !important;
  }
  .color-caja-infocom{
    background: linear-gradient(to right, rgba(0,66,74,1) 5%,rgba(0,125,131,1) 25%) !important;
    /*background-color: #3a5395;*/
  }
  .color-texto-titulos{
    color:#484848;
  }
  .ico-gray{
    color: 666666;
  }
  .el-notification__title{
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
</style>

<script>
  import LeafletGeocoder from 'leaflet-control-geocoder';
  import axios from 'axios';
  import { HTTP } from '../app.config';
  import { APIENDPOINT } from '../app.config';
  import moment from 'moment'
  import SearchMain from './search/SearchMain'
   
  var list_background = ['background4.jpg','background10.jpg','background2.jpg',
  'background12.jpg','background13.jpg','background14.jpg','background15.jpg', 'background20.jpg', 'background21.jpg']

  export default {  
    components: {
      SearchMain
    },  
    data () {
      return {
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
          "height": '575px', 
          'z-index':'2',
          'background-size': 'cover',
          'background-position': 'center', 
          'margin-top' : '-75px',
          'min-height' : '655px',
        },  
        popularCities:[
          {nombre:"Cuenca", img: 'cuenca2.jpg', ciudad: "Cuenca, Ecuador"},
          {nombre:"Quito", img: 'quito4.jpg',  ciudad: "Quito, Ecuador"},
          {nombre:"Guayaquil", img: 'guayaquil2.jpg',  ciudad: "Guayaquil, Ecuador"},
          {nombre:"Baños", img: 'banos2.jpg',  ciudad: "Baños, Ecuador"},
          {nombre:"Ingapirca", img: 'ingapirca.jpg',  ciudad: "Ingapirca, Ecuador"},
          {nombre:"Otavalo", img: 'otavalo.jpg',  ciudad: "Otavalo, Ecuador"},
          {nombre:"Loja", img: 'loja.jpg',  ciudad: "Loja, Ecuador"},
          {nombre:"Gualaquiza", img: 'gualaquiza.jpg',  ciudad: "Gualaquiza, Ecuador"},                                        
        ],
        fiestas:[]                                                           
      }
    },  
    methods: {
      getRandomInt (min, max) {
        min = Math.ceil(min)
        max = Math.floor(max)
        return Math.floor(Math.random() * (max - min + 1)) + min
      },
      getRandom () {
        this.randomBackground = list_background[this.getRandomInt(0,8)]
      },   
      cambiarDestino(destino){
        this.origen = this.ciudad
        this.destino = destino
        //console.log(this.origen)
        if(this.origen)
          this.$vuetify.goTo(0, {easing:"easeInOutCubic", duration:256})
        else{
              this.$notify({
                title: 'Información',
                message: 'Estamos obteniendo tu ubicación actual, inténtalo nuevamente en unos segundos',
                type: 'info'
              });          
        }
      },
      cambiarFiesta(destino, fechaSalida){
        this.origen = this.ciudad
        this.destino = destino
        this.fechaSalida = fechaSalida
        if(this.origen)
          this.$vuetify.goTo(0, {easing:"easeInOutCubic", duration:256})
        else{
              this.$notify({
                title: 'Info',
                message: 'Estamos obteniendo tu ubicación actual, inténtalo nuevamente en unos segundos',
                type: 'info'
              });          
        }
       },
      obtenerDireccion(lat, lon){
        L.Control.Geocoder.nominatim().reverse(L.latLng(lat, lon), 18, (street) =>  {
            var direccion = street[0].properties.address;
            var calle = direccion.road;
            this.ciudad = direccion.city + ", " +direccion.country;
            console.log(this.ciudad)
            this.canton = direccion.county
          });     
      },              
    },   
    created () {
      this.getRandom()      
      this.styleSearch["background-image"] = `url("./static/img/background/${this.randomBackground}")`
      this.styleSearch["height"] = window.innerHeight + 'px';      

    },
    mounted:function () {


      if ('geolocation' in navigator) {
        var gl = navigator.geolocation
        gl.getCurrentPosition(function(position) {
          console.log(position)
          this.obtenerDireccion(position.coords.latitude,  position.coords.longitude)
        }.bind(this)) // bind to `this` so it's the current component.
      }  

      HTTP.get('holiday/next')
      .then(response => {
        this.fiestas = response.data
      })
      .catch(e => {
        console.log(e)
      })      

  }
}

</script>


