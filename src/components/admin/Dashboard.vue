<template>
  	<v-layout column>
		<v-toolbar>
			<v-spacer></v-spacer>
			<v-toolbar-title>Administrador</v-toolbar-title>
		</v-toolbar>

    	<v-container fluid grid-list-xl style="max-width:95%">
      		<v-layout row wrap justify-center>

      			<v-flex xs12 lg xl3 sm4>
					<v-card hover to="">				        
		                <v-card-media src="./static/img/img_ciudades/cuenca2.jpg" height="200px">
		                  <v-container fill-height fluid>
		                    <v-layout fill-height>
		                      <v-flex xs12 align-end flexbox>
		                        <span class="headline white--text">Rutas</span>
		                      </v-flex>
		                    </v-layout>
		                  </v-container>
		                </v-card-media>
		                <v-card-actions>
		                  <v-spacer></v-spacer>
		                  <v-btn color="primary" dark to="admin/routes/new">
		                  	Nueva Ruta<v-icon>add</v-icon>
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
					<v-card hover>				        
		                <v-card-media src="./static/img/img_ciudades/cuenca2.jpg" height="200px">
		                  <v-container fill-height fluid>
		                    <v-layout fill-height>
		                      <v-flex xs12 align-end flexbox>
		                        <span class="headline white--text">Reservas</span>
		                      </v-flex>
		                    </v-layout>
		                  </v-container>
		                </v-card-media>
		                <v-card-actions>
		                  <v-spacer></v-spacer>
		                  <v-btn icon>
		                    <v-icon>favorite</v-icon>
		                  </v-btn>
		                  <v-btn icon>
		                    <v-icon>bookmark</v-icon>
		                  </v-btn>
		                  <v-btn icon>
		                    <v-icon>share</v-icon>
		                  </v-btn>
		                </v-card-actions>
		              </v-card>
		          </v-flex>

		          <v-flex xs12 lg xl3 sm4>
					<v-card hover>				        
		                <v-card-media src="./static/img/img_ciudades/cuenca2.jpg" height="200px">
		                  <v-container fill-height fluid>
		                    <v-layout fill-height>
		                      <v-flex xs12 align-end flexbox>
		                        <span class="headline white--text">Horarios</span>
		                      </v-flex>
		                    </v-layout>
		                  </v-container>
		                </v-card-media>
		                <v-card-actions>
		                  <v-spacer></v-spacer>
		                  <v-btn icon>
		                    <v-icon>favorite</v-icon>
		                  </v-btn>
		                  <v-btn icon>
		                    <v-icon>bookmark</v-icon>
		                  </v-btn>
		                  <v-btn icon>
		                    <v-icon>share</v-icon>
		                  </v-btn>
		                </v-card-actions>
		              </v-card>
		          </v-flex>
			</v-layout>
		</v-container>
	</v-layout>
</template>

<script>
  export default {
  	name: 'dashboard',
  	data () {
  		return {};
  	}
  }
</script>
