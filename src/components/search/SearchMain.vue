<template>
  <v-card style="background-color:white; margin:auto"  class="ml-2 pa-1 mt-5">
    <v-form v-model="valid" ref="form" lazy-validation>
      <v-container fluid grid-list-xs>
        <v-layout pa-2 row wrap justify-space-between>
          <v-flex xs12  class="mb-2">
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
          <v-flex xs12 sm12 md12 lg12 class="mt-2">
            <v-select
              item-text="city"
              :items="lugares_desde"
              v-model="seleccionado_lugar_desde"
              label="Desde: Ciudad O Lugar"
              autocomplete
              max-height="155"
              no-data-text="Sin resultados"
              append-icon=""
              dense
              :search-input.sync="search_desde"
              :rules="[rules.required]"
            ></v-select>
          </v-flex>
          <v-flex xs12 sm12 md12 lg12> 
            <v-select
              item-text="city"
              :items="lugares_hasta"
              v-model="seleccionado_lugar_hasta"
              label="Hasta: Ciudad O Lugar"
              no-data-text="Sin resultados"
              append-icon=""
              max-height="155"
              dense
              autocomplete
       
              :search-input.sync="search_hasta"
              :rules="[rules.required]"
            ></v-select>
          </v-flex>   
          <v-flex xs12 sm12 md12 lg12 v-if="isVuelta"> 
           <v-layout row >           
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
                  
                >
                  <v-text-field
                    readonly
                    slot="activator"
                    label="Salida"
                    class="elevation-0"
                    v-model="dateSalidaFormatted"
                    append-icon="event"
                  ></v-text-field>
                  <v-date-picker 
                    :min="minDate"
                    v-model="dateSalida" 
                    locale="es"
                    @input="dateSalidaFormatted = formatDate($event)" 
                    no-title 
                    scrollable 
                    actions

                    >
                  </v-date-picker>
                </v-menu>  
              </v-flex>
             <v-flex xs6 ml-1>                              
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
                >
                  <v-text-field
                    readonly
                    slot="activator"
                    label="Vuelta"
                    class="elevation-0"
                    v-model="dateVueltaFormatted"
                    append-icon="event"
                  ></v-text-field>
                  <v-date-picker 
                    :min="minDateVuelta"
                    v-model="dateVuelta" 
                    locale="es"
                    @input="dateVueltaFormatted = formatDate($event)" 
                    no-title 
                    scrollable 
                    :show-current="minDateVuelta"
                    :events="functionEvents"
                    event-color="primary"
                    actions>
                  </v-date-picker>
                </v-menu>  
              </v-flex>                        
            </v-layout>                          
          </v-flex>
          <v-flex xs12 sm12 md12 lg12 v-if="!isVuelta">                  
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
            >
              <v-text-field
                readonly
                slot="activator"
                label="Salida"
                class="elevation-0"
                v-model="dateSalidaFormatted"
                append-icon="event"
              ></v-text-field>
              <v-date-picker 
                :min="minDate"
                v-model="dateSalida" 
                locale="es"
                @input="dateSalidaFormatted = formatDate($event)" 
                no-title 
                scrollable 
                actions>
              </v-date-picker>
            </v-menu>  
          </v-flex>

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
              <v-flex xs6 class="pl-1">
                <v-menu
                  offset-y
                  :close-on-content-click="false"
                  :nudge-width="200"
                  style="width:100%"
                >
                <v-btn 
                  large
                  class='body-1'
                  slot="activator"
                  color="white" 
                  dark
                  block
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
      </v-container>
    </v-form>
  </v-card>	
</template>

