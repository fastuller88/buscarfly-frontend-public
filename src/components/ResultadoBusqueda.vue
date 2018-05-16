<template>
<!-- 	<v-container grid-list-md v-bind:style='[styleContainerSearch]'> -->
		<v-container grid-list-md  class="container-xl">
		<!-- ********************* version phone******************** -->	
  	<div class="primary pa-3 mb-3 hidden-md-and-up" style="margin-left:-8px; margin-right:-8px">
  	<v-flex xs12 hidden-md-and-up>
 			<span class="white--text mr-2 subheading negrita">{{seleccionado_lugar_desde}}</span>
 			<v-icon color="white">trending_flat</v-icon>
 			<span class="white--text ml-2 subheading negrita">{{seleccionado_lugar_hasta}}</span>
  	</v-flex>	 	
  	<v-flex xs12 hidden-md-and-up style="margin-top:-4px">
 			<span class="white--text mr-2 body-1">{{dateSalida}}</span>
  	</v-flex>	 
  	</div>			
		<v-layout row wrap v-resize="onResize">
				<!-- ********************* version web******************** -->
		  	<v-flex xs12 sm12 hidden-sm-and-down>
		 			<span class="negro--text mr-2 headline">{{seleccionado_lugar_desde}}</span>
		 			<v-icon color="negro">trending_flat</v-icon>
		 			<span class="negro--text ml-2 headline">{{seleccionado_lugar_hasta}}</span>
		  	</v-flex>	
		  	<!-- ********************* version phone******************** -->			  		  	  	
	      <v-flex xs12 hidden-xs-only>
	        <v-card flat style='background-color:rgba(245,245,245,1)' class='pa-2 elevation-0'>
	        <v-layout row wrap>
						<v-flex xs12 sm3 md3 lg2>
						    <el-autocomplete
						      popper-class="my-autocomplete"
						      placeholder="Desde: Ciudad O Lugar"	     
						      v-model="seleccionado_lugar_desde"
						      :fetch-suggestions="querySearch"
						      :trigger-on-focus="false"
						      @select="handleSelect"
						      size='large'
						      style="width:100%"
						    ></el-autocomplete>					
						</v-flex>
						<v-flex xs12 sm3 md3 lg2>
	   		 				<el-autocomplete
						      v-model="seleccionado_lugar_hasta"
						       placeholder="Hasta: Ciudad O Lugar"	
						      :fetch-suggestions="querySearch"
						      :trigger-on-focus="false"
						      @select="handleSelect"

						      style="width:100%"
						    ></el-autocomplete>		
						</v-flex>		
						<v-flex xs12 sm3 md2 lg2>
						    <el-date-picker
						      v-model="dateSalida"
						      type="date"
						      style='width:100%'
						      placeholder="Salida"
						      format="dddd dd MMM"
						      value-format="dd-MM-yyyy"      
						      :picker-options="pickerOptionsSalida"    
						      >
						    </el-date-picker>
						</v-flex>				
						<v-flex xs12 sm3 md2 lg2>
						    <el-date-picker
						      v-model="dateVuelta"
						      type="date"
						      style='width:100%'
						      placeholder="Vuelta"
						      format="dddd dd MMM"
						      value-format="dd-MM-yyyy"  
						      :picker-options="pickerOptionsVuelta"  
						      @focus="fechaSalidaFocus"  
						      >
						    </el-date-picker>
						</v-flex>	
            <v-flex xs6 sm3 md2 lg1>
              <v-menu
                offset-y
                :close-on-content-click="false"
                :nudge-width="200"
                style="width:100%"
              >
                 <v-btn 
                    block
                    slot="activator"
                    dark
                  	  class="mt-0 mb-0 elevation-0"
                  	  style="height:40px; border:1px solid #dcdfe6; background-color:#fff"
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
              <v-flex xs6 sm3 md3 lg1>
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
                  style="height:40px; border:1px solid #dcdfe6; background-color:#fff"
                >
                  <AmanecerIcon  v-bind:fill-color="isManana ? '#666666' : '#eaeaea'" v-bind:style="[styleSelectMomentoActivo]"/>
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
                          <AmanecerIcon  fillColor="#666"  style="height: 24px; width: 44px" /> 
                          <v-list-tile-title> 
                            <v-list-tile-title>Mañana</v-list-tile-title>
                          </v-list-tile-title>
                          <v-list-tile-action>
                            <el-switch v-model="isManana"></el-switch>
                          </v-list-tile-action>
                        </v-list-tile>
                        <v-list-tile>
                          <SunIcon  fillColor="#666"  style="height: 24px; width: 44px" /> 
                          <v-list-tile-title>Tarde</v-list-tile-title>
                          <v-list-tile-action>
                            <el-switch v-model="isTarde"></el-switch>
                          </v-list-tile-action>
                        </v-list-tile>      
                        <v-list-tile>
                          <NocheIcon  fillColor="#666"  style="height: 24px; width: 44px" /> 
                          <v-list-tile-title>Noche</v-list-tile-title>
                          <v-list-tile-action>
                            <el-switch v-model="isNoche"></el-switch>
                          </v-list-tile-action>
                        </v-list-tile>                                                                
                      </v-list>
                    </v-card>
                 </v-menu>                            
              </v-flex>  	                  									
							<v-flex xs12 sm6 md3 lg2 text-xs-center>
								<el-button @click="buscar" style='width:90%; height:38px' type="danger" class='body-2 pa-2'>Buscar</el-button>
							</v-flex>									
	          	</v-layout>
	        </v-card>
	      </v-flex>
		</v-layout>
	    <v-layout  row wrap >
	      <v-flex xs3 hidden-sm-and-down>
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
	                <span class="texto-titulos-filtros body-2">HORA DE SALIDA</span>
	              </v-flex>	
	              <v-flex xs12>
	                <span class="texto-subtitulos-filtros subheading">Salida - {{seleccionado_lugar_desde}}</span>	                
	              </v-flex>
	              <v-flex xs12>
				    <el-slider
				      v-model="value8"
				      range
				      :show-tooltip="false"
				      >
				    </el-slider>                
	              </v-flex>	  

	              <v-divider class='mt-3'></v-divider>
	              <v-flex xs12 class='pt-3'>
	                <span class="texto-titulos-filtros body-2">EMPRESAS</span>
	              </v-flex>	
	              <v-flex>
	              	<el-checkbox>Alianza</el-checkbox><br/>	     
	              	<el-checkbox >Turismo</el-checkbox>	         	
	              </v-flex> 	          	              		               	                                       	                     
	            </v-layout>
	          </v-container>
	        </v-card>
	      </v-flex>
	      <v-flex xs12 sm12 md9 class="mt-0 pt-0">
	     	<v-layout column>
			  	<v-flex xs12 class="pt-0" v-if="false">
			  		<v-layout row 
			        align-center
			  		>
			  			<v-flex xs12 class="pt-0" hidden-xs-only>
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
				  <el-tabs :type="valorWidth == '100%' ? '' : 'border-card'" class="section-gray-dark-schedule">
			 
				  	<el-tab-pane label="bus">
  						
