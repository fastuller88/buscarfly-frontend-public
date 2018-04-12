<template>
	<el-form :model="pasajeros" :rules="rules" ref="ruleForm">
		<v-layout row wrap >
   		<v-flex xs12>	
   			<span class="body-2"> <v-icon small color="fly">person</v-icon> Pasajero {{numero+1}}</span>
   		</v-flex>
			<v-flex xs6 mt-2>	
				<span class="body-1">Nombres</span>
				<el-form-item prop="nombre">
					<el-input
					  v-model="pasajeros.nombre"
					  clearable
					  >
					</el-input>
				</el-form-item>
			</v-flex>
			<v-flex xs6 mt-2>	
				<span class="body-1">Apellidos</span>
				<el-form-item prop="apellido">
					<el-input
					  v-model="pasajeros.apellido"
					  clearable
					  >
					</el-input>
				</el-form-item>
			</v-flex>											
		</v-layout>
	</el-form>	
</template>

<script>
  export default {
	props: {
		numero: {default: 1, type: Number}
	},   	
	data () {
		return {
		 	pasajeros:{nombre: "", apellido:"", email: "", pais: "", tipo:"otros"},
			rules: {
				 nombre: [
			   	{ required: true, message: 'Requerido', trigger: 'blur' },
			   	{ min: 3, max: 50, message: 'Tamaño máximo 50 caracteres', trigger: 'blur' }
			 ],
				 apellido: [
			   	{ required: true, message: 'Requerido', trigger: 'blur' },
			   	{ min: 3, max: 50, message: 'Tamaño máximo 50 caracteres', trigger: 'blur' }
			 ],             
			}				 	
		 }
	}
}
</script>
