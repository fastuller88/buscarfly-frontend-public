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
					<span class="negro--text subheading highlighted">Precios</span><span class="ml-1 counter">{{trayectos.length}}</span>

				</v-flex>	
				<v-flex xs3 ma-0 pa-0 text-xs-right>
	       	 <v-btn medium @click.native="$router.push('/admin/price/new-price')" color="primary">Nuevo Precio</v-btn>		
				</v-flex>
				<v-flex xs12 mb-3>
					<v-divider></v-divider>
				</v-flex>

				<v-flex xs12 v-for="trayecto in trayectos" :key="trayecto._id">
					<ViewCardRoute :trayecto="trayecto" @delete="deleteRoute($event)"></ViewCardRoute> 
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
									<span class="title gris--text">Ningun grupo de precios encontradao</span>   					
								</v-flex>                              
			      </v-layout> 
			    </v-flex>  				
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
	    	 	listRoutes: [],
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
	    	formatDollars(price) {
		      if (price != '') {
		        var num = price;
		        
		        num = Number(num);
		                
		        var countDecimals = function (value) {
		          if(Math.floor(value) === value) return 0;
		          return value.toString().split(".")[1].length || 0; 
		        }
		        
		        var decimal = countDecimals(num);
		        
		        if (decimal < 2) {
		          num = num.toFixed(2)
		        }
		        
		        if (decimal > 2) {
		          num = num.toFixed(decimal)
		        }
		        
		        if (parseInt(num) < 1) {
		          num = "." + String(num).split(".")[1];
		        }

		         return num;
		      }
		    },		 		
	    stripTheGarbage(e) {
	      if (e.keyCode < 48 && e.keyCode !== 46 || e.keyCode > 59) {
	        e.preventDefault()
	      }
	    },   	 		
  		handleChangeRoute(){
  			this.routeFilter = this.listRoutes;
  			if(this.rutaSelectedCombo){
    			this.routeSelected = _.find(this.listRoutes, routem =>{
    				return routem.name == this.rutaSelectedCombo;


    			});		
				}	
				this.resetValues();
				this.putNewTypesPrice();	
				console.log(this.routeSelected.name)			
				
  		},	 		 
  		resetValues	(){
  			this.prices = {
  					_id: '',
	    	 		name: '',
	    	 		currency: 'USD',	 
	    	 		types: []   	 		
	    	 	};

	    	 this.listTrackPrices = []

  		},	
	 		cancel(){
				this.isVisbleNew = false;
				this.resetValues();
	 		},	 		
	 		existeNumero(v){
		 		let result = _.find(this.listUnitysOriginal, (r)=>{return r.number == v});
		 		let r = result ? true : false;
		 		return !r 
	 		},	 		
	  	submit(){
	  		console.log(this.listTrackPrices)
	  	},
	 		newElement(){
	 			//this.resetValues();
	 			this.isVisbleNew = true;
	 			//this.getRandom();
	 		},		 		
 	 		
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
			putNewTypesPrice(){

	    	let types = [
		    	 		{name: 'default', description:'Ventanilla', types:{adult : 0.00, child: 0.00, senior: 0.00, special: 0.00}},
		    	 		{name: 'angecy', description:'Agencia', types:{adult : 0.00, child: 0.00, senior: 0.00, special: 0.00}},
		    	 		{name: 'point', description:'Puntos de venta', types:{adult : 0.00, child: 0.00, senior: 0.00, special: 0.00}}
		    	 	];			

				//this.prices.types = types;		    	 		
				_.each(this.routeSelected.tracks, (track, idx)=>{
					let pri = {
		    	 		_id: idx,
		    	 		name: this.priceName,
		    	 		isBooking: false,
		    	 		currency: 'USD',	 
		    	 		types: [
			    	 		{name: 'default', active:true, description:'Ventanilla', types:{adult : 0.00, child: 0.00, senior: 0.00, special: 0.00}},
			    	 		{name: 'internet', active:true, description:'Internet', types:{adult : 0.00, child: 0.00, senior: 0.00, special: 0.00}},
			    	 		{name: 'angecy', active:false,  description:'Agencia', types:{adult : 0.00, child: 0.00, senior: 0.00, special: 0.00}},
			    	 		{name: 'point', active:false, description:'Puntos de venta', types:{adult : 0.00, child: 0.00, senior: 0.00, special: 0.00}}
		    	 	] 					
					}
					this.listTrackPrices.push(pri);
					this.priceDefault.push([])
					console.log(this.priceDefault)
				});

				//console.log(this.listTrackPrices)
				
	    	 	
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
					this.listRoutes = company.routes;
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