<span  slot="label" class="icon ml-5 mr-5 texto-subtitulos-filtros--text material-icons">
<svg  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" id="Capa_1" x="0px" y="0px" viewBox="0 0 45.437 45.437" style="enable-background:new 0 0 45.437 45.437;" xml:space="preserve" width="25px" height="25px">
	<path d="M41.403,11.11c-0.371-3.627-0.962-6.451-1.897-7.561c-3.855-4.564-30.859-4.898-33.925,0   c-0.75,1.2-1.276,4.014-1.629,7.567c-1.139,0.134-2.026,1.093-2.026,2.267v4.443c0,0.988,0.626,1.821,1.5,2.146   c-0.207,6.998-0.039,14.299,0.271,17.93c0,2.803,1.883,2.338,1.883,2.338h1.765v3.026c0,1.2,1.237,2.171,2.761,2.171   c1.526,0,2.763-0.971,2.763-2.171V40.24h20.534v3.026c0,1.2,1.236,2.171,2.762,2.171c1.524,0,2.761-0.971,2.761-2.171V40.24h0.58   c0,0,2.216,0.304,2.358-1.016c0-3.621,0.228-11.646,0.04-19.221c0.929-0.291,1.607-1.147,1.607-2.177v-4.443   C43.512,12.181,42.582,11.206,41.403,11.11z M12.176,4.2h20.735v3.137H12.176V4.2z M12.472,36.667c-1.628,0-2.947-1.32-2.947-2.948   c0-1.627,1.319-2.946,2.947-2.946s2.948,1.319,2.948,2.946C15.42,35.347,14.101,36.667,12.472,36.667z M32.8,36.667   c-1.627,0-2.949-1.32-2.949-2.948c0-1.627,1.321-2.946,2.949-2.946s2.947,1.319,2.947,2.946   C35.748,35.347,34.428,36.667,32.8,36.667z M36.547,23.767H8.54V9.077h28.007V23.767z" fill="#666666"/>
