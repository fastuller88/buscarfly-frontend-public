<template>
  <v-container grid-list-md style='max-width:1000px;'>
    <v-layout row wrap justify-space-between>
        <v-flex xs12>
          <v-card flat style='background-color:rgba(245,245,245,1)' class='pa-2 elevation-0'>
            <v-layout>
          <v-flex xs4>
              <el-autocomplete
                popper-class="my-autocomplete"
                placeholder="Desde: Ciudad O Lugar"      
                v-model="seleccionado_lugar_desde"
                :fetch-suggestions="querySearch"
                :trigger-on-focus="false"
                @select="handleSelect"
                size='small'
                style="width:100%"
              ></el-autocomplete>         
          </v-flex>
          <v-flex xs4>
              <el-autocomplete
                v-model="seleccionado_lugar_hasta"
                 placeholder="Hasta: Ciudad O Lugar"  
                :fetch-suggestions="querySearch"
                :trigger-on-focus="false"
                @select="handleSelect"
                size='small'
                style="width:100%"
              ></el-autocomplete>   
          </v-flex>   
          <v-flex xs3>
              <el-date-picker
                v-model="dateSalida"
              size='small'
                type="date"
                style='width:100%'
                placeholder="Pick a day"
                format="dddd dd MMM"
                value-format="dd-MM-yyyy"      
                :picker-options="pickerOptionsSalida"    
                >
              </el-date-picker>
          </v-flex>       
          <v-flex xs3>
              <el-date-picker
                v-model="dateVuelta"
              size='small'
                type="date"
                style='width:100%'
                placeholder="Pick a day"
                format="dddd dd MMM"
                value-format="dd-MM-yyyy"  
                :picker-options="pickerOptionsVuelta"  
                @focus="fechaSalidaFocus"  
                >
              </el-date-picker>
          </v-flex> 
                    <v-flex xs2>
                      <v-menu
                        offset-y
                        :close-on-content-click="false"
                        :nudge-width="200"
                        style="width:100%"
                      >
                         <v-btn 
                            block
                            small
                            slot="activator"
                            dark
                              class="mt-0 mb-0 elevation-0"
                              style="height:30px; border:1px solid #dcdfe6; background-color:#fff"
                          >
                            <v-icon color='gris' >person</v-icon><span class='ml-2 gris--text body-2'>{{numeroPasajeros}}</span>
                          </v-btn> 
                          <v-card>
                          <v-card-title primary-title class="subheading highlighted layout justify-center">
                            Pasajeros             
                          </v-card-title>  
                          <v-divider></v-divider>                              
                            <v-list>
                              <v-list-tile>
                                <v-list-tile-title>Adultos</v-list-tile-title>
                                <v-list-tile-action>
                                  <el-input-number v-model="numeroPasajeros" controls-position="right"  
                                  :min="1" :max="4"></el-input-number>
                                </v-list-tile-action>
                                
                              </v-list-tile>
                            </v-list>
                          </v-card>
                       </v-menu>                             
                    </v-flex>  
                      <v-flex xs2>
                        <v-menu
                          offset-y
                          :close-on-content-click="false"
                          :nudge-width="200"
                          style="width:100%"
                        >
                        <v-btn 
                          block
                          small
                          slot="activator"
                          color="texto-opciones-filtros" 
                          dark
              
                          class="mt-0 mb-0 elevation-0"
                          style="height:30px; border:1px solid #dcdfe6; background-color:#fff"
                        >
                          <AmanecerIcon v-bind:fill-color="isManana ? '#666666' : '#eaeaea'" v-bind:style="[styleSelectMomentoActivo]"/>
                          <SunIcon  v-bind:fill-color="isTarde ? '#666666' : '#eaeaea'" v-bind:style="[styleSelectMomentoActivo]" /> 
                          <NocheIcon  v-bind:fill-color="isNoche ? '#666666' : '#eaeaea'" v-bind:style="[styleSelectMomentoActivo]" /> 
                        </v-btn> 
                            <v-card>
                            <v-card-title primary-title class="subheading highlighted layout justify-center">
                              Momento del día             
                            </v-card-title>  
                            <v-divider></v-divider>                              
                              <v-list>
                                <v-list-tile>
                                  <AmanecerIcon  fillColor="#666"  style="height: 24px; width: 24px" /> 
                                  <v-list-tile-title> 
                                    <v-list-tile-title>Mañana</v-list-tile-title>
                                  </v-list-tile-title>
                                  <v-list-tile-action>
                                    <el-switch v-model="isManana"></el-switch>
                                  </v-list-tile-action>
                                </v-list-tile>
                                <v-list-tile>
                                  <SunIcon  fillColor="#666"  style="height: 24px; width: 24px" /> 
                                  <v-list-tile-title>Tarde</v-list-tile-title>
                                  <v-list-tile-action>
                                    <el-switch v-model="isTarde"></el-switch>
                                  </v-list-tile-action>
                                </v-list-tile>      
                                <v-list-tile>
                                  <NocheIcon  fillColor="#666"  style="height: 24px; width: 24px" /> 
                                  <v-list-tile-title>Noche</v-list-tile-title>
                                  <v-list-tile-action>
                                    <el-switch v-model="isNoche"></el-switch>
                                  </v-list-tile-action>
                                </v-list-tile>                                                                
                              </v-list>
                            </v-card>
                         </v-menu>                            
                     
                      </v-flex>                                       
          <v-flex xs3>
            <el-button @click="buscar" style='width:100%;' type="primary" class='body-2 pa-2' size='small' >Buscar</el-button>
          </v-flex>                 
              </v-layout>
          </v-card>
        </v-flex>
    </v-layout>
      <v-layout  row wrap >
        <v-flex d-flex xs6 style='max-width:25%'>
          <v-card flat class='section-gray-dark '>
      <div id='map' class='map'> </div>
             <v-container>
              <v-layout column>         
                <v-flex xs12>
                  <span class="texto-titulos-filtros body-2">ESTACIONES</span>                
                </v-flex>
                <v-flex xs12>
                  <span class="texto-subtitulos-filtros subheading">{{seleccionado_lugar_desde}}</span>                 
                </v-flex>       
                <v-flex>
                  <el-checkbox>Terminal</el-checkbox><br/>       
                  <el-checkbox >Otro</el-checkbox>            
                </v-flex> 
                <v-flex xs12>
                  <span class="texto-subtitulos-filtros subheading">{{seleccionado_lugar_hasta}}</span>
                </v-flex>  
                <v-flex>
                  <el-checkbox>Terminal</el-checkbox><br/>                
                </v-flex>                 
                <v-divider class='mt-3'></v-divider>
                <v-flex xs12 class='pt-3'>
                  <span class="texto-titulos-filtros body-2">CAMBIOS</span>
                </v-flex>    
                <v-flex>
                  <el-checkbox>Directo</el-checkbox><br/>      
                  <el-checkbox >1 Cambio</el-checkbox><br/>  
                  <el-checkbox >2+ Cambios </el-checkbox><br/>          
                </v-flex>   
                <v-divider class='mt-3'></v-divider>
                <v-flex xs12 class='pt-3'>
                  <span class="texto-titulos-filtros body-2">TIEMPOS</span>
                </v-flex> 
                <v-flex xs12>
                  <span class="texto-subtitulos-filtros subheading">Salida - {{origen}}</span>                  
                </v-flex>
                <v-flex xs12>
            <el-slider
              v-model="value8"
              range
              :show-tooltip="false"
              >
            </el-slider>                
                </v-flex>               
                
                <v-flex xs12>
                  <span class="texto-subtitulos-filtros subheading">Llegada - {{destino}}</span>                  
                </v-flex>                                                                                                  
              </v-layout>
            </v-container>
          </v-card>
        </v-flex>
        <v-flex xs6 style='max-width:75%' class="mt-0 pt-0">
        <v-layout column>
          <v-flex xs12 class="pt-0">
            <v-layout row 
              align-center
            >
              <v-flex xs12 class="pt-0">
                <v-card class="pa-2 elevation-0 card-resultado">
              <div class="mb-3">
                <span class="ml-1 texto-opaco">Ordenar</span><br/>
                <el-radio-group fill="#67C23A" text-color="#ffffff" v-model="tabPosition">
                  <el-radio-button label="barato">Más barato</el-radio-button>
                  <el-radio-button label="rapido">Más rápido</el-radio-button>
                  <el-radio-button label="hora">Hora de salida</el-radio-button>
                </el-radio-group>
              </div>                  
                  <v-card-actions>
                  <v-layout 
                    align-center
                    row wrap

                  >
                  <v-flex xs12 lg12 class="text-xs-center">
                    <span class="texto-opaco">Resumen</span>
                  </v-flex>
                   <v-flex xs1 class="text-xs-center ">
                     <v-icon size="20px" color="primary">directions_bus</v-icon> 
                   </v-flex>
                   <v-flex xs1>
                     <span class="ml-2 texto-opaco">$8.00</span>  
                   </v-flex>                                  
                  <v-flex xs9>
                    <el-progress  :stroke-width="18" :percentage="70" status="genial"></el-progress>
                    
                  </v-flex>
                   <v-flex xs1 class="text-xs-left" style="margin-left:-30px">
                     <span class="texto-opaco">4h:20</span> 
                   </v-flex>    

                   <v-flex xs1 class="text-xs-center">
                     <v-icon size="20px" color="primary">directions_car</v-icon> 
                   </v-flex>
                   <v-flex xs1>
                     <span class="ml-2 texto-opaco">$8.00</span>  
                   </v-flex>            
                  <v-flex xs9>
                    <el-progress :stroke-width="18" :percentage="80" status="genial"></el-progress>
                  </v-flex>
                   <v-flex xs1 class="text-xs-left" style="margin-left:-30px">
                     <span class="texto-opaco">4h:20</span> 
                   </v-flex>    
                
                </v-layout>
                  </v-card-actions>

                </v-card>

              </v-flex>
            </v-layout>
          </v-flex> 
          <v-flex xs12>
          <el-tabs type="border-card" class="section-gray-dark">
       
            <el-tab-pane label="bus">
              <span slot="label"><v-icon size="30px" class="ml-5 mr-5" color="verde">directions_bus</v-icon>
              </span>
              <horarios 
              :adultos="numeroPasajeros"
              :horarios="horarios"></horarios>
            </el-tab-pane>
            <el-tab-pane label="micro">
            <span slot="label"><v-icon size="30px" class="ml-5 mr-5" color="verde">directions_car</v-icon></span>
            </el-tab-pane>
            <el-tab-pane label="plane" :disabled="true">
              <span slot="label"><v-icon size="30px"   class="ml-5 mr-5" color="texto-subtitulos-filtros">airplanemode_active</v-icon></span>
            </el-tab-pane>    
          </el-tabs>       
        </v-flex> 
      </v-layout>   
        </v-flex>       
      </v-layout>
  </v-container>
