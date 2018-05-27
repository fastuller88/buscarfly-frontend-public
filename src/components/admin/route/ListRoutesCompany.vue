<template>
	<div id="listRoutesCompany">
		<Menu class="mb-4"></Menu>
		<div class="container-lg">	
		<v-container grid-list-md>
			<v-layout row wrap 
        justify-center
        align-center
			>	
				<v-flex xs12 mb-3>
					<div class="subhead">
						<span class="headline">Rutas</span><br/>
						<span class="gris--text subheading">Listado de rutas que has ingresado</span><br/>
					</div>
				</v-flex>	
				<v-flex xs7>
			    <el-input 
			      placeholder="Buscar ruta..."    
			      v-model="searchInput"
			      size='medium'
			      style="width:100%"
			      clearable
			    ></el-input>
				</v-flex>
				<v-flex xs2 text-xs-left pl-5>
					<span class="negro--text subheading negrita">Rutas</span><span class="ml-1 counter">{{trayectos.length}}</span>

				</v-flex>	
				<v-flex xs3 ma-0 pa-0 text-xs-right>
	       	 <el-button size="medium" @click.native="$router.push('/admin/routes/new')" type="success" icon="el-icon-add">Nueva Ruta</el-button>		
				</v-flex>
				<v-flex xs12>
					<v-divider></v-divider>
				</v-flex>
	
				<v-flex xs12 v-for="trayecto in trayectos" :key="trayecto._id">
					<ViewCardRoute :trayecto="trayecto"></ViewCardRoute> 
				</v-flex>	
				<v-flex xs12 pa-2>
			      <v-layout v-if="trayectos.length==0" 
			        my-3
			        justify-center
			        align-center
			        row wrap
			        class="box-no-result"
			      >	
								<v-flex xs6 text-xs-center>
									<span class="title gris--text">Lo sentimos, no se han encontrado rutas para los datos ingresados</span>   					
								</v-flex>                              
			      </v-layout> 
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
	    		trayectos:[],
	    		trayectosOriginal: [],
	    		searchInput: ''
	    	}
	  },
	  watch: {
	  	searchInput(val){
	  		this.trayectos = _.filter(this.trayectosOriginal, 
	  			function(o) 
	  				{ 
	  					//busqueda tipo like
	  					return o[0].trayecto.toLowerCase().indexOf(val.toLowerCase()) > -1
	  				}
	  			);
	  	}
	  },
	 	methods: {	
			querySearch (queryString, cb) {
				var t = this.trayectos;

				//console.log(t)

      	var results = queryString ? this.createFilter(queryString) : t;		
      	cb(results);	
			},  
			createFilter(queryString) {
				return ["a","b"]
			},		
			handleSelect(item) {
				
			},							 	  	
	  },
	  created(){

			let companyId = localStorage.getItem('companyId')	  	

			HTTP.get(`company/find/${companyId}`)
			.then(response => {
				
				let company = response.data
				let trayectos = _.groupBy(company.unidades, 'trayecto');

				this.trayectos = _.sortBy(trayectos, [function(t) { return t[0].trayecto; }]);
				this.trayectosOriginal = this.trayectos
  	
				// console.log(this.trayectos)
			})
			.catch(e => {
				console.log(e)
			})		   	  	
	  }	
	}
</script>

<style>
	
</style>