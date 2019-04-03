<template>
	<div id="listRoutesCompany">
		<Menu class="mb-4"></Menu>
		<div class="container-lg">
			<v-container grid-list-md>
				<v-layout row wrap justify-center align-center>
					<v-flex xs12 mb-3>
						<div class="subhead">
            <router-link :to="'/'+COMPANY_DOMAIN+'/admin'" class="headline link">
              Administración ·
            </router-link>
							<span class="headline">Rutas</span><br />
							<span class="gris--text subheading"
								>Listado de rutas que has ingresado</span
							><br />
						</div>
					</v-flex>
					<v-flex xs7>
						<el-input
							placeholder="Buscar ruta..."
							v-model="searchInput"
							size="medium"
							style="width:100%"
							clearable
						></el-input>
					</v-flex>
					<v-flex xs2 text-xs-left pl-5>
						<span class="negro--text subheading highlighted">Rutas</span
						><span class="ml-1 counter">{{ trayectos.length }}</span>
					</v-flex>
					<v-flex xs3 ma-0 pa-0 text-xs-right>
						<v-btn
							v-if="$can('create', 'routes')" 
							dark
							medium
							@click.native="$router.push('/'+COMPANY_DOMAIN+'/admin/routes/new')"
							class="button-primary"
							>Nueva Ruta</v-btn
						>
					</v-flex>
					<v-flex xs12 mb-3> <v-divider></v-divider> </v-flex>

					<v-flex xs12 v-for="trayecto in trayectos" :key="trayecto._id">
						<ViewCardRoute
							:trayecto="trayecto"
							@delete="deleteRoute($event)"
						></ViewCardRoute>
					</v-flex>
					<v-flex xs12 pa-2>
						<v-layout
							v-if="trayectos.length == 0"
							my-3
							justify-center
							align-center
							row
							wrap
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
				<v-card-title class="headline"><v-icon x-large color="info2" class="mr-2">info</v-icon>Aviso</v-card-title>
				<v-card-text
					><span>¿Esta seguro de elimnar la ruta </span
					><span class="highlighted">{{ toDelete.name }}</span
					><span class="body-1">? Si ya se han asignado horarios con esta ruta estos permanecerán igual.</span></v-card-text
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
import ViewCardRoute from "./ViewCardRoute";
import Menu from "../Menu";
import axios from "axios";
import { HTTP, MBOX_ACC_TOKEN } from "../../../app.config";
import store from "../../../store";
export default {
	name: "list-routes-company",
	components: {
		Menu,
		ViewCardRoute
	},
	data() {
		return {
			COMPANY_DOMAIN: localStorage.getItem('domain'),
			dialog: false,
			trayectos: [],
			trayectosOriginal: [],
			searchInput: "",
			toDelete: "",
			companyId: null
		};
	},
	watch: {
		searchInput(val) {
			this.trayectos = _.filter(this.trayectosOriginal, function(o) {
				//busqueda tipo like
				return o[0].trayecto.toLowerCase().indexOf(val.toLowerCase()) > -1;
			});
		}
	},
	methods: {
    showError(){
      this.$notify({
        title: "Error",
        message: "No se pueden eliminar esta ruta debido a la vinculación con plantillas",
        type: "error"
        // offset: 50,
        // position: 'top-left'
      });
    },			
		querySearch(queryString, cb) {
			var t = this.trayectos;

			//console.log(t)

			var results = queryString ? this.createFilter(queryString) : t;
			cb(results);
		},
		createFilter(queryString) {
			return ["a", "b"];
		},
		handleSelect(item) {},
		deleteRoute(trayecto) {
			//console.log(trayecto)
			this.toDelete = trayecto;
			this.dialog = true;
		},
		confirmDelete() {
			HTTP.post("routes/delete", {
				trayecto: this.toDelete.id,
				companyId: this.companyId
			})
				.then(res => {
					if (res.status == 200) {
						this.dialog = false;
						this.cargarCompany();
					}
				})
				.catch(err => {
					console.log(err);
					this.showError();
					this.dialog = false;
					this.$store.dispatch('emitError', err);
				});
		},
		cargarCompany() {
			this.$Progress.start();
			HTTP.get(`company/find/${this.companyId}`)
				.then(response => {
					let company = response.data;
					//console.log(company);
					let trayectos = _.groupBy(company.routes, "_id");
					this.trayectos = _.sortBy(trayectos, [
						function(t) {
							return t[0].name;
						}
					]);
					this.trayectosOriginal = this.trayectos;
					//console.log(this.trayectos)
					this.$Progress.finish();
				})
				.catch(e => {
					console.log(e);
					this.$Progress.fail();
				});
		}
	},
	created() {
		this.companyId = localStorage.getItem("companyId");
		this.cargarCompany();
	},
	mouted() {}
};
</script>

<style scoped>

</style>
