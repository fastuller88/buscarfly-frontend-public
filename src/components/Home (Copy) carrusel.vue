<template>
 <div id="home">
  <section>
    <div v-bind:style="[styleSearch]">
      <v-layout
        column
        align-center
        full-width
        justify-center
        class="pt-5 box-dark"
       >
          <v-flex xs12 sm6>
            <div class="display-1 white--text mt-5 text-xs-center highlighted">{{ $t('Explorador de horarios de transporte', { locale: 'en' }) }}</div>                  
            <div class="title white--text mb-4 mt-1 text-xs-center">La mejor forma de planificar tu viaje</div>                
          </v-flex>
            <!-- <v-card flat style="background-color:rgba(175, 177, 126,.85);" class="mt-5 pa-3"> -->
              <v-card style="max-width:750px; background-color:rgba(48,54,66,1);margin-bottom:-10px"  class="darken-1 elevation-10 ml-4 mr-4 pa-3 mt-5">
                <v-container fluid grid-list-xs>
                  <v-layout pa-2 row wrap justify-space-between>
                    <v-flex xs12  class="mb-2 pr-2 pl-2">
                 
                      <v-btn 
                        style='width:100px' 
                        small 
                        class='highlighted ml-0 mr-0' 
                        v-bind:style="[isVuelta ? styleSelect : '']"
                        
                        @click="isVuelta=false"
                        >Ida
                      </v-btn>
                      <v-btn 
                        style='width:100px' 
                        small 
                        v-bind:style="[!isVuelta ? styleSelect : '']"
                        class='highlighted ml-0 mr-0' 
                        @click="isVuelta=true"
                        >Ida y Vuelta
                      </v-btn>
                    </v-flex>                    
                    <v-flex xs12 sm12 md6 lg6 class="mt-2 mb-2 pr-2 pl-2">
                      <v-select
                        item-text="city"
                        :items="lugares_desde"
                        v-model="seleccionado_lugar_desde"
                        label="Desde: Ciudad O Lugar"
                        autocomplete
                        :rules="[rules.required]"
                        max-height="155"
                        no-data-text="Sin resultados"
                        append-icon=""
                        dense
                        solo
                        :search-input.sync="search_desde"
                      ></v-select>
                    </v-flex>
                    <v-flex xs12 sm12 md6 lg6 class="mt-2 mb-2 pl-2 pr-2"> 
                      <v-select
                        item-text="city"
                        :items="lugares_hasta"
                        v-model="seleccionado_lugar_hasta"
                        label="Hasta: Ciudad O Lugar"
                        :rules="[rules.required]"
                        no-data-text="Sin resultados"
                        append-icon=""
                        max-height="155"
                        dense
                        solo
                        autocomplete
                        single-line
                        :search-input.sync="search_hasta"
                      ></v-select>
                    </v-flex>   
                    <v-flex xs12 sm12 md6 lg6 class="mt-2 mb-2 pr-2 pl-2" v-if="isVuelta"> 
                     <v-layout row  justify-space-between>           
                       <v-flex xs6 pr-1>                              
                          <v-menu
                            lazy
                            :close-on-content-click="true"
                            v-model="menuDateSalida"
                            transition="scale-transition"
                            offset-y
                            full-width
                            :nudge-right="40"
                            max-width="290px"
                            min-width="290px"
                            :return-value.sync="dateSalida"

                          >
                            <v-text-field
                              readonly
                              slot="activator"
                              label="Salida"
                              solo
                              class="elevation-0"
                              v-model="dateSalidaFormatted"
                              prepend-icon="event"
                              @blur="date = parseDate(dateFormatted)"
                            ></v-text-field>
                            <v-date-picker 

                              v-model="dateSalida" 
                              locale="es"
                              @input="dateFormatted = formatDate($event)" 
                              no-title 
                              scrollable 
                              actions>
                            </v-date-picker>
                          </v-menu>  
                        </v-flex>
                       <v-flex xs6 pl-1>                              
                          <v-menu
                            lazy
                            :close-on-content-click="true"
                            v-model="menuDateVuelta"
                            transition="scale-transition"
                            offset-y
                            full-width
                            :nudge-right="40"
                            max-width="290px"
                            min-width="290px"
                            :return-value.sync="dateVuelta"
                          >
                            <v-text-field
                              readonly
                              slot="activator"
                              label="Vuelta"
                              solo
                              class="elevation-0"
                              v-model="dateVueltaFormatted"
                              prepend-icon="event"
                              @blur="date = parseDate(dateFormatted)"
                            ></v-text-field>
                            <v-date-picker 
                              v-model="dateVuelta" 
                              locale="es"
                              @input="dateFormatted = formatDate($event)" 
                              no-title 
                              scrollable 
                              actions>
                            </v-date-picker>
                          </v-menu>  
                        </v-flex>                        
                      </v-layout>                          
                    </v-flex>
                    <v-flex xs12 sm12 md6 lg6 class="mt-2 mb-2 pr-2 pl-2" v-if="!isVuelta">                  
                      <v-menu
                        lazy
                        :close-on-content-click="true"
                        v-model="menuDateSalida"
                        transition="scale-transition"
                        offset-y
                        full-width
                        :nudge-right="40"
                        max-width="290px"
                        min-width="290px"
                        :return-value.sync="dateSalida"

                      >
                        <v-text-field
                          readonly
                          slot="activator"
                          label="Salida"
                          solo
                          class="elevation-0"
                          v-model="dateSalidaFormatted"
                          prepend-icon="event"
                          @blur="date = parseDate(dateFormatted)"
                        ></v-text-field>
                        <v-date-picker 

                          v-model="dateSalida" 
                          locale="es"
                          @input="dateFormatted = formatDate($event)" 
                          no-title 
                          scrollable 
                          actions>
                        </v-date-picker>
                      </v-menu>  
                    </v-flex>

                    <v-flex xs12 sm12 md6 lg6 class="mt-1 pr-2 pl-2">
                      <v-layout row  justify-space-between>
                        <v-flex  xs3 mr-3>
                        <v-btn 
                          large 
                          class='body-1'
                          block
                          
                          color="gris2" 
                          dark
                          @click="buscarViajes"
                        >
                          <v-icon color='gris' >person</v-icon><span class='ml-2 gris--text body-2'>1</span>
                        </v-btn>                        
                      </v-flex>  
                        <v-flex xs3 mr-3 >
                        <v-btn 
                          large 
                          class='body-1'
                          block

                          color="gris2" 
                          dark
                          @click="buscarViajes"
                        >
                          <AmanecerIcon  fillColor="#666666"  style="height: 24px; width: 24px" /> 
                          <SunIcon  fillColor="#666666"  style="height: 24px; width: 24px" /> 
                          <NocheIcon  fillColor="#666666"  style="height: 24px; width: 24px" /> 
                
                     

                        </v-btn>                        
                      </v-flex>                           
                      <v-flex xs12>
                        <v-btn 
                          large 
                           block

                          color="buscar" 
                          dark
                          @click="buscarViajes"
                        >
                          Buscar
                        </v-btn>  
                      </v-flex>
                      </v-layout>                      
                    </v-flex>                      
                    <v-flex>
                    </v-flex>                            
                  </v-layout>
                </v-container>
              </v-card>
          </v-flex>
      </v-layout>   
    </div>
  </section>
  <section class='sub-header' style="z-index:1">
    <v-container class="pb-0 " grid-list-lg style="max-width:80%">
    <v-layout row wrap class="pt-4">  
        <v-flex xs12 lg4 md4 sm4>
          <v-card class="elevation-0 transparent">
            <v-card-title primary-title class="pt-0 layout justify-center">
              <div class="text-ico-head title text-xs-center">
                <v-icon medium class="ttext-ico-head">weekend</v-icon> Cómodo
              </div>
            </v-card-title>
            <v-card-text class="pt-0 text-ico-head text-xs-center">
              Planifica tu viaje desde cualquier lugar
            </v-card-text>
          </v-card>
        </v-flex>                     
        <v-flex xs12 lg4 md4 sm4>
          <v-card class="elevation-0 transparent">
            <v-card-title primary-title class="pt-0 layout justify-center">
              <div class="title text-ico-head text-xs-center">
                <v-icon medium class="text-ico-head">tag_faces</v-icon> Fácil
              </div>
            </v-card-title>
            <v-card-text class="pt-0 text-ico-head text-xs-center">
              Todos los horarios y destinos en un mismo sitio
             </v-card-text>
          </v-card>
        </v-flex>
        <v-flex xs12 lg4 md4 sm4>
          <v-card class="elevation-0 transparent">
            <v-card-title primary-title class="pt-0 layout justify-center">
              <div class="title text-ico-head text-xs-center ">
                <v-icon left medium class="text-ico-head">av_timer</v-icon> Rápido
              </div>
            </v-card-title>
            <v-card-text class="pt-0 text-ico-head text-xs-center">
              Llega a tu destino con la mejor opción para ti
            </v-card-text>
          </v-card>
        </v-flex>               
      </v-layout>
    </v-container>          
  </section>      
  <section class="my-5 pt-5 pb-5">    

      <v-flex xs12 sm6 offset-sm3>
      <v-card>
        <v-card-media
          class="white--text"
          height="200px"
          src="./static/img/cuenca.jpg"
        >
          <v-container fill-height fluid>
            <v-layout fill-height>
              <v-flex xs12 align-end flexbox>
                <span class="headline">Cuenca</span>
              </v-flex>
            </v-layout>
          </v-container>
        </v-card-media>

      </v-card>
    </v-flex>  
        <p class="text-xs-center mb-5 secondary--text display-1">Destinos Populares</p>
        <el-carousel :interval="6000" type="card" height="250px">
          <el-carousel-item v-for="(item,i) in items" v-bind:src="item.src" :key="i">
              <h1 class="title lom-carousel-caption">{{item.nombre}}</h1>
              <img class="image" width="645px" v-bind:src="item.src"></img>
          </el-carousel-item>
        </el-carousel>
  </section>  
  <section class="pt-5 pb-5 section-purple-dark">
    <v-container class='pt-5 pb-5' grid-list-gl style="max-width:70%">
      <v-layout row wrap justify-center>
        <v-flex xs12 sm12 md12>
          <p class="text-xs-center mt-4 white--text display-1">¿Por qué LomoDeBoa?</p>
          <p class="white--text text-xs-center blockquote">
              Hoy en día es posible recorrer Ecuador de cabo a rabo, pero no siempre es fácil y accesible, especialmente cuando venimos de un país extranjero. Desde LomoDeBoa queremos hacer que puedas viajar por Ecuador de la manera más cómoda, fácil y rápida.
          </p>
        </v-flex>           
      </v-layout>
    </v-container>
  </section>        
  <section class='pt-5 pb-5 section-gray-dark'>
    <v-container grid-list-gl style="max-width:70%">
      <v-layout row wrap justify-center>
        <v-flex xs12 sm12 md12>
          <p class="text-xs-center mt-4 secondary--text headline highlighted">Contactos</p>
          <p class="secondary--text text-xs-center blockquote">
            lomodeboa@gmail.com<br/>
            Cuenca, Ecuador
          </p>
        </v-flex>           
      </v-layout>
    </v-container>
  </section>   
 </div>
