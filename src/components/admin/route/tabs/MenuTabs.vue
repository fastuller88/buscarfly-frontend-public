<template>
  	<div id="menuTabs" class="greygit">
			<div class="container-lg">
	  		<div>
					<v-layout row wrap
						pt-4
					>	
						<v-flex xs12>
							<span class="primaryold--text headline">{{data.name}}</span><br/>
							<span class="body-1">{{data.trayecto}}</span><br/>
							<span class="caption grey--text">{{data.trayecto_corto}}</span>
						</v-flex>
						<v-flex xs12 pt-4>
						  <v-tabs  
						  grow 
						  color="greygit"
						  v-model="activeted"
						  >
						   <v-tab>
									<span class="negro--text body-1"><v-icon small color="primary">timeline</v-icon> Ruta</span>
						    </v-tab>
						   <v-tab>
								<span class="negro--text body-1"><v-icon small color="primary">attach_money</v-icon> Precios</span>
						    </v-tab>	
						   <v-tab>
								<span class="negro--text body-1"><v-icon small color="primary">calendar_today</v-icon> Templates</span>
						    </v-tab>						    
						   <v-tab>
								<span class="negro--text body-1"><v-icon small color="primary">calendar_today</v-icon> Horarios</span>
						    </v-tab>						    					    
						  </v-tabs>					  					
						</v-flex>
					</v-layout>
		
				</div>				
			</div>  		
   	</div>
</template>

<script>
  require('../../../../../static/css/style.css')
	import { _ } from 'underscore';
	import axios from 'axios';
	import { HTTP, MBOX_ACC_TOKEN } from '../../../../app.config';
	import store from '../../../../store'
	export default {
		name: 'menu-tabs-company',
		props: ['active', 'data'],
		components: {
		},
		data () {
	    	return {
	    		activeted: this.active,
	    	}
	  },
	  methods:{
	  	goto(){

	  	},
	  },
	};
</script>

<style scoped>
	.reponav-item{
		border: 1px solid transparent;
		border-radius: 3px 3px 0 0;
		border-top: 3px solid transparent;
		float: left;
		padding: 7px 15px 8px;
		color: #586069;
	}	
	.reponav-item.selected{
		background-color:#fff;
		border-color: #e36209 #e1e4e8 transparent;
		color:#24292e;
	}
	a {
		text-decoration: none;
	}
</style>