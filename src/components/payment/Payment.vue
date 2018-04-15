<template>
	<el-form :model="datosPago" :rules="rules" ref="ruleForm">
		 <v-layout row wrap>
				<v-flex xs12 mt-2 mb-3>	
					<v-icon color="fly">credit_card</v-icon>
					<span>Tarjetas de crédito</span><br/>
				</v-flex>				        		 
				<v-flex xs12 sm6 md6 lg6 xl6>	
					<span class="body-1">Nombres</span>
					<el-form-item prop="nombre">
						<el-input
						  v-model="datosPago.nombre"
						  clearable
						  >
						</el-input>
					</el-form-item>
				</v-flex>
				<v-flex xs12 sm6 md6 lg6>	
					<span class="body-1">Apellidos</span>
					<el-form-item prop="apellido">
						<el-input
						  v-model="datosPago.apellido"
						  clearable
						  >
						</el-input>
					</el-form-item>
				</v-flex>
				<v-flex xs12 sm6 md6 lg6 xl6>	
					<span class="body-1">Número de tarjeta</span>
					<el-form-item prop="numeroTarjeta">
						<el-input
						  v-model.number="datosPago.numeroTarjeta"
						  clearable
						  >
						</el-input>
					</el-form-item>
				</v-flex>	
				<v-flex xs12 sm6 md6 lg6 xl6></v-flex>
				<v-flex md3>	
					<span class="body-1">Fecha de expiración</span>
					<el-form-item prop="fecha">
						<el-input
						  v-model="datosPago.expiracion"
						  >
						</el-input>
					</el-form-item>
				</v-flex>		
				<v-flex md3>	
					<span class="body-1">CVV</span>
					<el-form-item prop="cvv">
						<el-input
						  v-model.number="datosPago.cvv"
						  >
						</el-input>
					</el-form-item>
				</v-flex>			
				<v-flex xs6></v-flex>		
			  <v-flex xs12 >			
					<span class="caption grey--text">Por hacer click en el botón pagar</span><br/>
					<span class="caption grey--text">1. Yo acepto los <a>términos y condiciones</a> de Buscarfly</span><br/>
					<span class="caption grey--text">1. Estoy de acuerdo con el procesamiento y uso de mis datos según las <a>políticas de privacidad</a> de Buscarfly</span><br/>

			  </v-flex>						
			  <v-flex xs12 sm6 mt-3>			
					<v-btn large block color="fly white--text" @click.native="pay">Pagar Ahora {{$n(valorTotal, 'currency') }}</v-btn>			
			  </v-flex>				
		</v-layout>	
	</el-form>	
</template>

<script>
  export default {
		props: {
			valorTotal: {default: 0, type: Number},
		},
		data () {
			return {
			  datosPago:{nombre: "", apellido:"", numeroTarjeta: "", expiracion: "", cvv: ""},
				rules: {
					 nombre: [
				   	{ required: true, message: 'Requerido', trigger: 'blur' },
				   	{ min: 3, max: 50, message: 'Tamaño máximo 50 caracteres', trigger: 'blur' }
				 	],
					 apellido: [
				   	{ required: true, message: 'Requerido', trigger: 'blur' },
				   	{ min: 3, max: 50, message: 'Tamaño máximo 50 caracteres', trigger: 'blur' }
				 	],	
					 numeroTarjeta: [
				   	{ required: true, message: 'Requerido', trigger: 'blur' },
				   	{ type: 'number', message: 'Ingrese números'}
				 	],
					 fecha: [
				   	{ required: true, message: 'Requerido', trigger: 'blur' },
				   	{ type: 'number', message: 'Ingrese números'}
				 	],	
					 cvv: [
				   	{ required: true, message: 'Requerido', trigger: 'blur' },
				   	{ type: 'number', message: 'Ingrese números'},
				    { min: 3, max: 3, message: 'cvv inválido', trigger: 'blur' }
				 	],					 					 						 				 		 			 				 
				},			  
			}
		},
		methods: {
      pay() {
	      this.$refs.ruleForm.validate((valid) => {
	          if (valid) {
	          	alert("pagado")
	            return true;
	          } else {
			        this.$notify({
			          title: 'Aviso',
			          message: 'Todos los campos son requeridos',
			          type: 'warning',
 						 		offset: 50,
 						 		position: 'top-left'
			        });	  	          	
	            return false;
	          }
	        });

      }
    }			
	}
</script>