</template>

<style scoped>
  li{

  }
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
  .section-def__card {
      top: 25px;
      margin-top: -25px;
  }
  .box-places{
    min-width: 300px;
  }
  .box-info-home{
    max-width: 200px;
  }
  .card-home{
    height: 250px;
  }
  .box-dark{
    background-color:rgba(0,0,0,.15);
    margin: 0px -25px 0px -25px;
  }
  .box-dark2{
    background-color:rgba(0,0,0,.4);
  } 
  .input-group--select__autocomplete
  {
    background-color:rgba(0,0,0,.5) !important;
  } 

  .el-carousel__item h3 {
    color: #475669;
    font-size: 14px;
    opacity: 0.75;
    line-height: 200px;
    margin: 0;
  }

  .el-carousel__item:nth-child(2n) {
    background-color: #99a9bf;
  }

  .el-carousel__item:nth-child(2n+1) {
    background-color: #d3dce6;
  } 

  .lom-carousel-caption {
    color: white;
    font-weight: bold;
    width: 100%;
    margin: auto;
    position: absolute;
    bottom: 20px;
    z-index: 10;
    padding-top: 20px;
    padding-bottom: 20px;
    text-align: center;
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
  }
  .texto-tips{
    color:rgba(255,255,255,0.75)
  }
  .sub-header{
    background-color:white;
    box-shadow: 0 -85px 50px rgba(0,0,0,0.025); 
    border : 1px solid #d3d3d3;
  }
  .texto-sub-header{
    color:rgba(121, 88, 159, 0.75);

  }
  .text-ico-head{
    color:#484848 !important;
  }
