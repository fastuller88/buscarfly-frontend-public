<template>
	<div id="listRoutesCompany">
				<v-layout row wrap justify-center align-center>
					<v-flex xs12>
							<v-layout row wrap align-center>
								<v-flex>
									<router-link to="admin/routes/list-routes" class="link">
										<span class="subheading font-weight-bold">Rutas</span>
									</router-link>
								</v-flex>
								<v-spacer></v-spacer>
									<v-btn
										class="text-align-right"
										dark
										small
										@click.native="$router.push('admin/routes/new')"
										color="primaryold"
										flat
										><v-icon class="mr-2">add</v-icon>Nueva</v-btn>
							</v-layout>
					</v-flex>
					<v-flex my-3>
						<el-input
							placeholder="Buscar ruta..."
							v-model="searchInput"
							size="small"
							style="width:100%"
							clearable
						></el-input>
					</v-flex>
					<v-flex text-xs-right my-3>
						<span class="negro--text small highlighted">Total</span>
						<span class="ml-1 counter small">{{ trayectos.length }}</span>
					</v-flex>
					<v-flex xs12 v-for="trayecto in trayectos" :key="trayecto._id" py-1>
						<router-link :to="link(trayecto[0]._id)" class="link-blue">
								<span class="body-2">{{trayecto[0].trayecto}}</span>
						</router-link>
						<br/>
						<small class="gris--text text-capitalize">{{trayecto[0].trayecto_corto}}</small>
					</v-flex>
					<v-flex xs12 my-3>
						<v-divider></v-divider>
					</v-flex>
				</v-layout>
	</div>
</template>

<script>
require("../../../../static/css/style.css");
var _ = require("lodash");
import axios from "axios";
import { HTTP, MBOX_ACC_TOKEN } from "../../../app.config";
import store from "../../../store";
export default {
	name: "list-routes-company",
	components: {
	},
	data() {
		return {
			dialog: false,
			trayectos: [],
			trayectosOriginal: [],
			searchInput: "",
			toDelete: "",
			companyId: null
		};
	},
	computed: {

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
		link: function(id) {
			return "admin/route/" + id;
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
			this.$http.post("routes/delete", {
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
				});
		},
		cargarCompany() {
			this.$Progress.start();
			this.$http.get(`company/find/${this.companyId}`)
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

<style>

</style>
