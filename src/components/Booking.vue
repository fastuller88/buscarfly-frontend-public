<template>
	<v-container grid-list-xs style='max-width:80%;'>
	    <v-layout row wrap>
	      <v-flex d-flex xs12 sm12 md9 lg9 xl9 mt-4>
			    	<v-layout row wrap >
	      			<v-flex d-flex xs7>
	      				<v-slide-y-transition>
					        <v-card flat v-show="paso==1">
						        	<v-layout row wrap >
						        		<v-flex xs12 mb-4>	
						        		 	<span class="subheading negrita">1. ASIENTOS Y PASAJEROS</span>
						        		</v-flex>
				        		 		<v-flex xs12 mb-3>
													<PassangerMain></PassangerMain>
												</v-flex>
						            <v-flex xs12 v-for="i in numeroPasajeros - 1">
						            	<PassangerOthers :numero="i"></PassangerOthers>								            	
						            </v-flex>
												<v-flex xs6 mt-3 pb-5>			
													<v-btn large block color="fly white--text" @click.native="paso++">Continuar</v-btn>	
												</v-flex>			
						    			</v-layout>
					        	</v-card>
					       </v-slide-y-transition>
				      </v-flex>
				      <v-flex xs5 text-xs-center>
							<BusType1  v-show="paso==1" :maxSeatSelected="numeroPasajeros"></BusType1>
				      </v-flex>

						<v-flex d-flex xs12>

						<!-- ++++++++++++++++++++++++++++ PASO 2 +++++++++++++++++++++++++++++++++ -->

						<v-slide-y-transition>
				        <v-card flat v-show="paso==2">
				        	<v-layout row wrap >
							
							 <v-flex 12>	
					        <v-card flat v-show="paso==2">
					        	<v-layout row wrap >
					        		 <v-flex xs10>	
					        		 	<span class="subheading negrita">1. ASIENTOS Y PASAJEROS</span>
					        		 </v-flex>
					        		 <v-flex xs2 mb-3>	
					        		 	<span class="verde--text body-1">Editar</span>
					        		 </v-flex>
					        		 <v-flex xs12>
					        		 		<v-layout row wrap >
					        		 			<v-flex xs8>
					        		 				<v-layout row wrap >
								            		<v-flex xs6 mt-1 v-for="i in numeroPasajeros" class="mb-2">	
								            			<v-icon small color="fly">person</v-icon>
								            			<span>Pasajero {{i}}</span><br/>
								            			<span style="margin-left:20px" class="body-2">{{pasajeros[i-1].nombre}} {{pasajeros[i-1].apellido}}</span>
								            		</v-flex>	
								            		<v-flex xs12 mt-1 class="mb-1">	
								            			<v-icon small color="fly">email</v-icon>
								            			<span>Sus boletos serán enviados a:</span><br/>
								            			<span style="margin-left:20px" class="body-2">{{pasajeros[0].email}}</span>
								            		</v-flex>
								            	</v-layout>
					        		 			</v-flex>
					        		 			<v-flex xs4>
					        		 				<span class="subheading negrita">Asientos seleccionados</span>
					        		 				<div class="mt-2">
					        		 					<div v-for="i in numeroPasajeros" class="mb-1">
					        		 						<v-icon color="fly">event_seat</v-icon>
					        		 						<span class="body-2"> asiento {{i}}</span>
					        		 					</div>

					        		 				</div>
					        		 			</v-flex>
					        		 		</v-layout>
					        		 	
					        		 </v-flex>					        		 			            			
					    		</v-layout>
					        </v-card>		
					       </v-flex>

				        		 <v-flex xs12 mt-4 mb-3>	
				        		 	<span class="subheading negrita">2. SELECCIONE LA FORMA DE PAGO</span>
				        		 </v-flex>				        		 
				        		 <v-flex xs11 mb-3>	
				        		 	<Payment></Payment>
				        		 </v-flex>
				        		 <v-flex xs1></v-flex>	
		
				    		</v-layout>
				        </v-card>
						</v-slide-y-transition>


							</v-flex>			    		

						</v-layout>
	      </v-flex>


	      <v-flex xs12 sm12 md3 lg3 xl3 class="mt-4 pt-3">
		      <v-card class="elevation-0 card-resumen">
		        <v-card-title primary-title>
		          <div>
		          	<div class="subheading negrita">Detalles del Viaje</div>
		            <span class="caption mr-2">{{origen}}</span><v-icon color="grey">trending_flat</v-icon><span class="ml-2 caption">{{destino}}</span>
		            <span class="caption">, {{numeroPasajeros}} </span><v-icon small color="secondary">person</v-icon>
		          </div>
		        </v-card-title>
		        <div class="card-resumen-inside">
		        	<span class="subheading">{{fechaSalida}}</span><br /><br />
		        	<span class="title">{{horaSalida}} - </span><span class="title">{{horaLlegada}}</span>
		        </div>
			
		        <div class="card-resumen-inside">
		        	<v-layout row wrap>
		        		<v-flex xs9 class="caja-valores">
		        			<span class="caption">Pasajes ({{numeroPasajeros}})</span><br /><br />
		        		</v-flex>
		        		<v-flex xs3 class="text-xs-right caja-valores">
		        			<span class="caption">{{valorTotal}}</span><br /><br />
		        		</v-flex>
		        		<v-flex xs9 class="caja-valores">
		        			<span class="caption">Servicio</span><br /><br />
		        		</v-flex>
		        		<v-flex xs3 class="text-xs-right caja-valores">
		        			<span class="caption">{{valorServico}}</span><br /><br />
		        		</v-flex>		        		

		        		<v-flex xs9 class="caja-valores">
		        			<span class="subheading negrita">Total <span class="caption">(inclido impuestos)</span></span>
		        		</v-flex>
		        		<v-flex xs3 class="text-xs-right caja-valores">
		        			<span class="subheading negrita">{{valorTotal + valorServico}}</span>
		        		</v-flex>		        		
		        	</v-layout>
		        </div>		        

		      </v-card>	      	
			</v-flex>  	      
	    </v-layout>    
	</v-container>
