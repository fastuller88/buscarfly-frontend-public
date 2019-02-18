<template>
	<div id="NewPrice">
		<Menu class="mb-4"></Menu>
		<div class="container-lg">
		<v-container grid-list-md>

			<v-layout row wrap
        justify-center
        align-center
			>
				<v-flex xs12 mb-2>
					<div>
            <router-link :to="COMPANY_DOMAIN+'/admin'" class="headline link">
              Administración /
            </router-link>  						
						<span class="headline">Nuevo modelo de precios</span><br/>
						<span class="gris--text subheading">Agrega nuevos precios a una ruta</span><br/>
					</div>
				</v-flex>
				<v-flex xs12 mb-3>
					<v-divider></v-divider>
				</v-flex>
				<v-flex xs12  mb-4>
 					<v-card flat class="card-resultado pa-3">
						<v-layout row wrap>
							<v-flex xs12 md12 text-xs-left mt-1 mb-2>
								<v-icon small color="primary">timeline</v-icon><span class="highlighted subheading"> Selecciona la ruta a la que quieres agregar modelos de precios</span>
							</v-flex>

					    <v-flex md12>
								<v-autocomplete
								 	single-line
									outline
									return-object
									@input="handleChangeRoute"
									:rules="[rules.required]"
				          :items="listRoutes"
				          v-model="rutaSelectedCombo"
				          item-text="name"
				          label="Ruta ..."
				          clearable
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
							          {{ item.name ?  item.name.charAt(0)  : ''}}
							        </v-list-tile-avatar>
							        <v-list-tile-content>
							          <v-list-tile-title v-text="item.name"></v-list-tile-title>
							          <v-list-tile-sub-title v-text="item.trayecto"></v-list-tile-sub-title>
							          <v-list-tile-sub-title class="caption" v-text="item.trayecto_corto"></v-list-tile-sub-title>
							        </v-list-tile-content>
							        <v-list-tile-action>
							          <v-icon>mdi-coin</v-icon>
							        </v-list-tile-action>
							      </template>
			          </v-autocomplete>
							</v-flex>
						</v-layout>
<!-- 		        <v-card-actions class="mt-2">
		        	<v-spacer></v-spacer>
		          <v-btn class="white--text" color="buscar" @click="$router.push('/admin/route/'+rutaSelectedCombo._id+'/prices/new')" :disabled="!rutaSelectedCombo">Continuar</v-btn>
		        </v-card-actions> -->
		      </v-card>
				</v-flex>

			</v-layout>
		</v-container>
	</div>
</div>
</template>

<script>
  import { _ } from 'underscore'
import Menu from '../Menu'
import axios from 'axios'
import { HTTP, MBOX_ACC_TOKEN } from '../../../app.config'
import store from '../../../store'
require('../../../../static/css/style.css')
export default {
  name: 'new-price-company',
  components: {
	    Menu,

},
  data () {
	    	return {
	    		COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
        	rules: {
          		required: (value) => !!value || 'Requerido',
		          existe_codigo: (v) => this.existeCodigo(v) || 'Ya existe este código',
		          cantidad: (v, active) => {
		          	if (active)		          		{
              if (v > 0) return true
		          		else return 'Valor cero'
            }		          	else return true
		          }
        	},

	    	 	listRoutes: [],
	    	 	routeSelected: [],
	    	 	rutaSelectedCombo: '',
	    		trayectos: [],
	    		trayectosOriginal: [],
	    		searchInput: '',
	    		companyId: null,

	    	}
	  },
	  computed: {

	  },
	  watch: {
	  },
	 	methods: {
	 			goto () {

     this.$router.push(this.COMPANY_DOMAIN+`/admin/route/${this.routeSelected.name}/prices`)
	 			},


     handleChangeRoute () {
     	console.log(this.rutaSelectedCombo)
 			this.routeSelected = this.rutaSelectedCombo;
 			this.$router.push(this.COMPANY_DOMAIN+'/admin/route/'+this.rutaSelectedCombo._id+'/prices/new')

  },



    	cargarCompany () {
      HTTP.get(`company/find/${this.companyId}`)
				.then(response => {
  let company = response.data
  this.listRoutes = company.routes
})
				.catch(e => {
  console.log(e)
})
    	}
	  },
	  created () {
      this.companyId = localStorage.getItem('companyId')
      this.cargarCompany()
	  },
	  mouted () {

	  }
}
</script>

<style>

</style>