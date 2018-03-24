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
                <v-form v-model="valid" ref="form" lazy-validation>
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
                          item-text="nombre"
                          :items="lugares_desde"
                          v-model="seleccionado_lugar_desde"
                          label="Desde: Ciudad O Lugar"
                          autocomplete
                          max-height="155"
                          no-data-text="Sin resultados"
                          append-icon=""
                          dense
                          solo
                          :search-input.sync="search_desde"
                          :rules="[rules.required]"

                        ></v-select>
                      </v-flex>
                      <v-flex xs12 sm12 md6 lg6 class="mt-2 mb-2 pl-2 pr-2"> 
                        <v-select
                          item-text="nombre"
                          :items="lugares_hasta"
                          v-model="seleccionado_lugar_hasta"
                          label="Hasta: Ciudad O Lugar"
                          no-data-text="Sin resultados"
                          append-icon=""
                          max-height="155"
                          dense
                          solo
                          autocomplete
                          single-line
                          :search-input.sync="search_hasta"
                          :rules="[rules.required]"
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
                              
                            >
                              <v-text-field
                                readonly
                                slot="activator"
                                label="Salida"
                                solo
                                class="elevation-0"
                                v-model="dateSalidaFormatted"
                                prepend-icon="event"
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
                            >
                              <v-text-field
                                readonly
                                slot="activator"
                                label="Vuelta"
                                solo
                                class="elevation-0"
                                v-model="dateVueltaFormatted"
                                prepend-icon="event"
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
                        >
                          <v-text-field
                            readonly
                            slot="activator"
                            label="Salida"
                            solo
                            class="elevation-0"
                            v-model="dateSalidaFormatted"
                            prepend-icon="event"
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

                      <v-flex xs12 sm12 md6 lg6 class="mt-1 pr-2">
                        <v-layout row>
                          <v-flex xs3 mr-2>
                            <v-menu
                              offset-y
                              :close-on-content-click="false"
                              :nudge-width="200"
                            >
                               <v-btn 
                                  style="width:30px" 
                                  large
                                  slot="activator"
                                  color="gris2" 
                                  dark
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

                          <v-flex xs3 mr-3>
                            <v-menu
                              offset-y
                              style="width:50%"
                              :close-on-content-click="false"
                              :nudge-width="200"
                            >
                            <v-btn 
                              large
                              class='body-1'
                              style="width:30px" 
                              slot="activator"
                              color="gris2" 
                              dark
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
                      </v-flex>                      
                      <v-flex>
                      </v-flex>                            
                    </v-layout>
                  </v-container>
                </v-form>
              </v-card>
          </v-flex>
      </v-layout>   
    </div>
  </section>
  <section class='sub-header' style="z-index:1">
    <v-container class="pb-0 " grid-list-lg style="max-width:70%">
    <v-layout row wrap class="pt-4">  
        <v-flex xs12 lg4 md4 sm4>
          <v-card class="elevation-0 transparent">
            <v-card-title primary-title class="pt-0 layout justify-center">
              <div class="text-ico-head title text-xs-center">
                <v-icon medium class="text-ico-head">weekend</v-icon> Cómodo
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
  <section class="my-5 pb-2">    
    <v-container fluid grid-list-xl style="max-width:85%">
      <v-layout row wrap justify-center>    
        <v-flex xs12>
           <p class="text-xs-left mb-3 color-texto-titulos display-1 highlighted">Destinos destacados</p>
        </v-flex>
        <v-flex xs12 lg4 xl4 sm6>
        <v-card flat>
          <v-card-media
            class="white--text"
            height="200px"
            src="./static/img/cuenca2.jpg"
          >
            <v-container fill-height fluid>
              <v-layout fill-height>
              </v-layout>
            </v-container>
          </v-card-media>
          <v-card-title>
            <div>
              <span class="headline">Cuenca</span><br>
              <span class="grey--text">Cuenca, Azuay, Ecuador</span><br>
              <span>Patrimonio mundial de la UNESCO</span><br>
            </div>
          </v-card-title>          
        </v-card>
      </v-flex>
      <v-flex xs12 lg4 xl4 sm6>
        <v-card flat>
          <v-card-media
            class="white--text"
            height="200px"
            src="./static/img/quito4.jpg"
          >
            <v-container fill-height fluid>
              <v-layout fill-height>
              </v-layout>
            </v-container>
          </v-card-media>
          <v-card-title>
            <div>
              <span class="headline">Quito</span><br>
              <span class="grey--text">Quito, Pichincha, Ecuador</span><br>
              <span>Mitad del mundo</span><br>
            </div>
          </v-card-title>          
        </v-card>
      </v-flex>
      <v-flex xs12 lg4 xl4 sm6>
      <v-card flat>
        <v-card-media
          class="white--text"
          height="200px"
          src="./static/img/guayaquil2.jpg"
        >
          <v-container fill-height fluid>
            <v-layout fill-height>
            </v-layout>
          </v-container>
        </v-card-media>
        <v-card-title>
          <div>
            <span class="headline">Guayaquil</span><br>
            <span class="grey--text">Guayaquil, Guayas, Ecuador</span><br>
            <span>Perla del pacífico</span><br>
          </div>
        </v-card-title>        
      </v-card>
    </v-flex>  
      <v-flex xs12 lg4 xl4 sm6>
      <v-card flat>
        <v-card-media
          class="white--text"
          height="200px"
          src="./static/img/gualaquiza.jpg"
        >
          <v-container fill-height fluid>
          </v-container>
        </v-card-media>
        <v-card-title>
          <div>
            <span class="headline">Gualaquiza</span><br>  
            <span class="grey--text">Gualaquiza, Morona Santiago, Ecuador</span><br>
            <span>Paraíso amazónico</span><br>
          </div>
        </v-card-title>        
      </v-card>
    </v-flex> 
      <v-flex xs12 lg4 xl4 sm6>
      <v-card flat>
        <v-card-media
          class="white--text"
          height="200px"
          src="./static/img/montanita.jpg"
        >
        </v-card-media>
        <v-card-title>
          <div>
            <span class="headline">Montañita</span><br>
            <span class="grey--text">Montañita, Manabí, Ecuador</span><br>
            <span>Surf mundial</span><br>
          </div>
        </v-card-title>        
      </v-card>
    </v-flex>   
      <v-flex xs12 lg4 xl4 sm6>
      <v-card flat>
        <v-card-media
          class="white--text"
          height="200px"
          src="./static/img/ingapirca.jpg"
        >
          <v-container fill-height fluid>
            <v-layout fill-height>
            </v-layout>
          </v-container>
        </v-card-media>
        <v-card-title>
          <div>
            <span class="headline">Ingapirca</span><br>
            <span class="grey--text">Ingapirca, Cañar, Ecuador</span><br>
            <span>Ruinas</span><br>
          </div>
        </v-card-title>        
      </v-card>
    </v-flex>     
      <v-flex xs12 lg4 xl4 sm6>
      <v-card flat>
        <v-card-media
          class="white--text"
          height="200px"
          src="./static/img/banos2.jpg"
        >
          <v-container fill-height fluid>
            <v-layout fill-height>
            </v-layout>
          </v-container>
        </v-card-media>
        <v-card-title>
          <div>
            <span class="headline">Baños</span><br>
            <span class="grey--text">Baños, Ambato, Ecuador</span><br>
            <span>Deportes extremos</span><br>
          </div>
        </v-card-title>        
      </v-card>
    </v-flex>           
        <v-flex xs12 lg4 xl4 sm6>
      <v-card flat>
        <v-card-media
          class="white--text"
          height="200px"
          src="./static/img/otavalo.jpg"
        >
          <v-container fill-height fluid>
            <v-layout fill-height>
            </v-layout>
          </v-container>
        </v-card-media>
        <v-card-title>
          <div>
            <span class="headline">Otavalo</span><br>
            <span class="grey--text">Otavalo, Pichincha, Ecuador</span><br>
            <span>Mercado artesanal</span><br>
          </div>
        </v-card-title>        
      </v-card>
    </v-flex>    
           <v-flex xs12 lg4 xl4 sm6>
      <v-card flat>
        <v-card-media
          class="white--text"
          height="200px"
          src="./static/img/loja.jpg"
        >
          <v-container fill-height fluid>
            <v-layout fill-height>
            </v-layout>
          </v-container>
        </v-card-media>
        <v-card-title>
          <div>
            <span class="headline">Loja</span><br>
            <span class="grey--text">Loja, Loja, Ecuador</span><br>
            <span>Ciudad colonial</span><br>
          </div>
        </v-card-title>        
      </v-card>
    </v-flex>                   
    </v-layout>
  </v-container>         
  </section>  
  <section class="pt-5 pb-5 section-purple-dark">
    <v-container class='pt-5 pb-5' grid-list-gl style="max-width:70%">
      <v-layout row wrap justify-center>
        <v-flex xs12 sm12 md12>
          <p class="text-xs-center mt-4 white--text display-1">¿Por qué LomoDeBoa?</p>
          <p class="white--text text-xs-center   blockquote">
              Hoy en día es posible recorrer Ecuador de cabo a rabo, pero no siempre es fácil y accesible, especialmente cuando venimos de un país extranjero. Desde LomoDeBoa queremos hacer que puedas viajar por Ecuador de la manera más cómoda, fácil y rápida.
          </p>
        </v-flex>           
      </v-layout>
    </v-container>
  </section>        
 <section class="my-5 pb-2">    
    <v-container fluid grid-list-xl style="max-width:85%">
      <v-layout row wrap justify-center>    
        <v-flex xs12>
           <p class="text-xs-left mb-3 color-texto-titulos display-1 highlighted">Eventos destacados</p>
        </v-flex>
        <v-flex xs12 lg4 xl4 sm6>
        <v-card flat>
          <v-card-media
            class="white--text"
            height="200px"
            src="./static/img/diablada.jpg"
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
        <v-flex xs12 lg4 xl4 sm6>
        <v-card flat>
          <v-card-media
            class="white--text"
            height="200px"
            src="./static/img/mama_negra.jpg"
          >
          </v-card-media>
          <v-card-title>
            <div>
              <span class="headline">Mama negra</span><br>
              <span class="grey--text">Latacunga</span><br>
              <span>Fiesta tradicional del 1 al 6 de enero</span><br>
            </div>
          </v-card-title>          
        </v-card>
      </v-flex>     
        <v-flex xs12 lg4 xl4 sm6>
        <v-card flat>
          <v-card-media
            class="white--text"
            height="200px"
            src="./static/img/corpus.jpg"
          >
          </v-card-media>
          <v-card-title>
            <div>
              <span class="headline">Corpus Cristi</span><br>
              <span class="grey--text">Cuenca</span><br>
              <span>Fiesta tradicional del 1 al 6 de enero</span><br>
            </div>
          </v-card-title>          
        </v-card>
      </v-flex>            
    </v-layout>
  </v-container>         
  </section>   
  <section class="pt-5 pb-5 color-caja-infocom">
    <v-container class='pt-5 pb-5' grid-list-gl style="max-width:70%; min-height:600px">
      <v-layout row wrap justify-center>
        <v-flex xs12 sm12 md12>
          <p class="text-xs-center mt-4 white--text display-1 highlighted">¿Quieres tu empresa de transporte en este sitio?</p>
          <p class="white--text text-xs-center blockquote">
              Hoy en día es posible recorrer Ecuador de cabo a rabo, pero no siempre es fácil y accesible, especialmente cuando venimos de un país extranjero. Desde LomoDeBoa queremos hacer que puedas viajar por Ecuador de la manera más cómoda, fácil y rápida.
          </p>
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
   


  var list_background = ['background1.jpg', 'background4.jpg','background6.jpg','background10.jpg']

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
        seleccionado_lugar_desde: [],
        seleccionado_lugar_hasta: [],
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
          return (e.nombre || '').toLowerCase().indexOf((v || '').toLowerCase()) > -1
        })
      },   
      querySelectionsHasta (v) {
        this.lugares_hasta = this.resultado_lugares.filter(e => {
          return (e.nombre || '').toLowerCase().indexOf((v || '').toLowerCase()) > -1
        })
        
      },     
      customFilter (item, queryText, itemText) {
          const hasValue = val => val != null ? val : ''
          const text = hasValue(item.nombre)
          const query = hasValue(queryText)
          return text.toString()
            .toLowerCase()
            .indexOf(query.toString().toLowerCase()) > -1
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
          localStorage.setItem('seleccionado_lugar_desde', this.seleccionado_lugar_desde.nombre)
          localStorage.setItem('seleccionado_lugar_hasta', this.seleccionado_lugar_hasta.nombre)

          this.$router.push(`/search/origen/${this.seleccionado_lugar_desde}/destino/${this.seleccionado_lugar_hasta}/fsalida/${this.dateSalida}/isvuelta/${this.isVuelta}/fvuelta/${this.dateVuelta}/adultos/${this.numeroPasajeros}/manana/${this.isManana}/tarde/${this.isTarde}/noche/${this.isNoche}`)           
        }

      },
      functionEvents (date) {
        return(date > this.dateSalida && date <this.dateVuelta)
      }            
    },   
    created () {
      this.getRandom()      
      this.styleSearch["background-image"] = `url("./static/img/${this.randomBackground}")`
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
          var new_location = {"nombre": `${response.data[i].lugar}, ${response.data[i].country}`}
          this.resultado_lugares.push(new_location)
        }

      
      if(localStorage.getItem('seleccionado_lugar_desde')){

        
        this.querySelectionsDesde(localStorage.getItem('seleccionado_lugar_desde'))
        
        this.seleccionado_lugar_desde.push({"nombre": localStorage.getItem('seleccionado_lugar_desde')})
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


