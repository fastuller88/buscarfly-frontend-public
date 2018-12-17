<template>
	<div id="listPrices">
		<Menu class="mb-4"></Menu>
		<div class="container-lg">
		<v-container grid-list-md>
			<v-layout row wrap
        justify-center
        align-center
			>
				<v-flex xs12 mb-3>
					<div class="subhead">
						<span class="headline">Grupos de precios</span><br/>
						<span class="gris--text subheading">Listado de precios de tus rutas</span><br/>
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
					<span class="negro--text subheading highlighted">Precios</span><span class="ml-1 counter">{{data.length}}</span>

				</v-flex>
				<v-flex xs3 ma-0 pa-0 text-xs-right>
	       	 <v-btn medium @click.native="$router.push('/admin/price/new-price')" color="primary">Nuevo Precio</v-btn>
				</v-flex>
				<v-flex xs12 mb-3>
					<v-divider></v-divider>
				</v-flex>

				<v-flex xs12 v-for="route in data" :key="route._id">
					<v-flex xs12 v-for="price in route.tracks[0].prices">
					{{price.name}} - {{route.name}}
					</v-flex>
				</v-flex>
<!-- 				<v-flex xs12 pa-2>
			      <v-layout v-if="route.length==0"
			        my-3
			        justify-center
			        align-center
			        row wrap
			        class="box-no-result"
			      >
								<v-flex xs6 text-xs-center>
									<span class="title gris--text">Ningun grupo de precios encontradao</span>
								</v-flex>
			      </v-layout>
			    </v-flex> -->
			</v-layout>
		</v-container>
	</div>
    <v-dialog v-model="dialog" max-width="500" persistent>
      <v-card>
        <v-card-title class="headline">Aviso</v-card-title>
        <v-card-text><span>¿Esta seguro de elimnar la ruta </span><span class="highlighted">{{toDelete}}</span><span class="body-1">?</span></v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="fly" flat="flat" @click.native="dialog=false">Cancelar</v-btn>
          <v-btn color="fly" flat="flat" @click.native="confirmDelete">Aceptar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
</div>
</template>

<script>
  require('../../../../static/css/style.css')
	import { _ } from 'underscore';
	import ViewCardRoute from '../route/ViewCardRoute'
	import Menu from '../Menu'
	import axios from 'axios';
	import { HTTP, MBOX_ACC_TOKEN } from '../../../app.config';
	import store from '../../../store'
	export default {
		name: 'list-prices-company',
		components: {
	    Menu,
	    ViewCardRoute
		},
		data () {
	    	return {
	    		isVisbleNew: false,
	    	  form:{
	    	  	number:'',
	    	  	owner: '',
	    	  	floor: 'Uno',
	    	  	color: '',
	    	  	seats: []
	    		},
        	rules: {
          		required: (value) => !!value || 'Requerido',
		          numero_unico: (v) => this.existeNumero(v) || 'Ya existe este número'
        	},
	    	  items: ['Uno', 'Dos'],
	    	  isValid: true,
	    	 	data: [],
	    	 	validMoney: false,
	    	 	routeSelected: [],
	    	 	rutaSelectedCombo: '',
	    	 	listTrackPrices:[],
	    	 	prices:{
	    	 		_id: '',
	    	 		name: '',
	    	 		currency: 'USD',
	    	 		types: []
	    	 	},
	    		dialog:false,
	    		priceName: '',
	    		priceDefault:[],
	    		trayectos:[],
	    		trayectosOriginal: [],
	    		searchInput: '',
	    		toDelete: '',
	    		companyId: null,
	    		tour: '',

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
    	deleteRoute(trayecto){
    		this.toDelete = trayecto
    		this.dialog = true

    	},
    	confirmDelete(){
      		HTTP.post('routes/delete', {
      			trayecto: this.toDelete,
      			companyId: this.companyId,
      		}).then((res) => {
      				if(res.status==200){
      					this.dialog = false
      					this.cargarCompany()
      				}
      			})
      			.catch((err) => {
      				console.log(err);
      			});
    	},
    	cargarCompany(){
				HTTP.get(`company/find/${this.companyId}`)
				.then(response => {
					let company = response.data
					this.data = company.routes;
				})
				.catch(e => {
					console.log(e)
				})

    	}
	  },
	  created(){
			this.companyId = localStorage.getItem('companyId')
			this.cargarCompany();
	  },
	  mouted(){

	  }
	};
</script>

<style>

</style>