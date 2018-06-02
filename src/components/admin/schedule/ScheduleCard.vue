<template>
	<div id="horarios" style="width:100%"> 
		  <v-layout column>
		    <v-flex xs12>
		      	<v-card flat hover class="white card-resultado px-2 pb-2">
		        	<v-card-title>
			          <v-layout 
		                justify-center
		                align-center
		                row
		                wrap
			          >		
				          	
										<!-- ********************** version web ******************** -->
				          	<v-flex xs12 class="text-xs-left mt-1" style="margin-bottom:-20px;" hidden-xs-only>
						         <v-layout 
					                row
					                wrap
						         >
					            	<v-flex xs2 >
					            		<span class="subheading  caja-nombres-ciudad negrita">{{ horario.hora_salida }}</span>
					            	</v-flex>	
						            <v-flex xs2></v-flex>					            			            	
					            	<v-flex xs2>
					            		<span class="subheading">{{ horario.hora_llegada }}</span>
					            	</v-flex>				            	
					            	<v-flex xs1 class="text-xs-center texto-opaco">
					            		<span class="body-2">{{horario.duracion}}</span>
					            	</v-flex>
					            	<v-flex xs5 class="text-xs-right">

				            		<span class="caption mr-1">Precio a pagar por {{adultos}}</span>
				            		<v-icon size="20px">person</v-icon>
					            	<span class="body-1 ml-2 mr-1">$</span>
					            	<span class="headline">{{ $n(horario.precio * adultos, 'currency') }}</span>					            		
					            	</v-flex>				            	
						      	</v-layout>
				            </v-flex>	

										<!-- ********************** version phone ******************** -->
				          	<v-flex xs12 class="text-xs-left" style="margin-bottom:-20px;" hidden-sm-and-up>
						         <v-layout 
					                row
					                wrap
						         >
					            	<v-flex xs3 text-xs-left>
					            		<span class="title caja-nombres-ciudad">{{ horario.hora_salida }}</span>
					            	</v-flex>	
						            <v-flex xs2 text-xs-left>
						            	<v-icon small color="grey">directions_bus</v-icon>
						            </v-flex>					            			            	
					            	<v-flex xs3 text-xs-left>
					            		<span class="title">{{ horario.hora_llegada }}</span>
					            	</v-flex>				            	
					            	<v-flex xs1 class="text-xs-right">
					            	</v-flex>
					            	<v-flex xs3 class="text-xs-right">
					            		<span class="title verde--text">{{ $n(horario.precio * adultos, 'currency') }}</span>
					            	</v-flex>				            	
						      	</v-layout>
				            </v-flex>	

				            <!-- ********************** version web ******************** -->			
				          	<v-flex xs12 class="text-xs-left mt-3" style="margin-bottom:-10px;" hidden-xs-only>
						         <v-layout 
					                row
					                wrap
						         >
					            	<v-flex xs2>
					            		<span class="body-1">{{horario.ciudad_origen }}</span><br/>
					            		<span v-if="horario.ciudad_origen != horario.lugar_origen"  class="caption gris--text">{{horario.lugar_origen }}</span>
					            	</v-flex>	
					            	<v-flex xs2>
					            		<v-icon color="grey">trending_flat</v-icon>
					            	</v-flex>						            		
					            	<v-flex xs2>
					            		<span class="body-1">{{horario.ciudad_destino }}</span><br/>
					            		<span v-if="horario.ciudad_destino != horario.lugar_destino" class="caption gris--text">{{horario.lugar_destino }}</span>
					            	</v-flex>
					            	<v-flex xs4>
					            		
					            	</v-flex>
			            		<v-flex xs12>
			            			<span class="caption gris--text">Ruta: {{horario.trayecto}}</span>
			            		</v-flex>		 					            	
				            						            								            				        
						      	</v-layout>
				            </v-flex>	


				            <!-- ********************** version phone ******************** -->			
				          	<v-flex xs12 class="text-xs-left mt-3" style="margin-bottom:-10px;" hidden-sm-and-up>
						         <v-layout 
					                row
					                wrap
						         >
					            	<v-flex xs3>
					            		<span class="body-1">{{ horario.lugar_origen  === 'Ciudad' ? horario.ciudad_origen : horario.lugar_origen }}</span>
					            	</v-flex>	
					            	<v-flex xs2>
					            	</v-flex>						            		
					            	<v-flex xs2>
					            		<span class="body-1">{{ horario.lugar_destino === 'Ciudad' ? horario.ciudad_destino : horario.lugar_destino }}</span>
					            	</v-flex>
					            	<v-flex xs2>
					            	</v-flex>
					            	<v-flex xs2>
					            	</v-flex>		
					            	<v-flex xs5 text-xs-left>
				            			<img v-show="horario.logo" height="22px" style="max-width:80px" :src="url+horario.logo"></img>	
				            			<span v-show="!horario.logo" class="negrita caption gris--text mb-0">{{ horario.cooperativa }}</span>
					            	</v-flex>			
					            	<v-flex xs7 text-xs-left>
				            			<span class="body-2">{{horario.duracion}}</span>
					            	</v-flex>							            					            					            						            								            				        
						      	</v-layout>
				            </v-flex>					            


		 		       	</v-layout>
				    </v-card-title>
			        <v-card-actions class="hidden-xs-only">
		            	<v-flex xs12 class="ml-2 mr-2">
					         <v-layout 
				                justify-center
				                align-center
				                row
					         >		            		
			            		<v-flex xs12 class="grey lighten-3 text-xs-center mr-1">
			            			<span class="caption">{{ horario.hora_salida }}</span>
			            			<v-icon class="ml-3 mr-3" size="15px" color="primary">directions_bus</v-icon>
			            			<span class="caption">{{ horario.hora_llegada }}</span>
			            		</v-flex>		           		
		            		</v-layout>
		            	</v-flex>	
			         	<v-spacer></v-spacer>
			         	<v-btn outline small color="primary" @click="reservar">Vender</v-btn>					
			        </v-card-actions>				    			    
				</v-card>				
			</v-flex>	    	    	    	       	
		  </v-layout>	  
	</div>
