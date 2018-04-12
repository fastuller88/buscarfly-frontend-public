<template>
	 <v-layout row wrap>
			<v-flex xs12 mt-2>	
				<v-icon color="fly">credit_card</v-icon>
				<span>Tarjetas de crédito</span><br/>
			</v-flex>				        		 
			<v-flex xs6 mt-2>	
				<span class="body-1">Nombres</span>
				<el-input
				  v-model="datosPago.nombre"
				  clearable
				  >
				</el-input>
			</v-flex>
			<v-flex xs6 mt-2>	
				<span class="body-1">Apellidos</span>
				<el-input
				  v-model="datosPago.apellido"
				  clearable
				  >
				</el-input>
			</v-flex>
			<v-flex xs6 mt-2>	
				<span class="body-1">Número de tarjeta</span>
				<el-input
				  v-model="datosPago.numeroTarjeta"
				  clearable
				  >
				</el-input>
			</v-flex>	
			<v-flex xs6 mt-2></v-flex>
			<v-flex xs3 mt-2>	
				<span class="body-1">Fecha de expiración</span>
				<el-input
				  v-model="datosPago.expiracion"
				  >
				</el-input>
			</v-flex>		
			<v-flex xs3 mt-2>	
				<span class="body-1">CVV</span>
				<el-input
				  v-model="datosPago.cvv"
				  >
				</el-input>
			</v-flex>			
			<v-flex xs6></v-flex>			
		  <v-flex xs6 mt-3>			
				<v-btn large block  color="fly white--text" @click.native="paso--">Pagar Ahora {{valorTotal + valorServico}}</v-btn>			
		  </v-flex>				
	</v-layout>	
</template>

<script>
  export default {
		data () {
			return {
			  datosPago:{nombre: "", apellido:"", numeroTarjeta: "", expiracion: "", cvv: ""}
			}
		}
	}
</script>
