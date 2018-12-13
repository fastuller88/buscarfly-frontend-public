<template>
	<div id="listUnityCompany">
		<Menu class="mb-4"></Menu>
		<div class="container-lg">	
		<v-container grid-list-md>
			<v-layout row wrap 
        justify-center
        align-center
			>	
				<v-flex xs12 mb-3>
					<div class="subhead">
						<span class="headline">Nueva plantilla</span><br/>
						<span class="gris--text subheading">Crea una plantilla de horarios para una administración más fácil de tus salidas</span><br/>
					</div>
				</v-flex>	
				<v-flex xs12 mb-3>
					<v-divider></v-divider>
				</v-flex>
				<v-flex xs12>
 					<v-card flat class="card-resultado pa-3">
 						<v-form v-model="validTemplate" ref="formTemplate" lazy-validation>		
						<v-layout row wrap>
							<v-flex xs12 md4 text-xs-left selected="false">							
								<v-text-field
		            label="Nombre"
		            v-model="template.name"
		            :rules="[rules.required]"
		            outline							
								></v-text-field>
							</v-flex>
							<v-flex md8></v-flex>							
							<v-flex xs12>
								<v-layout row wrap ml-1
									v-for="(tour, index) in template.tours"
									:key="tour._id"
								>
 									<v-flex xs12 sm12 md2 class="px-3">
										<v-text-field
								          label="Hora Salida"
								          append-icon="timer"
								          type="time"
								          suffix="24h"
								          v-model="tour.overbooking"
								           :rules="[rules.required]"
								        ></v-text-field>
								    </v-flex>
									</v-layout>
							</v-flex>

						</v-layout>
						</v-form>
		        <v-card-actions>
		        	<v-spacer></v-spacer>
		          <v-btn  color="gris3"  @click="cancel()">Cancelar</v-btn>
		          <v-btn class="white--text" color="buscar" @click="submit" :disabled="!isValid">Guardar</v-btn>
		        </v-card-actions>
		      </v-card>			
				</v-flex>

 				
			</v-layout>
		</v-container>
	</div>
</div>
</template>

<script>
  require('../../../../static/css/style.css')
  var _ = require('lodash');
	//import ViewCardRoute from './ViewCardRoute'  
	import Menu from '../Menu'
	import axios from 'axios';
	import { HTTP, MBOX_ACC_TOKEN } from '../../../app.config';	
	import store from '../../../store'
	export default {
		name: 'list-unity-company',
		components: {
	    Menu,
	    //ViewCardRoute	
		},
		data () {
	    	return {
        	rules: {
          		required: (value) => !!value || 'Requerido',
		          numero_unico: (v) => this.existeNumero(v) || 'Ya existe este número'
        	},
	    		dialog:false,
	    		companyId: null,
	    		template: {name: '', active: true, tours: []},
	    		validTemplate: false,

	    	}
	  },
		  filters: {

		  },	  
	    computed: {
	      isValid () {
	       
	      }
	    },		  
	  watch: {
	  	searchInput(val){

	  	}
	  },
	 	methods: {	
	 		submit(){

	 		},
	 		putNewTour(){
	 			let newTour = {
	 					_id: this.template.tours.length,
		 				route: [],
		 				overbooking: false,
		 				lead: 60
	 			}
	 			this.template.tours.push(newTour);

	 		},

    	cargarCompany(){
				HTTP.get(`company/find/${this.companyId}`)
				.then(response => {
					let company = response.data
					this.listUnitys = company.transports;
					this.listUnitysOriginal = this.listUnitys;
				})
				.catch(e => {
					console.log(e)
				})		     		

    	}		    								 	  	
	  },
	  created(){
			this.companyId = localStorage.getItem('companyId')	  	
			this.cargarCompany();
			this.putNewTour();
			
	  },
	  mouted(){
	  	
	  }	
	}
</script>

<style>
	
</style>