</svg>

				    	<!-- <span slot="label"><v-icon size="30px" class="ml-5 mr-5" color="verde">directions_bus</v-icon> -->
				    	</span>
				   		<ScheduleGroup 
					   		:adultos="numeroPasajeros"
					   		:horarios="horariosBus"
					   		:fechaSalida="$route.params.fecha_salida"
					   		>				   			
				   		</ScheduleGroup>
				    </el-tab-pane>
				  	<el-tab-pane label="micro">
						<span slot="label">
							<!-- <v-icon size="30px" class="ml-5 mr-5" color="verde">directions_car</v-icon> -->
							<v-icon size="30px" class="ml-5 mr-5" color="gris">directions_bus</v-icon>
						</span>
				   		<ScheduleGroup 
				   		:adultos="numeroPasajeros"
				   		:horarios="horariosMicroBus">
				   	
				   		</ScheduleGroup>						
				    </el-tab-pane>
				  	<el-tab-pane label="plane" :disabled="true">
				    	<span slot="label" class="icon ml-5 mr-5 texto-subtitulos-filtros--text material-icons">
				    		<!-- <v-icon size="30px"   class="ml-5 mr-5" color="texto-subtitulos-filtros">airplanemode_active</v-icon> -->

<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" id="Capa_1" x="0px" y="0px" width="25px" height="25px" viewBox="0 0 400.156 400.155" style="enable-background:new 0 0 400.156 400.155;" xml:space="preserve">
	<path d="M396.31,49.545c6.088-18.271,4.949-32.354-3.432-42.255c-9.897-8.376-23.983-9.514-42.258-3.434   c-18.273,6.091-34.643,16.368-49.111,30.833l-45.679,45.683L65.973,34.978c-3.046-0.953-5.901-0.192-8.564,2.282L20.862,73.805   c-2.091,2.096-2.95,4.665-2.568,7.71c0.571,3.049,2.19,5.33,4.854,6.854l145.038,79.656l-73.948,73.948L38.85,226.845   c-0.38-0.192-1.139-0.288-2.282-0.288c-2.666,0-4.853,0.855-6.567,2.57L2.594,256.819c-1.903,2.279-2.758,4.66-2.568,7.132   c0.378,3.045,1.615,5.235,3.711,6.57l71.946,53.957l53.959,71.944c1.714,2.098,3.999,3.329,6.854,3.716h0.571   c2.666,0,4.853-0.855,6.567-2.566l27.406-27.404c2.474-2.669,3.236-5.619,2.286-8.854l-15.133-55.388l73.947-73.953L311.8,377.019   c1.14,2.475,3.138,3.997,5.995,4.569c0.568,0.191,1.235,0.284,1.999,0.284c2.279,0,4.09-0.572,5.421-1.712l36.552-27.407   c3.23-2.663,4.373-5.801,3.426-9.418l-45.68-198.711l45.967-45.965C379.942,84.188,390.219,67.816,396.31,49.545z" fill="#666666"/>			    			
</svg>
				    		
				    	</span>
				    </el-tab-pane>		


				  	<el-tab-pane label="car" :disabled="true">
						<span slot="label">
							<!-- <v-icon size="30px" class="ml-5 mr-5" color="verde">directions_car</v-icon> -->
							<v-icon size="30px" class="ml-5 mr-5" color="gris">directions_car</v-icon>
						</span>
				
				    </el-tab-pane>

				  </el-tabs>       
				</v-flex> 
			</v-layout>  	
	      </v-flex>	      
	    </v-layout>   

  <v-layout row justify-center>
    <v-dialog v-model="dialog" persistent max-width="600">
        <v-card flat class="pa-2">
	        <v-layout row wrap align-center justify-center>
	        	<v-flex xs12 sm3 d-flex align-content-center>
	        		<v-icon color="gray" size="140px">access_time</v-icon>
	        	</v-flex>
	        	<v-flex xs12 sm9 class="text-xs-center px-5 mt-2">
	        			<span class="title-dialog">Tiempo de espera agotado</span><br/><br/>
                <span class="subheading negrita grey--text">Lo sentimos, el tiempo de espera ha terminado. Es posible que algunos horarios de los resultados ya no estén disponibles.</span>
	        	</v-flex>	
	        	<v-flex hidden-xs-only xs12 sm3 class="text-xs-center">
	        	</v-flex>			        	
	        	<v-flex xs12 sm4 text-xs-center mt-2>
	        			<a href="/" class="body-2">Ir al inicio</a>
	        	</v-flex>		  
	        	<v-flex xs12 sm5 text-xs-center px-5>
	        			<v-btn block  @click="$router.go()"   color="buscar white--text mt-3">Volver a buscar</v-btn>
	        	</v-flex>	        	      			        	
	        </v-layout>              	
        </v-card>
    </v-dialog>
  </v-layout>		

    <v-layout row justify-center>
    <v-dialog v-model="dialogFechas" persistent max-width="600">
        <v-card flat class="pa-2">
	        <v-layout row wrap align-center justify-center>
	        	<v-flex xs12 sm3 d-flex align-content-center>
	        		<v-icon color="gray" size="140px">access_time</v-icon>
	        	</v-flex>
	        	<v-flex xs12 sm9 class="text-xs-center px-5 mt-2">
	        			<span class="title-dialog">Búsqueda caducada</span><br/><br/>
                <span class="subheading negrita grey--text">Lo sentimos, esta búsqueda ha caducado. A click en Volver al inicio y realice una nueva búsqueda.</span>
	        	</v-flex>	
	        	<v-flex hidden-xs-only xs12 sm3 class="text-xs-center">
	        	</v-flex>			        	
  
	        	<v-flex xs12 sm5 text-xs-center px-5>
	        			<v-btn block  @click="$router.replace('/')"   color="buscar white--text mt-3">Volver al inicio</v-btn>
	        	</v-flex>	        	      			        	
	        </v-layout>              	
        </v-card>
    </v-dialog>
  </v-layout>	     
	</v-container>

