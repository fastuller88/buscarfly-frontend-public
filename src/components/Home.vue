<template>
 <div id="home">
  <section>
    <div id="fondo" v-bind:style="[styleSearch]">
      <v-layout
        justify-center
        row wrap        
        class="pt-5">
          <v-flex xs12 hidden-md-and-up style="margin-top:-10px; margin-bottom:-95px">
            <div class="headline white--text text-xs-center highlighted mt-5 pt-1 pb-0 pl-2 pr-2">{{ $t('Explorador de horarios de transporte', { locale: 'en' }) }}</div>                               
          </v-flex> 

          <v-flex xs12 sm12 lg4 md4 xl4 mt-5 pa-3 pl-4 pr-4> 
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
          </v-flex>
          <v-flex xs12 sm6 lg7 md8 xl8 hidden-sm-and-down mt-5 pt-5 pl-2>
            <div class="display-2 white--text text-xs-center highlighted mt-5 pt-3">{{ $t('Explorador de horarios de transporte', { locale: 'en' }) }}</div>                  
            <div class="headline white--text mt-1 text-xs-center highlighted">La mejor forma de planificar tu viaje</div>                
          </v-flex>  
          <v-flex xs12 lg1></v-flex>            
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
                <v-icon large class="text-ico-head">weekend</v-icon> Cómodo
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
  <section class="my-3 pb-2">    
    <v-container fluid grid-list-xl style="max-width:95%">
      <v-layout row wrap justify-center>    
        <v-flex xs12>
           <p class="text-xs-left mb-3 color-texto-titulos display-1 highlighted">Destinos destacados</p>
        </v-flex>
        <v-flex xs12 lg xl3 sm6>
        <v-card flat>
          <v-card-media
            class="white--text"
            height="200px"
            :src="ulrCiudades +'/cuenca2.jpg'"
          >
            <v-container fill-height fluid>
              <v-layout fill-height>
              </v-layout>
            </v-container>
          </v-card-media>
          <v-card-title>
            <div>
              <span class="headline">Cuenca</span><br>
            </div>
          </v-card-title>          
        </v-card>
      </v-flex>

      <v-flex xs12 lg3 xl3 sm6>
      <v-card flat>
        <v-card-media
          class="white--text"
          height="200px"
          :src="ulrCiudades +'/guayaquil2.jpg'"
        >
          <v-container fill-height fluid>
            <v-layout fill-height>
            </v-layout>
          </v-container>
        </v-card-media>
        <v-card-title>
          <div>
            <span class="headline">Guayaquil</span><br>
          </div>
        </v-card-title>        
      </v-card>
    </v-flex>  
      <v-flex xs12 lg3 xl3 sm6>
      <v-card flat>
        <v-card-media
          class="white--text"
          height="200px"
          :src="ulrCiudades +'/banos2.jpg'"
        >
          <v-container fill-height fluid>
            <v-layout fill-height>
            </v-layout>
          </v-container>
        </v-card-media>
        <v-card-title>
          <div>
            <span class="headline">Baños</span><br>
          </div>
        </v-card-title>        
      </v-card>
    </v-flex>      
      <v-flex xs12 lg6 xl3 sm6>
        <v-card flat>
          <v-card-media
            class="white--text"
            height="200px"
            :src="ulrCiudades +'/quito4.jpg'"
          >
            <v-container fill-height fluid>
              <v-layout fill-height>
              </v-layout>
            </v-container>
          </v-card-media>
          <v-card-title>
            <div>
              <span class="headline">Quito</span><br>
            </div>
          </v-card-title>          
        </v-card>
      </v-flex>    
      <v-flex xs12 lg6 xl3 sm6>
      <v-card flat>
        <v-card-media
          class="white--text"
          height="200px"
          :src="ulrCiudades +'/montanita.jpg'"
        >
        </v-card-media>
        <v-card-title>
          <div>
            <span class="headline">Montañita</span><br>
          </div>
        </v-card-title>        
      </v-card>
    </v-flex>   
      <v-flex xs12 lg3 xl3 sm6>
      <v-card flat>
        <v-card-media
          class="white--text"
          height="200px"
          :src="ulrCiudades +'/ingapirca.jpg'"
        >
          <v-container fill-height fluid>
            <v-layout fill-height>
            </v-layout>
          </v-container>
        </v-card-media>
        <v-card-title>
          <div>
            <span class="headline">Ingapirca</span><br>
          </div>
        </v-card-title>        
      </v-card>
    </v-flex>     
    <v-flex xs12 lg3 xl3 sm6>
      <v-card flat>
        <v-card-media
          class="white--text"
          height="200px"
          :src="ulrCiudades +'/otavalo.jpg'"
        >
          <v-container fill-height fluid>
            <v-layout fill-height>
            </v-layout>
          </v-container>
        </v-card-media>
        <v-card-title>
          <div>
            <span class="headline">Otavalo</span><br>
          </div>
        </v-card-title>        
      </v-card>
    </v-flex>    
           <v-flex xs12 lg3 xl4 sm6>
      <v-card flat>
        <v-card-media
          class="white--text"
          height="200px"
          :src="ulrCiudades +'/loja.jpg'"
        >
          <v-container fill-height fluid>
            <v-layout fill-height>
            </v-layout>
          </v-container>
        </v-card-media>
        <v-card-title>
          <div>
            <span class="headline">Loja</span><br>
          </div>
        </v-card-title>        
      </v-card>
    </v-flex>     
      <v-flex xs12 lg3 xl3 sm6>
      <v-card flat>
        <v-card-media
          class="white--text"
          height="200px"
          :src="ulrCiudades +'/gualaquiza.jpg'"
        >
          <v-container fill-height fluid>
          </v-container>
        </v-card-media>
        <v-card-title>
          <div>
            <span class="headline">Gualaquiza</span><br>  
          </div>
        </v-card-title>        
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
    <v-container fluid grid-list-xl style="max-width:95%" >
      <v-layout row wrap justify-center>    
        <v-flex xs12>
           <p class="text-xs-left mb-3 color-texto-titulos display-1 highlighted">Eventos destacados</p>
        </v-flex>
        <v-flex xs12 lg4 xl4 sm6>
        <v-card flat>
          <v-card-media
            class="white--text"
            height="200px"
            :src="urlFiestas+'diablada.jpg'"
          >
          </v-card-media>
          <v-card-title>
            <div>
              <span class="headline">Diablada de Píllaro</span><br>
              <span class="grey--text">Píllaro</span><br>
              <span>Fiesta tradicional del 1 al 6 de enero</span><br>
            </div>
          </v-card-title>          
        </v-card>
      </v-flex>                                
      </v-layout>
    </v-container>         
  </section>   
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
  <section class='pt-5 pb-5 section-gray-dark'>
    <v-container grid-list-gl>
      <v-layout row wrap justify-center>
        <v-flex xs12 sm12 md12>
          <p class="text-xs-center mt-4 secondary--text headline highlighted">Contactos</p>
        </v-flex>     
        <v-flex xs12 sm12 md12>
          <p class="secondary--text text-xs-center headline">
            smtp-user@example.invalid<br/>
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
    background-color: rgba(0,0,0,0.8);
   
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
  }
  .color-texto-titulos{
    color:#484848;
  }
  .ico-gray{
    color: 666666;
  } 
</style>

<script>
  import axios from 'axios';
  import { HTTP } from '../app.config';
  import { APIENDPOINT } from '../app.config';
  import AmanecerIcon from "vue-material-design-icons/weather-sunset-up.vue"
  import SunIcon from "vue-material-design-icons/weather-sunny.vue"
  import NocheIcon from "vue-material-design-icons/weather-night.vue"
  import moment from 'moment'
   


  var list_background = ['background4.jpg','background10.jpg','background2.jpg',
  'background12.jpg','background13.jpg','background14.jpg','background15.jpg']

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
        valid: false,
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
        minDate:'2018-02-20',   
        minDateVuelta: '',
        lenguaje:'es', 
        diasRangoInicial: 7,
        numeroPasajeros: 1,
        isManana: true,
        isTarde: true,
        isNoche: true,
        numeroMomentoDia:3,
        ulrCiudades: './static/img/img_ciudades/',
        urlFiestas: './static/img/img_fiestas/',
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
        this.randomBackground = list_background[this.getRandomInt(0,6)]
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
    created () {
      this.getRandom()      
      this.styleSearch["background-image"] = `url("./static/img/background/${this.randomBackground}")`
    },
    mounted:function () {
      this.styleSearch["height"] = window.innerHeight + 'px';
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


