<template>
	<div id="listRoutesCompany">
		<Menu class="mb-4"></Menu>
		<div class="container-lg">	
		<v-container grid-list-md>
			<v-layout row wrap>	
				<v-flex xs12 mb-4>
					<div class="subhead">
						<span class="headline">Rutas</span><br/>
						<span class="gris--text subheading">Listado de rutas que has ingresado</span><br/>
					</div>
				</v-flex>	
				<v-flex xs12>
				  <v-expansion-panel popout>
				    <v-expansion-panel-content  v-for="trayecto in trayectos" :key="trayecto._id">
				      <div slot="header">
				      <span class="body-1">{{trayecto[0].trayecto}}</span>
				    </div>
				      <v-card>
				        <v-card-text>

									<div v-for="horario in trayecto[0].horarios" :key="trayecto._id">
										{{horario.tramo}} {{horario.duracion}} {{horario.precio}} 
									</div>
									<v-divider></v-divider>
									<div v-for="hor in trayecto" :key="trayecto._id">
										{{hor.hora_salida}} {{hor.tipo}} {{hor.horarios[0].dias}}
										
									</div>									
				      </v-card-text>
				      </v-card>
				    </v-expansion-panel-content>
				  </v-expansion-panel>					
				</v-flex>	
			</v-layout>
		</v-container>
	</div>
</div>
</template>

<script>
  require('../../../../static/css/style.css')
  var _ = require('lodash');
	import Menu from '../Menu'
	import axios from 'axios';
	import { HTTP, MBOX_ACC_TOKEN } from '../../../app.config';	
	export default {
		name: 'list-routes-company',
		components: {
	    Menu	
		},
		data () {
	    	return {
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

<style scoped>
	
</style>