</style>

<script>
  import axios from 'axios';
  import { HTTP } from '../app.config';
  import { APIENDPOINT } from '../app.config';
  import AmanecerIcon from "vue-material-design-icons/weather-sunset-up.vue"
  import SunIcon from "vue-material-design-icons/weather-sunny.vue"
  import NocheIcon from "vue-material-design-icons/weather-night.vue"
   


  var list_background = ['background1.jpg', 'background4.jpg','background6.jpg','quito.jpg']

  export default {  
    components: {
      AmanecerIcon,
      SunIcon,
      NocheIcon
    },  
    data () {
      return {
        items: [
          {
            src: 'static/img/quito.jpg',
            nombre: 'Quito'
          },
          {
            src: 'static/img/cuenca.jpg',
            nombre: 'Cuenca'
          },
          {
            src: 'static/img/guayaquil.jpg',
            nombre: 'Guayaquil'
          }       
        ],        
        randomBackground: list_background[0],
        seleccionado_lugar_desde: null,
        seleccionado_lugar_hasta: null,
        lugares_desde: [],
        lugares_hasta: [],
        timestamp: Date.now(),
        dateSalida: null,
        prueba: './static/img/quito.jpg',
        dateVuelta: null,
        menuDateVuelta: false,
        menuDateSalida: false,
        dateVueltaFormatted: null,
        dateSalidaFormatted: null,
        modal: false,
        search_desde: null,
        search_hasta: null,
        resultado_lugares:[],
        isVuelta: false,
        rules: {
          required: (value) => !!value || 'Requerido'                     
        },
        styleSelect: {
          "color": 'white',
          "background-color": 'transparent',
          "border" : "1px solid currentColor"
        },
        styleSearch: {
          "color": 'white',
          "background-image": "",
          "background-repeat": "no-repeat",
          "height":'450', 
          'z-index':'2',
          'background-size': 'cover',
          'background-position': 'center' 
        }                           
      }
    },
    watch: {
      search_desde (val) {
        val && this.querySelectionsDesde(val)
      },
      search_hasta (val) {
        val && this.querySelectionsHasta(val)
      }      
    },    
    methods: {
      querySelectionsDesde (v) {
        this.lugares_desde = this.resultado_lugares.filter(e => {
          return (e || '').toLowerCase().indexOf((v || '').toLowerCase()) > -1
        })
      },   
      querySelectionsHasta (v) {
        this.lugares_hasta = this.resultado_lugares.filter(e => {
          return (e || '').toLowerCase().indexOf((v || '').toLowerCase()) > -1
        })
        
      },           
      getRandomInt (min, max) {
        min = Math.ceil(min)
        max = Math.floor(max)
        return Math.floor(Math.random() * (max - min + 1)) + min
      },
      getRandom () {
        this.randomBackground = list_background[this.getRandomInt(0,3)]
        console.log(`url("${this.prueba}")`)
      },
      formatDate (date) {
        if (!date) {
          return null
        }

        const [year, month, day] = date.split('-')
        return `${month}/${day}/${year}`
      },
      parseDate (date) {
        if (!date) {
          return null
        }

        const [day, month, year] = date.split('/')
        return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`
      },
      buscarViajes () {
        this.$router.push('/resultado_busqueda') 
      }      
    },   
    created () {
      this.getRandom()      
      this.styleSearch["background-image"] = `url("./static/img/${this.randomBackground}")`
    },
    mounted:function () {
      HTTP.get('places')
      .then(response => {
        for (var i = 0; i < response.data.length; i++) {
          this.resultado_lugares.push(response.data[i].city+', '+response.data[i].country)
        }
      })
      .catch(e => {
        this.errors.push(e)
      })       
    }
  }

</script>


