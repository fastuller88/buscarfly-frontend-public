<template>
	<div id="horarios" style="margin-top:-10px;">
	  <v-container class="mt-0" fluid>       
		  <v-layout column>
		    <v-flex v-for="horario in horarios" xs12 :key="horario._id">
		      	<v-card @click.native="cambiar(horario.indice)" flat hover class="white card-resultado pa-2 pb-3">
		        	<v-card-title>
			          <v-layout 
		                justify-center
		                align-center
		                row
		                wrap
			          >		   
				          	<v-flex xs6 class="title texto-opaco text-xs-left">
				          		<h1 v-show="!horario.logo" class="negrita title gris--text mb-0">{{ horario.cooperativa }}</h1>
				            	<img v-show="horario.logo" height="50px" style="max-width:190px" :src="url+horario.logo"></img>
				            </v-flex>			                 
				            <v-flex xs6 class="text-xs-right">
				            	<span class="body-1 mr-1 texto-opaco">Total</span>
				            	<span class="headline">{{ $n(horario.precio * adultos, 'currency') }}</span>
  										
				            </v-flex>  
				          	<v-flex xs12 class="texto-opaco text-xs-left" style="margin-bottom:-15px;">
				            	<h1 v-show="horario.logo" class="title gris--text mb-0">{{ horario.cooperativa }}</h1>
				            </v-flex>				            
				          	<v-flex xs12 class="text-xs-left mt-3" style="margin-bottom:-20px;">
						         <v-layout 
					                row
					                wrap
						         >
					            	<v-flex xs2 >
					            		<span class="body-1 negrita caja-nombres-ciudad">{{ horario.hora_salida }}</span>
					            	</v-flex>	
						            <v-flex xs2></v-flex>					            			            	
					            	<v-flex xs2>
					            		<span class="body-1 negrita">{{ horario.hora_llegada }}</span>
					            	</v-flex>				            	
					            	<v-flex xs2 class="text-xs-right">
					            		<span class="body-2">Directo</span>
					            	</v-flex>
					            	<v-flex xs2 class="text-xs-right">
					            		<span class="body-2">{{horario.duracion}}</span>
					            	</v-flex>				            	
						      	</v-layout>
				            </v-flex>				
				          	<v-flex xs12 class="text-xs-left mt-3" style="margin-bottom:-10px;">
						         <v-layout 
					                row
					                wrap
						         >
					            	<v-flex xs2>
					            		<span class="body-1">{{ horario.lugar_origen  === 'Ciudad' ? horario.ciudad_origen : horario.lugar_origen }}</span>
					            	</v-flex>	
					            	<v-flex xs2>
					            		<v-icon color="grey">trending_flat</v-icon>
					            	</v-flex>						            		
					            	<v-flex xs2>
					            		<span class="body-1">{{ horario.lugar_destino === 'Ciudad' ? horario.ciudad_destino : horario.lugar_destino }}</span>
					            	</v-flex>
					            	<v-flex xs2>
					            	</v-flex>
					            	<v-flex xs2>
					            	</v-flex>						            						            								            				        
						      	</v-layout>
				            </v-flex>					            	            	            
		 		       	</v-layout>
				    </v-card-title>
			        <v-card-actions>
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
			         	<v-btn icon>
			           		<v-icon color="primary">{{ horario.isVisibleDetalles ?  'keyboard_arrow_up' : 'keyboard_arrow_down'  }}</v-icon>
			         	</v-btn>						
			        </v-card-actions>				    
			        <v-slide-y-transition>
			          <v-card-text v-show="horario.isVisibleDetalles" class="mt-4">
			          <v-layout
			                justify-center
			                align-center
			                row
			                wrap
				          >		
				          <v-flex xs12>
				          	<span class="subheading negrita">Aviso importante</span>
				          </v-flex>
				          <v-flex xs12 class="pl-4 pr-4">
				          	<span class="body-1 texto-opaco">Estos horarios han sido tomados de la inforamción publicada por los terminales de transporte. Estos datos no han sido verificados por el momento. Estamos trabajando por brindarte un mejor servicio conforme se realicen convenios con los compañias de transporte.</span>
				          </v-flex>				          
							
				          <v-flex xs12>			          	
					      	<v-card flat class="white card-resultado">
					        	<v-card-title>
						          <v-layout hover
					                justify-center
					                align-center
					                row
					                wrap
						          >
							          	<v-flex xs12 class="text-xs-right">
						            		<span class="caption mr-1">Precio a pagar por {{adultos}}</span>
						            		<v-icon size="20px">person</v-icon>
							            	<span class="body-1 ml-2 mr-1">$</span>
							            	<span class="headline">{{ horario.precio }}</span>
							            </v-flex>
					 		       	</v-layout>
							    </v-card-title>		
						        <v-card-actions>
						<v-flex xs12 class="text-xs-right" >	
							<a href="/booking"><v-btn color="white--text buscar">Comprar</v-btn></a>
						</v-flex>										
						        </v-card-actions>								    	    		    
							</v-card>
						</v-flex>

					  </v-layout>
			          </v-card-text>
			        </v-slide-y-transition>				    
				</v-card>				
			</v-flex>	    	    	    	       	
		  </v-layout>	  
		</v-container>		

		<v-container v-show="isEmpty" mt-3 fluid>       
  		<v-layout column>	  	  	
          <div class="text-ico-head title text-xs-center">
            <v-icon large>sentiment_very_dissatisfied</v-icon>
          </div>		  			
          <br/>
  	  	<p class="text--secondary text-xs-center">
			Lo sentimos no se han econtrado Micro Buses para esta ruta
		</p>
		</v-layout>
	</v-container>

	</div>



</template>

<script>
  import Vue from 'vue'
  import axios from 'axios';
  import { HTTP } from '../app.config';
  import { URLWEB } from '../app.config';

  
  export default {
    components: {
    
    },  
    props: ['adultos', 'horarios', 'tipo'],    	
    data () {  	
      return {
      	usuario: localStorage.getItem('userId'),
      	denuncias: [],
      	ingresada: 'blue lighten-5',
      	resuelta: 'green lighten-5',
      	rechazada : 'red lighten-4',
      	visible1: false,
      	mostrarDetalles: {"mostrar1" : false},
      	url: URLWEB + 'static/img/logo_companies/',
      	isEmpty: this.horarios.length < 1
      	//adultos: this.adultos
      }
    },
    methods: {
        onLoginButtonClick() {  

        },
    cambiar(indice){
    	var horarioCambiar = this.horarios[indice];
    	horarioCambiar.isVisibleDetalles = !horarioCambiar.isVisibleDetalles
    	Vue.set(this.horarios, indice, horarioCambiar);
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
 .ingresada{
 	background-color: red 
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