</template>

<script>
  require('../../static/css/style.css')
	import axios from 'axios';
	import { HTTP, MBOX_ACC_TOKEN } from '../app.config';
	import ScheduleGroup from './schedule/ScheduleGroup'
	import ScheduleCard from './schedule/ScheduleCard'
 	import BusIcon from "vue-material-design-icons/bus-school.vue"  	
	import AmanecerIcon from "../../static/img/icons/weather-sunset-up.vue"
	import SunIcon from "../../static/img/icons/weather-sunny.vue"
	import NocheIcon from "../../static/img/icons/weather-night.vue" 	
  import moment from 'moment'	
	import Vue from 'vue'
	import VueTimers from 'vue-timers/mixin'

	var mapSimple
	var myLayer

	export default {    
		components: {
			// 'horarios': Horarios,
			ScheduleGroup,
			BusIcon,
			AmanecerIcon,
			SunIcon,
			NocheIcon,
			ScheduleCard,
			mixins: [VueTimers]
			 
		},
		props: ["lugar_salida", "lugar_llegada"],
	    data () {
	    	return {  
	    	valorWidth: "80%",
	    	contadorMin:0,
	    	dialog: false,
	    	dialogFechas: false,
				horarios: [],
				horariosMicroBus: [],
				horariosBus: [],
     			resultado_lugares:[],		    		
	    		latlon_lug_destino:null,
	    		latlon_lug_salida:null,
	    		tabPosition : 'hora',	
	    		value8: null,	    	 		
				origen: null,
				destino: null,
				dateSalida: null,
				dateVuelta: null,
		        styleIcon: {
		          "color": '#007D83',
		          "height": '40px', 
		          "width": '40px'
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
        		styleContainerSearch: {'max-width':'88%'},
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
	      },
	      valorWidth (val) {
	      	console.log("val")
	      	this.styleContainerSearch = {"max-width": val}
	      }    
	    }, 		
		methods: {	
      onResize () {
	      var widthWindows = window.innerWidth;
       	if(widthWindows > 1196) this.valorWidth = "80%"
       	else if(widthWindows <= 1196 && widthWindows > 780) this.valorWidth = "95%"
       	else if(widthWindows <= 780 && widthWindows > 400) this.valorWidth = "98%"
       	else if (widthWindows <= 400) this.valorWidth = "100%"
      },			
		   buscar (){
					this.seleccionado_lugar_desde_enviar = (this.seleccionado_lugar_desde.split(",")[0]).trim()
					this.seleccionado_lugar_hasta_enviar = (this.seleccionado_lugar_hasta.split(",")[0]).trim()				   	
						HTTP.get(`companies/trayectos/${this.seleccionado_lugar_desde_enviar}/${this.seleccionado_lugar_hasta_enviar}`)
						.then(response => {
							this.horarios = response.data
							for (var i = 0; i < this.horarios.length; i++){
									//mostrarDetalles
									this.horarios[i].isVisibleDetalles = false
									this.horarios[i].indice = i
							}

							 var vm = this
							 this.horariosMicroBus = []
							 this.horariosBus = []
						     
						     this.horarios.forEach(function(h) {
						      	if(h.tipo === 'Microbus'){
						      		vm.horariosMicroBus.push(h)
						      	}
						      	else if (h.tipo === 'Bus'){
						      		vm.horariosBus.push(h)

						      	}

				
						      });   

							 this.agregarGeoemtriasMapa()		
						})
						.catch(e => {
							console.log(e)
						})
		 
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

			      HTTP.get(`places/${this.seleccionado_lugar_desde_enviar}/${this.seleccionado_pais_desde_enviar}`)
			      .then(response => {
			         this.latlon_lug_salida = response.data.coordenates

				      HTTP.get(`places/${this.seleccionado_lugar_hasta_enviar}/${this.seleccionado_pais_hasta_enviar}`)
				      .then(response => {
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


					        // Pass the first coordinates in the LineString to `lngLatBounds` &
					        // wrap each coordinate pair in `extend` to include them in the bounds
					        // result. A variation of this technique could be applied to zooming
					        // to the bounds of multiple Points or Polygon geomteries - it just
					        // requires wrapping all the coordinates with the extend method.
					        var bounds = coordinates.reduce(function(bounds, coord) {
					            return bounds.extend(coord);
					        }, new mapboxgl.LngLatBounds(coordinates[0], coordinates[0]));

						   mapSimple.fitBounds([[
								bounds._ne
						    ], [
							bounds._sw
						    ]]);
			                mapSimple.setZoom(mapSimple.getZoom() - 0.1)				         
				        
				      })
				      .catch(e => {
				       console.log(e)
				      })    	         
			        
			      })
			      .catch(e => {
			       console.log(e)
			      })    	    				
			},
	    log () {

	      this.contadorMin+=1
	      console.log(this.contadorMin)
	      if(this.contadorMin==15) this.dialog = true
	    }				
		},
		mounted () {
         mapSimple = L.mapbox.map('map', 'mapbox.streets').setView([-3.59631906530246,-80.0611484075581], 14);
         mapSimple.scrollWheelZoom.disable();
		 	this.buscar();
	     
		},
		created (){

			// this.dateSalida = "2018-04-22"

	    // It looks OK for the first look
	    // But imagine that you have more than one timer
	    this.$options.interval = setInterval(this.log, 60000)
	    // Ok? What about check if timer works?
	    // And it's not reactive so you should create data option
	    console.log(this.$options.interval !== null)  
	    // Still ok? So what about reusable timers?
	    // New method for that? Rly?  			

			window.scrollTo(0, 0);
			L.mapbox.accessToken = MBOX_ACC_TOKEN;

			this.seleccionado_lugar_desde = this.$route.params.lugar_desde
			this.seleccionado_lugar_hasta = this.$route.params.lugar_destino
			this.seleccionado_lugar_desde_enviar = (this.seleccionado_lugar_desde.split(",")[0]).trim()
			this.seleccionado_lugar_hasta_enviar = (this.seleccionado_lugar_hasta.split(",")[0]).trim()				

			this.seleccionado_pais_desde_enviar = (this.seleccionado_lugar_desde.split(",")[1]).trim()
			this.seleccionado_pais_hasta_enviar = (this.seleccionado_lugar_hasta.split(",")[1]).trim()		


			//esto es muy extrano, hay que agregar un dia para que coicida con la fecha
			this.dateSalida = moment(this.$route.params.fecha_salida).add(1,"day").format("YYYY-MM-DD")
			this.numeroPasajeros = this.$route.params.adultos
			this.isManana = (this.$route.params.ismanana === "true")
			this.isTarde = (this.$route.params.istarde === "true")
			this.isNoche = (this.$route.params.isnoche === "true")

			const ahora = moment().format("YYYY-MM-DD")
			if(this.$route.params.fecha_salida < ahora)
				this.$router.replace("/timeout")

			if(this.$route.params.isvuelta==="true")
				this.dateVuelta = moment(this.$route.params.fecha_vuelta).add(1,"day").format("YYYY-MM-DD")
      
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





		},
	  beforeDestroy () {
	    clearInterval(this.$options.interval)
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

	.section-gray-dark-schedule{
		background-color : transparent;
/*		background-image : linear-gradient(#fff, #f7f7f7);*/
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
	 	color:rgba(0,0,0,0.6) ! important
	 }	
	 .card-resultado{
	 	border-style: solid;
	 	border-width: 1px;
	 	border-color: rgba(0,0,0,.2) ! important;
	 	border-radius: 5px;
	 }	
  .title-dialog {
    font-size: 25px;
    line-height: 24px;
    font-weight: ;
    color: #484848;
    font-weight: 600 !important;
    font-family: Circular,-apple-system,BlinkMacSystemFont,Roboto,Helvetica Neue,sans-serif !important;
    text-align: left;
  }   	  

</style>