<script>
  import axios from 'axios';
  import { HTTP, APIENDPOINT } from '../../app.config';
  import AmanecerIcon from "vue-material-design-icons/weather-sunset-up.vue"
  import SunIcon from "vue-material-design-icons/weather-sunny.vue"
  import NocheIcon from "vue-material-design-icons/weather-night.vue"
  import moment from 'moment'
 

  var list_background = ['background4.jpg','background10.jpg','background2.jpg',
  'background12.jpg','background13.jpg','background14.jpg','background15.jpg', 'background20.jpg', 'background21.jpg']

  export default {  
    components: {
      AmanecerIcon,
      SunIcon,
      NocheIcon
    },  
    props: ['origen', 'destino', 'fechaSalida'],   
    data () { 	
      return {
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
        resultado_lugares:[],
        isVuelta: false,
        minDate:'2018-02-20',   
        minDateVuelta: '',
        lenguaje:'es', 
        diasRangoInicial: 7,
        numeroPasajeros: 1,
        isManana: true,
        isTarde: true,
        isNoche: true,
        numeroMomentoDia:3,
        rules: {
          required: (value) => !!value || 'Requerido'                     
        },
        styleSelect: {
          "color": 'gray',
          "background-color": 'transparent',
          "border" : "1px solid white",
        },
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
      }
    },
    watch: {
      search_desde (val) {
        val && this.querySelectionsDesde(val)
      },
      search_hasta (val) {
        val && this.querySelectionsHasta(val)
      },
      origen (val){
        this.querySelectionsDesde(val)
        this.seleccionado_lugar_desde = val
      },
      destino (val){
        this.querySelectionsHasta(val)
        this.seleccionado_lugar_hasta = val
      },
      fechaSalida(val){
        this.dateSalida = this.minDate = moment(val, "DD-MM-YYYY").format('YYYY-MM-DD');
        this.dateVuelta = moment(val, "DD-MM-YYYY").add(this.diasRangoInicial,"days").format('YYYY-MM-DD');   
        this.minDateVuelta = moment(val, "DD-MM-YYYY").format('YYYY-MM-DD');
        this.dateSalidaFormatted = moment(val, "DD-MM-YYYY").format('ddd D MMM');
        this.dateVueltaFormatted = moment(val, "DD-MM-YYYY").add(this.diasRangoInicial,"days").format('ddd D MMM');           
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
        this.randomBackground = list_background[this.getRandomInt(0,8)]
      },
      formatDate (date) {
        if (!date) {
          return null
        }
        //para cambiar la fecha minima del regreso cuando cambia la del salida
        if(this.dateSalida > this.dateVuelta){
          this.dateVuelta = moment(date).add(this.diasRangoInicial,"days").format('YYYY-MM-DD');   
          this.dateVueltaFormatted = moment(date).add(this.diasRangoInicial,"days").format('ddd D MMM');
        }
        
        this.minDateVuelta = moment(this.dateSalida).format('YYYY-MM-DD');
        return moment(date).format('ddd D MMM');
      },
      buscarViajes () {
        if (this.$refs.form.validate()) {
          localStorage.setItem('seleccionado_lugar_desde', this.seleccionado_lugar_desde)
          localStorage.setItem('seleccionado_lugar_hasta', this.seleccionado_lugar_hasta)

          this.$router.push(`/search/origen/${this.seleccionado_lugar_desde}/destino/${this.seleccionado_lugar_hasta}/fsalida/${this.dateSalida}/isvuelta/${this.isVuelta}/fvuelta/${this.dateVuelta}/adultos/${this.numeroPasajeros}/manana/${this.isManana}/tarde/${this.isTarde}/noche/${this.isNoche}`)     
    
        }

      },
      functionEvents (date) {
        return(date > this.dateSalida && date <this.dateVuelta)
      }            
    },   
    mounted:function () {
      moment.locale(this.lenguaje);
      this.dateSalida = this.minDate = moment().format('YYYY-MM-DD');
      this.dateVuelta = moment().add(this.diasRangoInicial,"days").format('YYYY-MM-DD');
      this.minDateVuelta = moment().format('YYYY-MM-DD');
      this.dateSalidaFormatted = moment().format('ddd D MMM');
      this.dateVueltaFormatted = moment().add(this.diasRangoInicial,"days").format('ddd D MMM');
      HTTP.get('places')
      .then(response => {
        for (var i = 0; i < response.data.length; i++) {
          this.resultado_lugares.push(response.data[i].lugar+', '+response.data[i].country)
        }

      
      if(localStorage.getItem('seleccionado_lugar_desde')){
        this.querySelectionsDesde(localStorage.getItem('seleccionado_lugar_desde'))
        this.seleccionado_lugar_desde = localStorage.getItem('seleccionado_lugar_desde')
      } 
              
      if(localStorage.getItem('seleccionado_lugar_hasta')){
        this.querySelectionsHasta(localStorage.getItem('seleccionado_lugar_hata'))
        this.seleccionado_lugar_hasta = localStorage.getItem('seleccionado_lugar_hasta')            
      } 
        
      })
      .catch(e => {
       console.log(e)
      })       
    }
  }

</script>


<style scoped>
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
  .input-group--select__autocomplete
  {
    background-color:rgba(0,0,0,.5) !important;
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
  }
  .color-texto-titulos{
    color:#484848;
  }
  .ico-gray{
    color: 666666;
  } 
</style>
