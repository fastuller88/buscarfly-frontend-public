<template>
	<el-form :model="data" :rules="rules" ref="ruleForm">
		 <v-layout row wrap>
				<v-flex xs12 mt-2 mb-3>
					<v-icon small color="secondary">credit_card</v-icon>
					<span>Tarjetas de crédito o débito</span><br/>
				</v-flex>
				<v-flex xs12 sm6 md6 lg6 xl6>
					<span class="body-1">Nombres</span>
					<el-form-item prop="nombre">
						<el-input
						  v-model="data.nombre"
						  clearable
						  >
						</el-input>
					</el-form-item>
				</v-flex>
				<v-flex xs12 sm6 md6 lg6>
					<span class="body-1">Apellidos</span>
					<el-form-item prop="apellido">
						<el-input
						  v-model="data.apellido"
						  clearable
						  >
						</el-input>
					</el-form-item>
				</v-flex>
				<v-flex xs12 sm6 md6 lg6 xl6>
					<span class="body-1">Número de tarjeta</span>
					<el-form-item prop="numeroTarjeta">
						<el-input
						  v-model.number="data.numeroTarjeta"
						  clearable
						  >
						</el-input>
					</el-form-item>
				</v-flex>
				<v-flex xs12 sm6 md6 lg6 xl6></v-flex>
				<v-flex md3>
					<span class="body-1">Fecha de expiración</span>
					<v-layout row wrap>
						<v-flex xs6>
					<el-form-item prop="mes">
						<el-input
						placeholder="mes"
						  v-model.number="data.mes"
						  >
						</el-input>
					</el-form-item>							
						</v-flex>
						<v-flex xs6>
					<el-form-item prop="anio">
						<el-input
						placeholder="año"
						  v-model.number="data.anio"
						  >
						</el-input>
					</el-form-item>									
						</v-flex>
					</v-layout>
					

			
				</v-flex>
				<v-flex md3>
					<span class="body-1">CVV</span>
					<el-form-item prop="cvv">
						<el-input
						  v-model.number="data.cvv"
						  >
						</el-input>
					</el-form-item>
				</v-flex>
				<v-flex xs6></v-flex>
<!-- 			  <v-flex xs12 >
					<span class="caption grey--text">Por hacer click en el botón pagar</span><br/>
					<span class="caption grey--text">1. Yo acepto los <a>términos y condiciones</a> de Buscarfly</span><br/>
					<span class="caption grey--text">2. Estoy de acuerdo con el procesamiento y uso de mis datos según las <a>políticas de privacidad</a> de Buscarfly</span><br/>

			  </v-flex> -->
<!-- 			  <v-flex xs12 sm6 mt-3>
					<v-btn large block class="button-completion" @click.native="pay">PAGAR AHORA {{$n(valorTotal, 'currency') }}</v-btn>
			  </v-flex> -->
		</v-layout>
	</el-form>
</template>

<script>
  export default {
		props: {
			valorTotal: {default: 0, type: Number},
			data: {default: {}, type: Object}
		},
		data () {
			return {
				isComponentValid : false,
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
					 mes: [
				   	{ required: true, message: 'Requerido', trigger: 'blur' },
				   	{ type: 'number', message: 'Ingrese números'},
				 	],
					 anio: [
				   	{ required: true, message: 'Requerido', trigger: 'blur' },
				   	{ type: 'number', message: 'Ingrese números'},
				 	],				 	
					 cvv: [
				   	{ required: true, message: 'Requerido', trigger: 'blur' },
				   	{ type: 'number', message: 'Ingrese números'},
				 	],
				},
			}
		},
  watch: {
    "data.nombre": function(val) {
      this.submitForm();
      this.data.valid = this.isComponentValid

    },
    "data.apellido": function(val) {
      this.submitForm();
      this.data.valid = this.isComponentValid
    },
    "data.numeroTarjeta": function(val) {
      this.submitForm();
      this.data.valid = this.isComponentValid
    },
    "data.mes": function(val) {
      this.submitForm();
      this.data.valid = this.isComponentValid
    },
    "data.anio": function(val) {
      this.submitForm();
      this.data.valid = this.isComponentValid
    },  
    "data.anio": function(val) {
      this.submitForm();
      this.data.valid = this.isComponentValid
    },          
  },		
		methods: {
    submitForm() {
      this.$refs.ruleForm.validate((valid) => {
        if (valid) {
        	console.log("válido")

          return true;
        } else {
          this.isComponentValid = false;
          return false;
        }
      });
    },
    validPayment(){
    	return new Promise((resolve, reject) => {
	      this.$refs.ruleForm.validate((valid) => {
	      	resolve(valid);
	      });
	    });
	    
    }
    }
	}
</script>
