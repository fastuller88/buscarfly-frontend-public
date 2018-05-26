<template>
	<div id="listRoutesCompany">
		<Menu class="mb-4"></Menu>
		<div class="container-lg">	
		<v-container grid-list-md>
			<v-layout row wrap>	
				<v-flex xs12 mb-3>
					<div class="subhead">
						<span class="headline">Rutas</span><br/>
						<span class="gris--text subheading">Listado de rutas que has ingresado</span><br/>
					</div>
				</v-flex>	
				<v-flex xs10>
					<el-input
					  placeholder="Buscar ruta..."
					  v-model="searchInput"
					  clearable>
					</el-input>					
				</v-flex>
				<v-flex xs2 ma-0 pa-0 text-xs-right>
	       	<v-btn color="fly"  @click.native="$router.push('/admin/routes/new')" dark>
	         		<v-icon  class="mr-2">add</v-icon ><span>Nueva</span>
	       	</v-btn>					
				</v-flex>
	
				<v-flex xs12 v-for="trayecto in trayectos" :key="trayecto._id">
					<ViewCardRoute :trayecto="trayecto"></ViewCardRoute> 
				</v-flex>	
			</v-layout>
		</v-container>
	</div>
</div>
</template>

<script>
  require('../../../../static/css/style.css')
  var _ = require('lodash');
	import ViewCardRoute from './ViewCardRoute'  
	import Menu from '../Menu'
	import axios from 'axios';
	import { HTTP, MBOX_ACC_TOKEN } from '../../../app.config';	
	export default {
		name: 'list-routes-company',
		components: {
	    Menu,
	    ViewCardRoute	
		},
		data () {
	    	return {
	    		searchInput: '',
	    		trayectos:[]
	    	}
	  },
	  created(){

			let companyId = localStorage.getItem('companyId')	  	

			HTTP.get(`company/find/${companyId}`)
			.then(response => {
				
				let company = response.data

				this.trayectos = _.groupBy(company.unidades, 'trayecto');

				console.log(this.trayectos)
			})
			.catch(e => {
				console.log(e)
			})		   	  	
	  }	
	}
</script>

<style>
	
</style>