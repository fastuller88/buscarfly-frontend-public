<template>
	<v-layout wrap row>
		<v-flex sm6>
		  <places
		  	ref="lugares"
		    v-model="form.country.label"
		    :placeholder="Estación"
		    @change="handleChangePlace"
		    :options="optionsPlaces"
		    @suggestions="handleSuggestionsPlaces"
		    >
		  </places>
		</v-flex>
		<v-flex sm6>
		</v-flex>		
		<v-flex xs6>
			<div id="map" class="map"></div>						
		</v-flex>
		<v-flex>
			<v-layout wrap row>
				<v-flex>
          <v-text-field
            label="Solo"
            solo
          ></v-text-field>					
				</v-flex>	
				<v-flex>
          <v-text-field
            label="Solo"
            solo
          ></v-text-field>					
				</v-flex>	
				<v-flex>
          <v-text-field
            label="Solo"
            solo
          ></v-text-field>					
				</v-flex>	
				<v-flex>
          <v-text-field
            label="Solo"
            solo
          ></v-text-field>					
				</v-flex>													
			</v-layout>
		</v-flex>
		<v-flex xs 12>
			<v-btn color="fly">Guardar</v-btn>
		</v-flex>
	</v-layout>																
</template>

<script>
	require('../../../../static/css/style.css')
	import { HTTP, MBOX_ACC_TOKEN, PLACES_ALGOLIA_TOKEN, PLACES_ALGOLIA_API_ID } from '../../../app.config';
	import store from '../../../store'
	import { _ } from 'underscore';
	import Places from 'vue-places'
	export default {    
		components: {	 
		},
		props: [],
	    data () { 
	    	return {
		      form: {
		        country: {
		          label: null,
		          data: {},
		          optionsPlaces: null,
		        },
		      }, 	    		

	    	}
	    },
	    mounted(){
	    	this.mboxMap = L.mapbox.map('map', 'mapbox.streets').setView([0, 0], 1);
	    	this.optionsPlaces = {apiKey : PLACES_ALGOLIA_TOKEN, aroundLatLngViaIP : true, language: 'es', appId: PLACES_ALGOLIA_API_ID};
	    },
	    created(){
	    	L.mapbox.accessToken = MBOX_ACC_TOKEN;
	    	this.initialize();	    	

	    },
	    methods:{
    		handleSuggestionsPlaces(e){
					console.log(e)
			    if (e.suggestions.length === 0) {
			      return;
			    }
			    console.log(e)

    		},	    	
    		handleChangePlace(val){
					this.form.country.data = val 
					if(val.value){			
            let addressParse  = { 
						  administrative: val.administrative,
						  city: val.type =='city' ? val.name : val.city,
						  country: val.country,
						  countryCode: val.countryCode,
						  county: val.county,
						  latlng: val.latlng,
						  name:  val.name,
						  suburb: val.suburb,
						  type: val.type,
						  value: val.value
            }						
						this.$refs.lugares.placesAutocomplete.setVal("");
						//this.$refs.lugares.placesAutocomplete.destroy()

					}
    		},    		
	    }
	  };
</script>

<style>
	
</style>