</template>

<script>
  import axios from 'axios';
  import { HTTP } from '../app.config';
  import Horarios from './Horarios'
  import BusIcon from "vue-material-design-icons/bus-school.vue"    
  import AmanecerIcon from "vue-material-design-icons/weather-sunset-up.vue"
  import SunIcon from "vue-material-design-icons/weather-sunny.vue"
  import NocheIcon from "vue-material-design-icons/weather-night.vue"   
    import moment from 'moment' 
import Vue from 'vue'

var mapSimple
var myLayer

Object.defineProperty(Vue.prototype, '$bus', {
    get() {
        return this.$root.bus;
    }
});

Vue.com

  export default {    
    components: {
      'horarios': Horarios,
       BusIcon,
      AmanecerIcon,
      SunIcon,
      NocheIcon
       
    },
    props: ["lugar_salida", "lugar_llegada"],
      data () {
        return {  
        horarios: [],
          resultado_lugares:[],           
          latlon_lug_destino:null,
          latlon_lug_salida:null,
          tabPosition : 'hora', 
          value8: null,           
        origen: null,
        destino: null,
        dateSalida: null,
        dateVuelta: null,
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
            seleccionado_lugar_desde: this.$route.params.lugar_desde,
            seleccionado_lugar_hasta: this.$route.params.lugar_hasta,
            seleccionado_lugar_desde_enviar: null,
            seleccionado_pais_desde_enviar: null,
            seleccionado_lugar_hasta_enviar: null,
            seleccionado_pais_hasta_enviar: null,
            lugares_desde: [],
            lugares_hasta: [],  
            search_desde: null,
            search_hasta: null, 
            numeroPasajeros: 1,  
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
       buscar (){

        this.seleccionado_lugar_desde_enviar = (this.seleccionado_lugar_desde.split(",")[0]).trim()
      this.seleccionado_lugar_hasta_enviar = (this.seleccionado_lugar_hasta.split(",")[0]).trim() 

      this.agregarGeoemtriasMapa().then(function(respuesta){

         var salida = (respuesta[0].tipo_lugar == "Terminal") ? respuesta[0].lugar_origen : respuesta[0].ciudad_origen
         var destino = (respuesta[1].tipo_lugar == "Terminal") ? respuesta[1].lugar_origen : respuesta[1].ciudad_origen

         console.log( respuesta[0])
    
        HTTP.get(`companies/trayectos/${salida}/${destino}`)
        .then(response => {
          this.horarios = response.data
          for (var i = 0; i < this.horarios.length; i++){
              //mostrarDetalles
              this.horarios[i].isVisibleDetalles = false
              this.horarios[i].indice = i
          }
                
        })
        .catch(e => {
          console.log(e)
        })

      });


          

 
       },
  
        mapInitialized(map) {

        },
      querySearch (queryString, cb) {
        var lugares = this.resultado_lugares;
            var results = queryString ? lugares.filter(this.createFilter(queryString)) : lugares;   
            cb(results);  
      },   
      querySelectionsHasta (v) {
        this.lugares_hasta = this.resultado_lugares.filter(e => {
            return (e || '').toLowerCase().indexOf((v || '').toLowerCase()) > -1
      })

      },
      handleSelect(item) {
        
      },
      createFilter(queryString) {
        return (lugar) => {
            return (lugar.value.toLowerCase().indexOf(queryString.toLowerCase()) === 0);
        };
      },                      
      fechaSalidaFocus(date){

      },
      agregarGeoemtriasMapa(){

        var respuesta = []

        const promise = new Promise(
        (resolve, reject) => {

            HTTP.get(`places/${this.seleccionado_lugar_desde_enviar}/${this.seleccionado_pais_desde_enviar}`)
            .then(response => {

               respuesta.push(response.data);
               this.latlon_lug_salida = response.data.coordenates

              HTTP.get(`places/${this.seleccionado_lugar_hasta_enviar}/${this.seleccionado_pais_hasta_enviar}`)
              .then(response => {
                 respuesta.push(response.data);
                 this.latlon_lug_destino = response.data.coordenates

              var geojson = [

                {
                  type: 'Feature',
                  geometry: {
                    type: 'LineString',
                    coordinates: [[this.latlon_lug_salida.longitud, this.latlon_lug_salida.latitud],
                            [this.latlon_lug_destino.longitud, this.latlon_lug_destino.latitud]
                            ]
                  },
                   "properties": {
                      "stroke": "#fd9426",
                      "stroke-opacity": 1,
                      "stroke-width": 3
                    }             

                },      
                {
                  type: 'Feature',
                  geometry: {
                    type: 'Point',
                    coordinates: [this.latlon_lug_salida.longitud, this.latlon_lug_salida.latitud]
                  },
                  properties: {
                    'marker-color': '#fd9426',
                    'marker-size': 'small',
                    'marker-symbol': 'bus'
                  }
                },
                {
                  type: 'Feature',
                  geometry: {
                    type: 'Point',
                    coordinates: [this.latlon_lug_destino.longitud, this.latlon_lug_destino.latitud]
                  },
                  properties: {
                    'marker-color': '#fd9426',
                    'marker-size': 'small',
                    'marker-symbol': 'marker'
                  }
                }
              ];


              if(myLayer)
                myLayer.clearLayers()
              myLayer = L.mapbox.featureLayer().setGeoJSON(geojson).addTo(mapSimple);

                  var coordinates = geojson[0].geometry.coordinates;

                  var bounds = coordinates.reduce(function(bounds, coord) {
                      return bounds.extend(coord);
                  }, new mapboxgl.LngLatBounds(coordinates[0], coordinates[0]));

               mapSimple.fitBounds([[
                bounds._ne
                ], [
              bounds._sw
                ]]);
                      mapSimple.setZoom(mapSimple.getZoom() - 0.1)

                      resolve(respuesta);                
                
              })
              .catch(e => {
               console.log(e)
              })               
              
            })
            .catch(e => {
             console.log(e)
            })                  

        });
        return promise
    }


    },
    mounted () {
         mapSimple = L.mapbox.map('map', 'mapbox.streets').setView([-3.59631906530246,-80.0611484075581], 14);
         mapSimple.scrollWheelZoom.disable();
     this.buscar();
       
    },
    created (){
      L.mapbox.accessToken = 'EXAMPLE_MAPBOX_TOKEN_NOT_VALID';

      this.seleccionado_lugar_desde = this.$route.params.lugar_desde
      this.seleccionado_lugar_hasta = this.$route.params.lugar_destino
      this.seleccionado_lugar_desde_enviar = (this.seleccionado_lugar_desde.split(",")[0]).trim()
      this.seleccionado_lugar_hasta_enviar = (this.seleccionado_lugar_hasta.split(",")[0]).trim()       

      this.seleccionado_pais_desde_enviar = (this.seleccionado_lugar_desde.split(",")[1]).trim()
      this.seleccionado_pais_hasta_enviar = (this.seleccionado_lugar_hasta.split(",")[1]).trim()    

      this.dateSalida = this.$route.params.fecha_salida
      this.numeroPasajeros = this.$route.params.adultos
      this.isManana = (this.$route.params.ismanana === "true")
      this.isTarde = (this.$route.params.istarde === "true")
      this.isNoche = (this.$route.params.isnoche === "true")
      if(this.$route.params.isvuelta==="true")
        this.dateVuelta = this.$route.params.fecha_vuelta


          HTTP.get('places')
          .then(response => {
            for (var i = 0; i < response.data.length; i++) {
              var newLugar = {value:response.data[i].lugar+', '+response.data[i].country, lugar:response.data[i].lugar+', '+response.data[i].country}
                  this.resultado_lugares.push(newLugar)
            }
          })
          .catch(e => {
            console.log(e)
          }) 





    }
  }
</script>

<style>
  .section-gray-dark{
    background-color : #f8f8f8;
    background-image : linear-gradient(#fff, #f7f7f7);
    border : 1px solid #d3d3d3;
    box-shadow: 0 -85px 50px rgba(0,0,0,0.025);   
  }
  .texto-subtitulos-filtros{
    display: block;
    color: #596981;
    line-height: 1.4;
    text-align: left;
    margin-top: 10px;
  } 
  .texto-titulos-filtros{
    color: #333;
    margin-top: 10px;

  }
  .texto-opciones-filtros{
    color: #9B9FA2;
    margin-top: 10px;
  } 
  
  #map {
    width: 100%;
    height: 230px;
  } 
  .icono-transporte{
    height: 40px;
    width:  40px;
  }
  
  .mat-icon svg {
    height: 30px ! important;
    width: 30px;
  } 
  .el-autocomplete-suggestion li{
    font-family: 'Roboto', sans-serif !important;
    font-size: 14px !important;
    font-weight: 500;
  }
  .el-autocomplete-suggestion {
    width: 250px !important;
  }
  .el-picker-panel__body-wrapper{
    font-family: 'Roboto', sans-serif !important;
    font-size: 14px !important;
    font-weight: 500;   
  }
   .texto-opaco{
    color:rgba(0,0,0,0.1)
   }  
   .card-resultado{
    border-style: solid;
    border-width: 1px;
    border-color: rgba(0,0,0,.2) !Important;
    border-radius: 5px;
   }   

</style>
