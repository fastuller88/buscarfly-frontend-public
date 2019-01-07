<template>
	<div id="listTimeTablesCompany">
		<Menu class="mb-4"></Menu>
		<div class="container-lg">
		<v-container grid-list-md>
			<v-layout row wrap
        justify-center
        align-center
			>
				<v-flex xs12 mb-3>
					<div class="subhead">
						<span class="headline">Programacion de horarios</span><br/>
						<span class="gris--text subheading">Listado de horarios programados que has ingresado</span><br/>
					</div>
				</v-flex>
				<v-flex xs7>
			    <el-input
			      placeholder="Buscar programación..."
			      v-model="searchInput"
			      size='medium'
			      style="width:100%"
			      clearable
			    ></el-input>
				</v-flex>
				<v-flex xs3 text-xs-left pl-4>
					<span class="negro--text subheading highlighted">Programaciones</span><span class="ml-1 counter">{{data.length}}</span>
				</v-flex>
				<v-flex xs2 ma-0 pa-0 text-xs-right>
	       	 <v-btn medium @click.native="isVisbleNew=!isVisbleNew" color="primaryold" dark>Nuevo Programa</v-btn>
				</v-flex>
				<v-flex xs12 mb-3>
					<v-divider></v-divider>
				</v-flex>
          <v-flex xs12 v-show="isVisbleNew" mb-5>
            <v-card flat class="card-resultado pa-4">
              <v-layout row wrap>
                <v-flex xs12 text-xs-left>
                	<span class="title">Nombre de tu programación</span><br/>
                </v-flex>
                <v-flex xs5>
                  <v-text-field  placeholder="Ej. Enero 2019 o Año 2019" v-model="name" :rules="[rules.required]" outline></v-text-field>
                </v-flex>
								<v-flex text-xs-right>
	                <v-btn color="gris3" @click="cancel">Cancelar</v-btn>
	                <v-btn class="white--text" color="buscar" @click="submit" :disabled="!isValid">Guardar</v-btn>
              	</v-flex>
      				</v-layout>
            </v-card>
            <v-divider class="mt-3"></v-divider>
          </v-flex>
				<v-flex xs12 v-for="timetable in data" :key="timetable._id">
					<ViewCardTimeTable :data="timetable" @delete="deleteRoute($event)"></ViewCardTimeTable>
				</v-flex>
				<v-flex xs12 pa-2>
			      <v-layout v-if="!isCompleted"
			        my-3
			        justify-center
			        align-center
			        row wrap
			        class="box-no-result"
			      >
								<v-flex xs12 text-xs-center>
							    <v-progress-circular
							      indeterminate
							      color="gris"
							    ></v-progress-circular>
							    <v-flex xs12 text-xs-center mt-1>
							    	<span class="gris--text">Cargado datos...</span>
							    </v-flex>
								</v-flex>
			      </v-layout>
			    </v-flex>
				<v-flex xs12 pa-2 v-show="isEmpty">
			      <v-layout
			        my-3
			        justify-center
			        align-center
			        row wrap
			        class="box-no-result"
			      >
								<v-flex xs6 text-xs-center>
									<span class="title gris--text">Ninguna programación de horarios encontrada</span>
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
	import ViewCardTimeTable from './ViewCardTimeTable'
	import Menu from '../Menu'
	import axios from 'axios';
	import { HTTP, MBOX_ACC_TOKEN } from '../../../app.config';
	import store from '../../../store'
	export default {
		name: 'list-timetables-company',
		components: {
	    Menu,
	    ViewCardTimeTable
		},
		data () {
	    	return {
	    		isEmpty: false,
	    		isCompleted: false,
	    		data: [],
	    		name: '',
	    		isVisbleNew: false,
	    		dialog:false,
		      rules: {
		        required: (value) => !!value || 'Requerido',
		      },
	    		trayectos:[],
	    		listDataOriginal: [],
	    		searchInput: '',
	    		toDelete: '',
	    		companyId: null,
	    	}
	  },
  computed: {
    isValid() {
      return (
        this.name
      )
    }
  },
	  watch: {
    searchInput(val) {
      let result = _.filter(this.listDataOriginal,
        function(o) {
          return o.name.toLowerCase().indexOf(val.toLowerCase()) > -1 || String(o.name).indexOf(String(val)) > -1
        }
      )
      this.data = result
      this.isEmpty = this.data.length < 1;
    }
	  },
	 	methods: {
	 	cancel(){
	 			this.isVisbleNew = false;
	 			this.name = "";
	 		},
    submit() {
      let data = {
        name: this.name,
        active: true,
        tours:[],
      }

      let send = {
      	companyId: this.companyId,
      	data: data
      }
      this.isVisbleNew = false
      HTTP.post('admin/timetable/new', send).then((res) => {
          if (res.status == 200) {
          	let id = res.data.data._id
            //this.isVisbleNew = false
            this.$router.push("/admin/timetable/"+id+"/edit" );
          }
        })
        .catch((err) => {
          console.log(err)
        })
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
      					this.cargarData()
      				}
      			})
      			.catch((err) => {
      				console.log(err);
      			});
    	},
    	cargarData(){
    		this.$Progress.start();
				HTTP.get(`/admin/timetable/find/${this.companyId}`)
				.then(response => {
					this.data = response.data.data;
					this.listDataOriginal = this.data;
					this.isCompleted = true;
					this.isEmpty = this.data ? false : true;
					//console.log(this.data)
					this.$Progress.finish();
				})
				.catch(e => {
					console.log(e)
					this.$Progress.fail();
					this.isCompleted = true;
				})

    	}
	  },
	  created(){
	  	this.timeTableId = this.$route.params.route
			this.companyId = localStorage.getItem('companyId')
			this.cargarData()
	  },
	  mouted(){

	  }
	};
</script>

<style>

</style>