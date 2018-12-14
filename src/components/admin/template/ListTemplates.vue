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
						<span class="headline">Plantillas de Horarios</span><br/>
						<span class="gris--text subheading">Listado de plantillas de horarios de salida</span><br/>
					</div>
				</v-flex>	
				<v-flex xs7>
			    <el-input 
			      placeholder="Buscar plantilla..."    
			      v-model="searchInput"
			      size='medium'
			      style="width:100%"

			      clearable
			    ></el-input>
				</v-flex>
				<v-flex xs2 text-xs-left pl-5>
					<span class="negro--text subheading highlighted">Plantillas</span><span class="ml-1 counter">{{listData.length}}</span>
				</v-flex>	
				<v-flex xs3 ma-0 pa-0 text-xs-right>
	       	 <v-btn medium to="new-template" color="primary">Nueva Plantilla</v-btn>		
				</v-flex>
				<v-flex xs12 mb-3>
					<v-divider></v-divider>
				</v-flex>
 				<v-flex xs12 mt-3>
				  <v-data-table
				    :headers="headers"
				    :items="listData"
				    hide-actions
				    class="elevation-1"
				    item-key="name"
				  >
			    <template slot="no-data">
			      <v-layout
			        my-3
			        justify-center
			        align-center
			        row wrap
			        class="box-no-result"
			       
			      >	
								<v-flex xs6 text-xs-center>
									<span class="title gris--text">Ninguna unidad de transporte encontrada</span>   					
								</v-flex>                              
			      </v-layout> 
			    </template>				  
				    <template slot="items" slot-scope="props">
				      <tr @click="props.expanded = !props.expanded">
				        <td class="text-xs-center">
				        	<span text-color="white">{{props.item.name}}</span>
				        </td>
								 <td>{{props.item.tours.length}}</td>				        
				        <td class="text-xs-left">{{ props.item.floor}}</td>
				        <td class="text-xs-right">
			
				        </td>        
				      </tr>
				    </template>
				    <template slot="expand" slot-scope="props" clas="xs12">
				      <v-card flat class="pa-5 transparent">					      	
									  <v-data-table
									    :headers="headersSub"
									    :items="props.item.tours"
									    hide-actions
									    class="card-resultado"
									    item-key="name"
									  >
								    <template slot="no-data">
								      <v-layout
								        my-3
								        justify-center
								        align-center
								        row wrap
								        class="box-no-result"
								       
								      >	
													<v-flex xs6 text-xs-center>
														<span class="title gris--text">Ninguna unidad de transporte encontrada</span>   					
													</v-flex>                              
								      </v-layout> 
								    </template>				  
									    <template slot="items" slot-scope="props">
									      <tr @click="props.expanded = !props.expanded">
									      	<td>{{props.item.departure}}</td>		
									        <td>
									        	<span text-color="white">{{props.item.name}}</span>
									        </td>
													<td>{{props.item.lead}} min</td>				        
									        <td class="text-xs-left">{{ props.item.overbooking == false ? 'No' : 'Sí'}}</td>       
									      </tr>
									    </template>
									  </v-data-table>
									 <v-card-actions mt-3>
									 	 <v-spacer></v-spacer>
					        	<v-btn color="transparent" flat small @click="">
					        		<v-icon small class="px-2" color="gris2">edit</v-icon><span class="gris2--text caption">editar</span>
					        	</v-btn>
					        	<v-btn color="transparent" flat small @click="deleteUnity(props.item)">
					        		<v-icon small class="px-2" color="gris2">delete</v-icon><span class="gris2--text caption">elimiar</span>
					        	</v-btn>					
					        </v-card-actions>						  
				      </v-card>
				    </template>
				  </v-data-table>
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
		name: 'list-unity-company',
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
	    		listData: [],
	        headers: [
	          {
	            text: 'Nombre Plantilla',
	            align: 'center',
	            sortable: true,
	            value: 'name'
	          },
	          { text: 'Número de tours', value: '', align: 'left', sortable: false },
	          { text: '', value: '', align: 'left',  sortable: false },
	          { text: '', value: '', align: 'left',  sortable: false },
	        ],
	        headersSub: [
	          {
	            text: 'Hora salida',
	            align: 'left',
	            sortable: true,
	            value: 'departure'
	          },
	          { text: 'Ruta', value: 'name', align: 'left', sortable: true },
	          { text: 'Aticipación', value: 'lead', align: 'left',  sortable: false  },
	          { text: 'Overbooking', value: 'overbooking', align: 'left',  sortable: false  }
	        ],	        
        	rules: {
          		required: (value) => !!value || 'Requerido',
		          numero_unico: (v) => this.existeNumero(v) || 'Ya existe este número'
        	},
	    		dialog:false,
	    		listDataOriginal: [],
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
	  		let result = _.filter(this.listDataOriginal, 
	  			function(o) 
	  				{ 
	  					return o.name.toLowerCase().indexOf(val.toLowerCase()) > -1  
	  				}
	  			);
				this.listData = result;
	  	}
	  },
	 	methods: {	
	 		cancel(){
				this.isVisbleNew = false;
				this.resetValues();
	 		},
	 		existeNumero(v){
	 		let result = _.find(this.listDataOriginal, (r)=>{return r.number == v});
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
					this.listData = company.templates;
					this.listDataOriginal = this.listData;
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