</template>

<script>

	import BusType1 from './bus_types/BusType1'
	import PassangerMain from './passanger/PassangerMain'
	import PassangerOthers from './passanger/PassangerOthers'	
	import Payment from './payment/Payment'

  export default {
		components: {
			BusType1,
			PassangerMain,
			PassangerOthers,
			Payment
		},    
		data () {
			return {
			  e6: 1,
			  show: false,
			  paso: 1,
			  origen: "Cuenca",
			  destino: "Guayaquil",
			  fechaSalida: "Sáb, 17 Abril",
			  numeroPasajeros: 5,
			  horaSalida: "07:00",
			  horaLlegada: "24:00",
			  valorTotal: 100,
			  valorServico: 1.2,
			  pasajeros:[
			  	{nombre: "", apellido:"", email: "", pais: "", tipo:"principal", numero:"1"},
			  	{nombre: "", apellido:"", email: "", pais: "", tipo:"segundo", numero :"2"},
			  	{nombre: "", apellido:"", email: "", pais: "", tipo:"terecero", numero :"3"},
			  	{nombre: "", apellido:"", email: "", pais: "", tipo:"cuarto", numero :"4"},
			  	{nombre: "", apellido:"", email: "", pais: "", tipo:"quito", numero :"5"}
			  ]
			}
		},
	    methods: {
	      submitForm(formName) {
	        this.$refs[formName].validate((valid) => {
	          if (valid) {
	            alert('submit!');
	          } else {
	            console.log('error submit!!');
	            return false;
	          }
	        });
	      },
	      resetForm(formName) {
	        this.$refs[formName].resetFields();
	      }
	    }		
  }
</script>

<style scoped>
	.stepper__content{
		border-left: none ! important;
	}
	.stepper, .stepper__header{
		box-shadow: none ! important;
	}
	.card-resumen{
		background-color: #f2f2f2;
		border-radius: 6px;
		padding-bottom: 10px
	}
	.card-resumen-inside{
		background-color: #fff;
		border-radius: 6px;
		margin-left: 20px;
		margin-right: 20px;
		padding: 10px;
		margin-bottom: 20px
	}	
	 .negrita{
	 	font-weight: bold;
	 }	
  .demo-input-label {
    display: inline-block;
    width: 130px;
  }
	.stepper__step__step{
		background-color: red ! important
	}  
	.bus{
		padding: 15px; 
		margin-right: 30px;
	 	border-style: solid;
	 	border-width: 1px;
	 	border-color: rgba(0,0,0,.2) ! important;
	 	border-radius: 35px;
	}	
	.caja-valores{
		height:25px;
	}
</style>
