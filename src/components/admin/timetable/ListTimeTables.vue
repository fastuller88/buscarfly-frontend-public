<template>
	<div id="listTimeTablesCompany">
		<Menu class="mb-4"></Menu>
		<div class="container-lg">
			<v-container grid-list-md>
				<v-layout row wrap>
					<v-flex xs12 mb-3>
						<div class="subhead">
	            <router-link :to="COMPANY_DOMAIN+'/admin'" class="headline link">
	              Administración ·
	            </router-link>
							<span class="headline">Planificación de recorridos</span><br />
							<span class="gris--text subheading"
								>Listado de recorridos planificados registrados</span
							><br />
							<small class="gris--text">Las planifcaciones ayudan a organizar tus recorridos. Dependiendo de la cantidad recorridos diarios te puede convenir hacerlo semanal, mensual, trimestral, etc., o puedes organizarte por ruta.</small>
						</div>
					</v-flex>
					<v-flex xs7>
						<el-input
							placeholder="Buscar planificación..."
							v-model="searchInput"
							size="medium"
							style="width:100%"
							clearable
						></el-input>
					</v-flex>
					<v-flex xs3 text-xs-left pl-4>
						<span class="negro--text subheading highlighted"
							>Planificaciones</span
						><span class="ml-1 counter">{{ data.length }}</span>
					</v-flex>
					<v-flex xs12 sm2 ma-0 pa-0 text-xs-right>
						<v-btn
							v-if="$can('create', 'timetables')"
							medium
							@click.native="isVisbleNew = !isVisbleNew"
							class="button-primary"
							dark
							>Nueva Planificación</v-btn
						>
					</v-flex>
					<v-flex xs12 mb-3> <v-divider></v-divider> </v-flex>
					<v-flex xs12 v-show="isVisbleNew" mb-5>
						<v-card flat class="card-resultado pa-4">
							<v-form ref="formPla" lazy-validation>
							<v-layout row wrap>
								<v-flex xs12 text-xs-left>
									<span class="title">Nombre de tu planificación</span><br />
								</v-flex>
								<v-flex xs5>
									<v-text-field
										single-line
										placeholder="Ej. Enero 2019 o Año 2019"
										v-model="name"
										:rules="[rules.required, rules.max]"
										outline
									></v-text-field>
								</v-flex>
								<v-flex text-xs-right>
									<v-btn class="button-secondary" color="gris3" @click="cancel">Cancelar</v-btn>
									<v-btn
										class="button-completion"
										:loading="loading"
										@click="submit"
										:disabled="!isValid"
										>Guardar</v-btn
									>
								</v-flex>
							</v-layout>
						</v-form>
						</v-card>
						<v-divider class="mt-3"></v-divider>
					</v-flex>
					<v-flex xs12>
						<v-layout row wrap>
							<el-radio-group v-model="isCollapse" style="margin-bottom: 20px;">
							  <el-radio-button :label="false">Activos</el-radio-button>
							  <el-radio-button :label="true">Archivados</el-radio-button>
							</el-radio-group>
						</v-layout>
					</v-flex>
					<v-flex xs12 v-for="timetable in data" :key="timetable._id">
						<ViewCardTimeTable
							:data="timetable"
							@delete="deleteTimeTable($event)"
							@archive="archiveTimeTable($event)"
						></ViewCardTimeTable>
					</v-flex>
					<v-flex xs12 pa-2>
						<v-layout
							v-if="!isCompleted"
							my-3
							justify-center
							align-center
							row
							wrap
							class="box-no-result"
						>
							<v-flex xs12 text-xs-center>
								<v-progress-circular
									indeterminate
									color="gris"
								></v-progress-circular>
								<v-flex xs12 text-xs-center mt-1>
									<span class="gris--text">Cargando datos...</span>
								</v-flex>
							</v-flex>
						</v-layout>
					</v-flex>
					<v-flex xs12 pa-2 v-show="isEmpty">
						<v-layout
							my-3
							justify-center
							align-center
							row
							wrap
							class="box-no-result"
						>
							<v-flex xs6 text-xs-center>
								<span class="title gris--text"
									>Ninguna planificación de recorridos encontrada</span
								>
							</v-flex>
						</v-layout>
					</v-flex>
				</v-layout>
			</v-container>
		</div>
		<v-dialog v-model="dialog" max-width="500" persistent>
			<v-card>
				 <v-card-title class="headline"><v-icon x-large color="info2" class="mr-2">info</v-icon>Aviso</v-card-title>
				<v-card-text
					><span>¿Esta seguro de elimnar la planificación </span
					><span class="highlighted">{{ toDelete.name }}</span
					><span class="body-1">?<br/><br/>
						Solo se podrán eliminar las planificaciones que no tengan tickets generados
					</span>

					</v-card-text
				>
				<v-card-actions>
					<v-spacer></v-spacer>
					<v-btn color="btndialog" flat="flat" @click.native="dialog = false"
						>Cancelar</v-btn
					>
					<v-btn color="btndialog" flat="flat" @click.native="confirmDelete"
						>Aceptar</v-btn
					>
				</v-card-actions>
			</v-card>
		</v-dialog>
	</div>