</template>

<script>
  import Vue from 'vue'
  import axios from 'axios';
  import { HTTP, URLWEB, VALOR_SERVICIO } from '../../../app.config';
  
  export default {
    components: {
    
    },  
    props: ['adultos', 'horario', 'fechaSalida'],    	
    data () {  	
      return {
      	isVisibleDetalles: false,
      	url: "../../upload/",
      }
    },
    methods: {
		    reservar(){		 
		    	const tramo = this.horario.tramo ?  this.horario.tramo : `${this.horario.ciudad_origen},${this.horario.ciudad_destino}`
		    	const formData = {
				    id_horario: this.horario.id_horario,
				    fecha_salida: this.fechaSalida,
    				hora_salida: this.horario.hora_salida,
    				hora_llegada: this.horario.hora_llegada,
    				nombre_cooperativa: this.horario.cooperativa,				    
				    ciudad_origen: this.horario.ciudad_origen,
				    direccion_origen: '',
				    pais_origen: this.horario.pais_origen,
				    ciudad_destino: this.horario.ciudad_destino,
				    direccion_destino: '',
				    pais_destino: this.horario.pais_destino, 
				    precio: this.horario.precio,  
				    via: '',    		    		
				    duracion: this.horario.duracion,  
				    logo: this.horario.logo,
				    numero_personas: this.adultos,  	
				    valor_servicio: VALOR_SERVICIO,
				    is_active: true,
				    tramo: tramo   		
		    	} 

          HTTP.post('booking', formData)
          .then(response => {
            // this.numeroDenuncia = response.data.codigo_denuncia;
            const id_booking = response.data.id_booking;
            this.$router.push('/booking?id='+id_booking)
          })
          .catch(e => {
           	this.cosole(e)
          })  
		    }        
    },
    mounted(){


    },

  }
</script>

<style scoped>
	 .texto-opaco{
	 	color:rgba(0,0,0,.54) ! important
	 }
	 .card-resultado{
	 	border-style: solid ! important;
	 	border-width: 1px ! important;
	 	border-color: rgba(0,0,0,.2) ! important;
	 	border-radius: 5px ! important;
	 	margin-top: 12px ! important;
	 }
	 .caja-hora{
	 	width: 200px;
	 }
	 .caja-nombres-ciudad{
	 	width: 188px;
	 }
	 .negrita{
	 	font-weight: bold;
	 }
	 a{
	 	text-decoration: none
	 }
</style>