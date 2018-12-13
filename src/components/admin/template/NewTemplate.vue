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
						<span class="gris--text subheading">Una plantilla contiene los horarios y rutas de tus salidas. Las plantillas ayudan a configurar más rápidamente el calendario</span><br/>
					</div>
				</v-flex>	
				<v-flex xs12 mb-3>
					<v-divider></v-divider>
				</v-flex>
				<v-flex xs12>
 					<v-card flat class="card-resultado pa-3">
 						<v-form v-model="validTemplate" ref="formTemplate" lazy-validation class="pa-3">		
						<v-layout row wrap>
							<v-flex xs12 md4 text-xs-left selected="false" mt-2>							
								<v-text-field
		            label="Nombre"
		            v-model="template.name"
		            :rules="[rules.required]"
		            outline							
								></v-text-field>
							</v-flex>
							<v-flex xs12 mb-3>
								<v-divider></v-divider>
							</v-flex>							
							<v-flex md8></v-flex>							
							<v-flex xs12>
								<v-layout row wrap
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
								    <v-flex md4>
											<v-autocomplete
							          :items="depFilter"
							          item-text="label"
							          v-model="route"
							          label="Ruta"														          
							          clearable
							          ref="selectplace"
								       >
									      <template slot="no-data">
									        <v-list-tile>
									          <v-list-tile-title>
									            Sin resultados
									          </v-list-tile-title>
									        </v-list-tile>
									      </template>																	        
										      <template
										        slot="item"
										        slot-scope="{ item, tile }"
										      >
										        <v-list-tile-avatar
										          color="indigo"
										          class="headline font-weight-light white--text"
										        >
										          {{ item.county ?  item.county.charAt(0)  : ''}}
										        </v-list-tile-avatar>
										        <v-list-tile-content>
										          <v-list-tile-title v-text="item.county"></v-list-tile-title>
										          <v-list-tile-sub-title v-text="item.name +', '+ item.country"></v-list-tile-sub-title>
										        </v-list-tile-content>
										        <v-list-tile-action>
										          <v-icon>mdi-coin</v-icon>
										        </v-list-tile-action>
										      </template>
						          </v-autocomplete> 
										</v-flex>






								    <v-flex xs12 md2 class="px-3">
										<v-text-field

												  label="Anticipación"
								          prepend-inner-icon="timer"
								          mask="###"
								          suffix="min"
								          v-model="tour.lead"
								          :rules="[rules.required]"
								        ></v-text-field>
								    </v-flex>	
								    <v-flex>
											<v-switch  v-model="tour.overbooking" color="fly"  label="Overbooking" class="ml-2"></v-switch>								    	
								    </v-flex>										    
									    <v-flex xs12 sm12 md1 lg1 style="padding: 10px 10px" text-xs-right>
									    	<v-btn icon class="mx-0" @click="deleteTour(tour)">
										    	<v-icon color="pink">delete</v-icon>
										  	</v-btn>
									    </v-flex>								    
									</v-layout>
							</v-flex>
						
						</v-layout>
	    			<v-btn
	    				fab 
	    				medium
		    		  @click.native="putNewTour()"
				      color="primary"
				      class="white--text mt-3"
				    >
				      <v-icon color="white">add</v-icon>
				    </v-btn>					    					
						</v-form>
						<v-flex xs12 my-3>
							<v-divider></v-divider>
						</v-flex>
		        <v-card-actions>
		        	<v-spacer></v-spacer>
		          <v-btn large class="white--text" color="buscar" @click="submit" :disabled="!isValid">Guardar</v-btn>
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
	    		depFilter: [],
	    		route: ''

	    	}
	  },
		  filters: {

		  },	  
	    computed: {
	      isValid () {
	       return true
	      }
	    },		  
	  watch: {
	  	searchInput(val){

	  	}
	  },
	 	methods: {	
			deleteTour(tour){
    		let tourList = _.filter(this.template.tours, (item) => {return item._id != tour._id});
    		let recofTourList = _.map(tourList, (item, index) => {
    			item._id = index;
    			return item;
    		});
    		this.template.tours = recofTourList;
			}, 		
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