</template>

<script>
require("../../../../static/css/style.css");
var _ = require("lodash");
import ViewCardTimeTable from "./ViewCardTimeTable";
import Menu from "../Menu";
import axios from "axios";
import { HTTP, MBOX_ACC_TOKEN } from "../../../app.config";
import store from "../../../store";
export default {
	name: "list-timetables-company",
	components: {
		Menu,
		ViewCardTimeTable
	},
	data() {
		return {
			COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
			isCollapse: false,
			isEmpty: false,
			isCompleted: false,
			data: [],
			name: "",
			isVisbleNew: false,
			dialog: false,
			rules: {
				required: value => !!value || "Requerido",
				max: v => (v ? v.length <= 50 || "Máximo 50 caracteres" : true)
			},
			trayectos: [],
			listDataOriginal: [],
			searchInput: "",
			toDelete: "",
			companyId: null,
			activeTab: false,
			loading: false,
		};
	},
	computed: {
		isValid() {
			return this.name;
		}
	},
	watch: {
		isCollapse(val){
			this.activeTab = val;
			return this.filterTimeTables(val);
		},
		searchInput(val) {
				this.data = _.filter(this.listDataOriginal, timetable=>{
					return timetable.active == !this.isCollapse
					&& (timetable.name.toLowerCase().indexOf(val.toLowerCase()) > -1 ||
					String(timetable.name).indexOf(String(val)) > -1)
				})
				this.isEmpty = this.data.length < 1;
		}
	},
	methods: {
		filterTimeTables(val){
			if(val){
				this.data = _.filter(this.listDataOriginal, timetable=>{
					return timetable.active == false;
				})
			}else{
				this.data = _.filter(this.listDataOriginal, timetable=>{
					return timetable.active == true;
				});
			}
			this.isEmpty = this.data.length < 1;

		},
    showError(){
      this.$notify({
        title: "No permitido",
        message: "No se puede archivar porque tienes recorridos pendientes",
        type: "error"
        // offset: 50,
        // position: 'top-left'
      });
    },  		
		archiveTimeTable(val){
    		this.$Progress.start();
				let data = {
					companyId: this.companyId,
					timetableId: val._id,
					status: val.active
				};
				HTTP.post("admin/timetable/changeStatus", data)
					.then(res => {
						if (res.status == 200) {
							this.cargarData();
							this.isCompleted = true;
							this.$Progress.finish();
						}
					})
					.catch(err => {
						this.isCompleted = true;
						console.log(err);
						this.showError();
						this.$Progress.fail();
						this.$store.dispatch('emitError', err);
					});

		},
		deleteTimeTable(val){
				console.log(val)
    		this.$Progress.start();
				let data = {
					companyId: this.companyId,
					timetableId: val._id,
				};
				HTTP.post("admin/timetable/deleteEmpty", data)
					.then(res => {
						if (res.status == 200) {
							this.cargarData();
							this.$Progress.finish();
						}
					})
					.catch(err => {
						this.isCompleted = true;
						console.log(err);
						this.$Progress.fail();
						this.$store.dispatch('emitError', err);
					});



		},
		cancel() {
			this.isVisbleNew = false;
			this.name = "";
		},
		submit() {
			if (this.$refs.formPla.validate()) {
				this.loading = true;
			let data = {
				name: this.name.toUpperCase(),
				active: true,
				tours: 0
			};

			let send = {
				companyId: this.companyId,
				data: data
			};
			this.isVisbleNew = false;
			HTTP.post("admin/timetable/new", send)
				.then(res => {
					if (res.status == 200) {
						let id = res.data.data._id;
						this.loading = false;
						//this.isVisbleNew = false
						this.$router.push(this.COMPANY_DOMAIN+"/admin/timetable/" + id + "/edit");
					}
				})
				.catch(err => {
					console.log(err);
					this.$store.dispatch('emitError', err);
				});
			}
		},
		deleteRoute(trayecto) {
			this.toDelete = trayecto;
			this.dialog = true;
		},
		confirmDelete() {
			this.$Progress.start();
			HTTP.post("timetables/delete_all", {
				data: this.toDelete,
				companyId: this.companyId
			})
				.then(res => {
					if (res.status == 200) {
						this.dialog = false;
						this.cargarData();
						this.$Progress.finish();
					}
				})
				.catch(err => {
					console.log(err);
					this.$Progress.fail();
				});
		},
		cargarData() {
			this.$Progress.start();
			HTTP.get(`/admin/timetable/find/${this.companyId}`)
				.then(response => {
					this.data = response.data.data;
					this.listDataOriginal = this.data;
					this.isCompleted = true;
					this.isEmpty = this.data ? false : true;
					this.filterTimeTables(this.activeTab);
					//this.filterTimeTables(false);
					//console.log(this.data)
					this.$Progress.finish();
				})
				.catch(e => {
					console.log(e);
					this.$Progress.fail();
					this.isCompleted = true;
				});
		}
	},
	created() {
		this.timeTableId = this.$route.params.route;
		this.companyId = localStorage.getItem("companyId");
		this.cargarData();
	},
	mouted() {}
};
</script>

<style></style>
