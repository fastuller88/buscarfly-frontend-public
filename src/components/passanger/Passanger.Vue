<template>
	<el-form :model="pasajeros" :rules="rules" ref="ruleForm">
			<v-layout row wrap >
	   		<v-flex xs12 mb-3>	
	   			<span class="body-2" v-if="isMain"> <v-icon small color="fly">person</v-icon> Pasajero Principal</span>
	   			<span class="body-2" v-if="!isMain"> <v-icon small color="fly">person</v-icon> Pasajero {{numero}}</span>
	   		</v-flex>
				<v-flex xs12 md6>	
					<span class="body-1">Nombres</span>
					<el-form-item prop="nombre">
						<el-input
						  v-model="pasajeros.nombre"
						  clearable
						  >
						</el-input>
					</el-form-item>
				</v-flex>
				<v-flex xs12 md6>	
					<span class="body-1">Apellidos</span>
					<el-form-item prop="apellido">
						<el-input
						  v-model="pasajeros.apellido"
						  clearable
						  >
						</el-input>
					</el-form-item>
				</v-flex>										
			
				<v-flex xs12 md6 v-if="isMain">	
					<v-flex xs12><span class="body-1">Email</span></v-flex>		
						<el-form-item prop="email">	
							<el-input
							  v-model="pasajeros.email"
							  clearable
							  >
							</el-input>	
						</el-form-item>
				</v-flex>	
				<v-flex xs12 md6 v-if="isMain">	
						<span class="body-1">País de residencia</span>		
						<el-form-item prop="pais">
							<el-select v-model="pasajeros.pais"  filterable remote  :remote-method="remoteMethod" :loading="loading" placeholder="" style="width:100%; margin-top:2px">
							    <el-option
							      v-for="item in countries"
							      :key="item.alpha3Code"
							      :label="item.name"
							      :value="item.name">
							    </el-option>
						   </el-select>
						</el-form-item>
				</v-flex>
				<v-flex xs12 md6>	
					<span class="body-1">Tipo identificación</span>
						<el-form-item prop="tipo_identificacion">
						  <el-select v-model="pasajeros.tipo_identificacion" placeholder="" style="width:100%; margin-top:2px">
						    <el-option
						      v-for="item in options"
						      :key="item.alpha3Code"
						      :label="item.label"
						      :value="item.value">
						    </el-option>
						  </el-select>
						</el-form-item>
				</v-flex>										
			
				<v-flex xs12 md6>	
					<v-flex xs12><span class="body-1">Número identifiación</span></v-flex>		
						<el-form-item prop="identifiacion">	
							<el-input
							  v-model="pasajeros.identifiacion"
							  clearable
							  >
							</el-input>	
						</el-form-item>
				</v-flex>					
			</v-layout>
		</el-form>	
</template>

<script>
  
  import axios from 'axios';

  export default {
	props: {
		numero: {default: 1, type: Number},
		isMain: {default: true, type: Boolean}
	},
	data () {
		return {
			isComponentValid: false,
		 	pasajeros:{nombre: "", apellido:"", email: "", pais: "", tipo:"principal", tipo_identificacion: "", identifiacion:""},
			rules: {
				 nombre: [
			   	{ required: true, message: 'Requerido', trigger: 'blur' },
			   	{ min: 3, max: 50, message: 'Tamaño máximo 50 caracteres', trigger: 'blur' }
			 	],
				 apellido: [
			   	{ required: true, message: 'Requerido', trigger: 'blur' },
			   	{ min: 3, max: 50, message: 'Tamaño máximo 50 caracteres', trigger: 'blur' }
			 	],
				email: [
			   	{ required: true, message: 'Requerido', trigger: 'blur' },
			   	{ type: 'email', message: 'Formato incorrecto', trigger: 'blur,change' }
			 	],
				pais: [
			   	{ required: true, message: 'Requerido', trigger: 'blur, change' }
			 	],	
				identifiacion: [
			   	{ required: true, message: 'Requerido', trigger: 'blur' }
			 	],			
				tipo_identificacion: [
			   	{ required: true, message: 'Requerido', trigger: 'blur, change' }
			 	],				 		 			 				 

			},
       	options: [{
	          value: 'CI',
	          label: 'CI'
	        }, {
	          value: 'Pasaporte',
	          label: 'Pasaporte'
	        }, {
	          value: 'Otros',
	          label: 'Otros'
	        }],
        value: '',
		  countries: [],
		  loading: false,	 	
		 }
	},
	methods: {
      submitForm() {
	      this.$refs.ruleForm.validate((valid) => {
	          if (valid) {
	          	this.isComponentValid = true
	            return true
	          } else {
	          	this.isComponentValid = false
	            return false;
	          }
	        });

	      return this.isComponentValid
      },		
      getPassanger(){
      	return this.pasajeros
      },
	   remoteMethod(query) {
	   		var vm = this;
	        if (query !== '') {
	          this.loading = true;
	          
				axios.get('https://restcountries.eu/rest/v2/name/' + query)
				  .then(function (response) {
				  		vm.loading = false;
				  		vm.countries = response.data
				    	console.log(response);
				  })
				  .catch(function (error) {
				    console.log(error);
				  });	         

	        } else {
	          this.options4 = [];
	        }
	    }      
	}
}
</script>

<style>
	.el-scrollbar__view {
				font-family: 'Roboto', sans-serif !important;
				font-size: 14px !important;
				font-weight: 400;			
		}
	.el-select-dropdown__empty{
				font-family: 'Roboto', sans-serif !important;
				font-size: 14px !important;
				font-weight: 400;			
		}	
</style>
