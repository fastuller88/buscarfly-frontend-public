<template>
	<div id="listRoutesCompany">
		<Menu class="mb-4"></Menu>
		<div class="container-lg">	
		<v-container grid-list-md>
			<v-layout row wrap 
        justify-center
        align-center
			>	
				<v-flex xs12 mb-3>
					<div class="subhead">
						<span class="headline">Unidades</span><br/>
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
					<span class="negro--text subheading highlighted">Unidades</span><span class="ml-1 counter">{{trayectos.length}}</span>
				</v-flex>	
				<v-flex xs3 ma-0 pa-0 text-xs-right>
	       	 <v-btn medium @click="newUnity" color="primary">Nueva Unidad</v-btn>		
				</v-flex>
				<v-flex xs12 mb-3>
					<v-divider></v-divider>
				</v-flex>
				<v-flex xs12 v-show="isVisbleNew">
					<v-card flat class="card-resultado pa-3">
						<v-layout row wrap>
							<v-flex xs12 text-xs-left selected="false">
								<v-chip :color="backgroundChip" text-color="white">{{form.number == '' ? '###' : form.number}}</v-chip>
							</v-flex>
							<v-flex xs2>
								<v-text-field
		            label="N° Unidad"
		            v-model="form.number"
		            outline							
								></v-text-field>
							</v-flex>
							<v-flex xs5>
								<v-text-field
		            label="Nombre propietario"
		            v-model="form.owner"
		            outline							
								></v-text-field>
							</v-flex>		
							<v-flex xs2>
				        <v-select
				          :items="items"
				          v-model="form.floor"
				          label="Pisos"
				          outline
				        ></v-select>
							</v-flex>	
							<v-flex xs3>
								<v-text-field
								v-model="seatsFloorOne"
		            label="Cantidad de asientos 1er piso"
		            outline							
								></v-text-field>
							</v-flex xs2>	
							<v-flex xs9>
							</v-flex>				
							<v-flex xs3 v-if="form.floor == 'Dos'">
								<v-text-field
								v-model="seatsFloorSecond"
		            label="Cantidad de asientos 2do piso"
		            outline							
								></v-text-field>
							</v-flex>																													
						</v-layout>
		        <v-card-actions>
		        	<v-spacer></v-spacer>
		          <v-btn  color="gris3"  @click="isVisbleNew = false">Cancelar</v-btn>
		          <v-btn dark color="buscar" @click="isVisbleNew = false">Guardar</v-btn>
		        </v-card-actions>
		      </v-card>						
				</v-flex>

				<v-flex xs12 mt-3>
				  <v-data-table
				    :headers="headers"
				    :items="desserts"
				    item-key="name"
				    hide-actions
				    class="elevation-1"
				  >
			    <template slot="no-data">
			      <v-alert :value="true" color="error" icon="warning">
			        Sorry, nothing to display here :(
			      </v-alert>
			    </template>				  
				    <template slot="items" slot-scope="props">
				      <tr>
				        <td class="text-xs-center">
				        	<v-chip :color="backgroundChip" text-color="white">{{form.number}}</v-chip>
				        </td>
								 <td>{{ props.item.name }}</td>				        
				        <td class="text-xs-left">{{ props.item.fat }}</td>
				        <td class="text-xs-center">{{ props.item.carbs }}</td>
				        <td class="text-xs-right">
				        	<v-btn color="transparent" flat small @click="props.expanded = !props.expanded">
				        		<v-icon small class="px-2" color="gris2">edit</v-icon><span class="gris2--text caption">editar</span>
				        	</v-btn>
				        	<v-btn color="transparent" flat small @click="props.expanded = !props.expanded">
				        		<v-icon small class="px-2" color="gris2">delete</v-icon><span class="gris2--text caption">elimiar</span>
				        	</v-btn>				
				        </td>        
				      </tr>
				    </template>
				    <template slot="expand" slot-scope="props">
				      <v-card flat>
				        <v-card-text>Peek-a-boo!</v-card-text>
				      </v-card>
				    </template>
				  </v-data-table>
				</v-flex>
	
				<v-flex xs12 v-for="trayecto in trayectos" :key="trayecto._id">
					<!-- <ViewCardRoute :trayecto="trayecto" @delete="deleteRoute($event)"></ViewCardRoute>  -->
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
									<span class="title gris--text">Ninguna ruta encontrada</span>   					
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
  var _ = require('lodash');
	//import ViewCardRoute from './ViewCardRoute'  
	import Menu from '../Menu'
	import axios from 'axios';
	import { HTTP, MBOX_ACC_TOKEN } from '../../../app.config';	
	import store from '../../../store'
	export default {
		name: 'list-routes-company',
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
	    	  	seats: {floor: '', number: 0}
	    		},
	    		seatsFloorOne:'',
	    		seatsFloorSecond:'',
        headers: [
          {
            text: 'Número Unidad',
            align: 'center',
            sortable: true,
            value: 'name'
          },
          { text: 'Nombre Propietario', value: 'owner', align: 'left' },
          { text: 'Pisos', value: 'floor', align: 'left' },
          { text: 'Número de asientos', value: 'carbs', align: 'center' },
          { text: '', value: '', align: 'left' }
        ],
        desserts: [
          {
            value: false,
            name: 'Frozen Yogurt',
            calories: 159,
            fat: 6.0,
            carbs: 24,
            protein: 4.0,
            iron: '1%'
          },
          {
            value: false,
            name: 'Ice cream sandwich',
            calories: 237,
            fat: 9.0,
            carbs: 37,
            protein: 4.3,
            iron: '1%'
          },
          {
            value: false,
            name: 'Eclair',
            calories: 262,
            fat: 16.0,
            carbs: 23,
            protein: 6.0,
            iron: '7%'
          },
          {
            value: false,
            name: 'Cupcake',
            calories: 305,
            fat: 3.7,
            carbs: 67,
            protein: 4.3,
            iron: '8%'
          },
          {
            value: false,
            name: 'Gingerbread',
            calories: 356,
            fat: 16.0,
            carbs: 49,
            protein: 3.9,
            iron: '16%'
          },
          {
            value: false,
            name: 'Jelly bean',
            calories: 375,
            fat: 0.0,
            carbs: 94,
            protein: 0.0,
            iron: '0%'
          },
          {
            value: false,
            name: 'Lollipop',
            calories: 392,
            fat: 0.2,
            carbs: 98,
            protein: 0,
            iron: '2%'
          },
          {
            value: false,
            name: 'Honeycomb',
            calories: 408,
            fat: 3.2,
            carbs: 87,
            protein: 6.5,
            iron: '45%'
          },
          {
            value: false,
            name: 'Donut',
            calories: 452,
            fat: 25.0,
            carbs: 51,
            protein: 4.9,
            iron: '22%'
          },
          {
            value: false,
            name: 'KitKat',
            calories: 518,
            fat: 26.0,
            carbs: 65,
            protein: 7,
            iron: '6%'
          }
        ],



	    		dialog:false,
	    		trayectos:[],
	    		trayectosOriginal: [],
	    		searchInput: '',
	    		toDelete: '',
	    		companyId: null,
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
	 		newUnity(){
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
					console.log(company)
					let trayectos = _.groupBy(company.unidades, 'trayecto_corto');
					this.trayectos = _.sortBy(trayectos, [function(t) { return t[0].trayecto; }]);
					this.trayectosOriginal = this.trayectos	  	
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