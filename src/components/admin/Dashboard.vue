<template>
  	<v-layout row wrap
  	>
  	<v-flex xs12 sm12 md4 lg3 px-3 text-text-center>
  		<v-card class="white pa-3">
	      <v-flex
	        xs12
	        text-xs-center
	        layout
	        align-center
	        justify-center
	        mb-5
	      >
	        <v-avatar
	          
	          size="200"
	          class="grey lighten-4"
	        >
	          <img src="/static/img/logo.svg" alt="avatar">
	        </v-avatar>  			
	      </v-flex>

	      <v-flex>
	        <v-text-field
	          label="Nombre Empresa"
	          :value="data.cooperativa"
	        ></v-text-field>
	      </v-flex>  
	      
	      <v-flex>
	        <v-text-field
	          label="Email"
	          :value="data.email"
	          disabled
	        ></v-text-field>	              	
	      </v-flex>

	      <v-flex>
	        <v-text-field
	          label="Dirección"
	          :value="data.direccion"
	        ></v-text-field>
	      </v-flex>  

	      <v-flex>
	        <v-text-field
	          label="Teléfono"
	          :value="data.telefono"
	        ></v-text-field>
	      </v-flex>  	      

	      <v-flex text-xs-center>
					<v-btn color="fly" dark @click.stop="updateInfoCompany">Actualizar datos empresa</v-btn>
	      </v-flex>  		      
	           	

  		</v-card>
  	</v-flex>
  	<v-flex xs12 sm12 md8 lg9 pl-2 pr-4>
  		<v-card flat height="800">
  				<v-toolbar dense flat class="primary" dark>					
					<v-spacer></v-spacer>
					<v-toolbar-title>Administrador</v-toolbar-title>
				</v-toolbar>
	    	<v-container fluid grid-list-lg>
	      		<v-layout row wrap justify-center>

			          <v-flex xs12 lg xl3 sm4>

								<v-card to="" class="buscar">		
						      <v-flex xs12 text-xs-left class="white--text">									
										<span class="title">Boletería</span>
									</v-flex>													
						      <v-flex xs12 text-xs-center >									
										<img src="static/img/ilustraciones/undraw_select_13cv.svg" height="120px" />
									</v-flex>
	                <v-card-actions>
	                  <v-spacer></v-spacer>
	                  <v-btn color="primary" dark to="admin/schedule/search">
	                  	Reservar <v-icon class="ml-2">check</v-icon>
	                  </v-btn>
	                  <!-- <v-btn icon>
	                    <v-icon>list</v-icon>
	                  </v-btn> -->
	                  <!-- <v-btn icon>
	                    <v-icon>share</v-icon>
	                  </v-btn> -->
	                </v-card-actions>
			          </v-card>
			          </v-flex>
	      			<v-flex xs12 lg xl3 sm4>
								<v-card to="" class="blue">		
						      <v-flex xs12 text-xs-left class="white--text">									
										<span class="title">Rutas</span>
									</v-flex>									
						      <v-flex xs12 text-xs-center>									
										<img src="static/img/ilustraciones/undraw_map_primary.svg" height="120px" />
									</v-flex>
	                <v-card-actions>
	                  <v-spacer></v-spacer>
	                  <v-btn color="primary" dark to="admin/routes/new">
	                  	Nueva<v-icon class="ml-2">add</v-icon>
	                  </v-btn>
	                  <v-btn color="primary" dark to="admin/routes/new">
	                  	Rutas<v-icon class="ml-2">edit</v-icon>
	                  </v-btn>	                  
	                  <!-- <v-btn icon>
	                    <v-icon>list</v-icon>
	                  </v-btn> -->
	                  <!-- <v-btn icon>
	                    <v-icon>share</v-icon>
	                  </v-btn> -->
	                </v-card-actions>
			          </v-card>
			         </v-flex>			          

	      			<v-flex xs12 lg xl3 sm4>
								<v-card to="" class="verde">
						      <v-flex xs12 text-xs-left class="white--text">									
										<span class="title">Estadísticas</span>
									</v-flex>														
						      <v-flex xs12 text-xs-center>									
										<img src="static/img/ilustraciones/undraw_statistics_ctoq.svg" height="120px" />
									</v-flex>
	                <v-card-actions>
	                  <v-spacer></v-spacer>
	                  <v-btn color="primary" dark to="admin/routes/new">
	                  	Ver<v-icon class="ml-2">remove_red_eye</v-icon>
	                  </v-btn>	                  
	                  <!-- <v-btn icon>
	                    <v-icon>list</v-icon>
	                  </v-btn> -->
	                  <!-- <v-btn icon>
	                    <v-icon>share</v-icon>
	                  </v-btn> -->
	                </v-card-actions>
			          </v-card>
			         </v-flex>	

			          <v-flex xs12 lg xl3 sm4>
	
			          </v-flex>
				</v-layout>
			</v-container>	
		</v-card>			
  	</v-flex>



	</v-layout>
</template>

<script>

  import { URLWEB, HTTP } from '../../app.config';
  export default {
  	name: 'dashboard',
  	data () {
  		return {
  			data:{}
  		}
  	},
    methods: {
      updateInfoCompany() {

      	console.log(this.data)

	      HTTP.put('admin/company/'+this.data)
    		.then(response => {
    			console.log(response)
    		})	      	
      }
		 }, 		
	    mounted(){
	  			const idCompany = localStorage.getItem('company')

		      HTTP.get('admin/company/'+idCompany)
	    		.then(response => {
	    			console.log(response)
	    			this.data = response.data.company
	    		})
	  	}
  	}
</script>
