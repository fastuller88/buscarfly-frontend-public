<template>
	<div id="timeTable">
		<Menu class="mb-4"></Menu>
		<div class="container-lg">	
		<v-container grid-list-md>
			<v-layout row wrap 
        justify-center
        align-center
			>	
				<v-flex xs12 mb-3>
					<div class="subhead">
						<span class="headline">TimeTable</span><br/>
						<span class="gris--text subheading">Listado de unidades de transporte que has ingresado</span><br/>
					</div>
				</v-flex>	
				<v-flex xs7>
			    <el-input 
			      placeholder="Buscar unidad..."    
			      v-model="searchInput"
			      size='medium'
			      style="width:100%"
			      clearable
			    ></el-input>
				</v-flex>
				<v-flex xs2 text-xs-left pl-5>
					<span class="negro--text subheading highlighted">Unidades</span><span class="ml-1 counter">{{listUnitys.length}}</span>
				</v-flex>	
				<v-flex xs3 ma-0 pa-0 text-xs-right>
	       	 <v-btn medium @click="newUnity" color="primary">Nueva Unidad</v-btn>		
				</v-flex>
				<v-flex xs12 mb-3>
					<v-divider></v-divider>
				</v-flex>
			</v-layout>
		</v-container>
	</div>
    <v-dialog v-model="dialog" max-width="500" persistent>
      <v-card>
        <v-card-title class="headline">Aviso</v-card-title>
        <v-card-text><span>¿Esta seguro de elimnar la unidad de trasporte </span><span class="highlighted">{{toDelete.number}}</span><span class="body-1">?</span></v-card-text>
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
  var _ = require('lodash');
	//import ViewCardRoute from './ViewCardRoute'  
	import Menu from '../Menu'
	import axios from 'axios';
	import { HTTP, MBOX_ACC_TOKEN } from '../../../app.config';	
	import store from '../../../store'
	export default {
		name: 'time-table',
		components: {
	    Menu,
	    //ViewCardRoute	
		},
		data () {
	    	return {
	    		color: ['#00A0B0','#CC333F','#EB6841','#EDC951','#42C916', '#9FF9F0', '#F77692','#4AE2BC','#54FFB4','#BCE2FF','#F7B2CE','#5EED78','#2EEAE1','#BA13DB','#F271DA','#29AD3D','#1B79B7','#F7DC62','#8437D6','#22B5A8','#5698B1','#FDB8BD','#FF4D9A','#D92976','#22B857','#151FD2','#8A50F9','#E4DB7A','#3064F7','#C225A3'],
	    		backgroundChip: 'citrus',
	    		isVisbleNew: false,
	    	  items: ['Uno', 'Dos'],
	    	  form:{
	    	  	number:'',
	    	  	owner: '',
	    	  	floor: 'Uno',
	    	  	color: '',
	    	  	seats: []
	    		},
	    		seatsFloorOne:'',
	    		seatsFloorSecond:'',
	    		listUnitys: [],
	        headers: [
	          {
	            text: 'Número Unidad',
	            align: 'center',
	            sortable: true,
	            value: 'number'
	          },
	          { text: 'Nombre Propietario', value: 'owner', align: 'left' },
	          { text: 'Pisos', value: 'floor', align: 'left' },
	          { text: 'Número de asientos', value: 'carbs', align: 'center', sortable: false },
	          { text: '', value: '', align: 'left' }
	        ],
        	rules: {
          		required: (value) => !!value || 'Requerido',
		          numero_unico: (v) => this.existeNumero(v) || 'Ya existe este número'
        	},
	    		dialog:false,
	    		listUnitysOriginal: [],
	    		searchInput: '',
	    		toDelete: '',
	    		companyId: null,
	    	}
	  },
		  filters: {

		  },	  
	    computed: {
	      isValid () {
	        return (
          	this.form.number &&
          	this.form.owner &&
          	this.form.floor &&
          	this.form.color &&
          	this.seatsFloorOne &&
          	(this.seatsFloorSecond || this.form.floor == 'Uno')
	        )
	      }
	    },		  
	  watch: {

	  	searchInput(val){
	  		let result = _.filter(this.listUnitysOriginal, 
	  			function(o) 
	  				{ 
	  					return o.owner.toLowerCase().indexOf(val.toLowerCase()) > -1 || String(o.number).indexOf(String(val)) > -1  
	  				}
	  			);
				this.listUnitys = result;
	  	}
	  },
	 	methods: {	
	 		cancel(){
				this.isVisbleNew = false;
				this.resetValues();
	 		},
	 		existeNumero(v){
	 		let result = _.find(this.listUnitysOriginal, (r)=>{return r.number == v});
	 		let r = result ? true : false;
	 		return !r 
	 		},
	    toUppercase: function(v) {
	    	//console.log(v)
	     this.form.owner = this.form.owner.toUpperCase();
	    },	 		
			resetValues(){
	    	this.form = {
	    	  	number:'',
	    	  	owner: '',
	    	  	floor: 'Uno',
	    	  	color: '',
	    	  	seats: []
	    		};	
	    		this.seatsFloorOne = "";
	    		this.seatsFloorSecond = "";			
			},	 		
	 		submit(){

	 			let seatsOne = {floor: 'Uno', number: this.seatsFloorOne}
	 			let seatsSecond = {floor: 'Dos', number: this.seatsFloorSecond}
	 			this.form.seats.push(seatsOne)
	 			if(this.form.floor == "Dos")
	 				this.form.seats.push(seatsSecond)
	 			this.form.owner = this.form.owner.toUpperCase();
	 			let data = {
					companyId: this.companyId,
					transports: this.form
    		}
				this.isVisbleNew = false;
    		HTTP.post('admin/transport/new', data).then((res) => {
    				if(res.status==200){
    					this.isVisbleNew = false;
    					this.resetValues();
    					this.cargarCompany();
    				}
    			})
    			.catch((err) => {
    				console.log(err);
    			});  
	 		},
	 		newUnity(){
	 			this.resetValues();
	 			this.isVisbleNew = true;
	 			this.getRandom();
	 		},
      getRandomInt (min, max) {
        min = Math.ceil(min)
        max = Math.floor(max)
        return Math.floor(Math.random() * (max - min + 1)) + min
      },
      getRandom () {
        this.form.color = this.backgroundChip = this.color[this.getRandomInt(0,this.color.length)]
      },  	 			
    	deleteUnity(unity){
    		console.log(unity)
    		this.toDelete = unity
    		this.dialog = true
   		
    	},	
    	confirmDelete(){
      		HTTP.post('admin/transport/delete', {
      			transport: this.toDelete, 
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
			this.cargarCompany()
	  },
	  mouted(){
	  	
	  }	
	}
</script>

<style>
	
</style>