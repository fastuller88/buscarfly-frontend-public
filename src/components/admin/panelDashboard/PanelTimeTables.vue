<template>
	<div id="listTimeTablesCompanyPanel">
				<v-layout row wrap justify-center align-center>
					<v-flex xs12>
							<v-layout row wrap align-center>
								<v-flex>
									<router-link to="admin/timetable/list-timetable" class="link">
										<span class="subheading font-weight-bold">Planificación de recorridos</span>
									</router-link>
								</v-flex>
								<v-spacer></v-spacer>
<!-- 								<v-btn
									small
									outline
									@click.native="isVisbleNew = !isVisbleNew"
									color="primaryold"
									dark
									>Nueva</v-btn> -->
							</v-layout>
					</v-flex>
					<v-flex  my-3>
						<el-input
							placeholder="Buscar planificación..."
							v-model="searchInput"
							size="small"
							clearable
						></el-input>
					</v-flex>
					<v-flex xs3 text-xs-right>
						<span class="negro--text small highlighted"
							>Total</span
						><span class="ml-1 counter small">{{ data.length }}</span>
					</v-flex>

					<v-flex xs12 v-for="timetable in data" :key="timetable._id" py-1>
						<router-link :to="link(timetable._id)" class="link-blue" v-if="timetable.active">
								<span class="body-2">{{timetable.name}}</span>
						</router-link>
<!-- 						<ViewCardTimeTable
							:data="timetable"
							@delete="deleteTimeTable($event)"
						></ViewCardTimeTable> -->
					</v-flex>
					<v-flex xs12 pa-2>
						<v-layout
							v-if="!isCompleted"
							my-3
							justify-center
							align-center
							row
							wrap
						>
							<v-flex xs12 text-xs-center>
								<v-progress-circular
								 	:size="20"
								 	:width="2"
									indeterminate
									color="gris"
								></v-progress-circular>
								<v-flex xs12 text-xs-center mt-1>
									<small class="gris--text">Cargado datos...</small>
								</v-flex>
							</v-flex>
						</v-layout>
					</v-flex>
				</v-layout>
		</div>
</template>

<script>
require("../../../../static/css/style.css");
var _ = require("lodash");
// import ViewCardTimeTable from "./ViewCardTimeTable";
import Menu from "../Menu";
import axios from "axios";
import { HTTP, MBOX_ACC_TOKEN } from "../../../app.config";
import store from "../../../store";
export default {
	name: "list-timetables-company-panel",
	components: {
		Menu,
		// ViewCardTimeTable
	},
	data() {
		return {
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
			companyId: null
		};
	},
	computed: {
		isValid() {
			return this.name;
		}
	},
	watch: {
		searchInput(val) {
			let result = _.filter(this.listDataOriginal, function(o) {
				return (
					o.name.toLowerCase().indexOf(val.toLowerCase()) > -1 ||
					String(o.name).indexOf(String(val)) > -1
				);
			});
			this.data = result;
			this.isEmpty = this.data.length < 1;
		}
	},
	methods: {
		link: function(id) {
			return "admin/timetable/" + id+'/edit';
		},
		deleteTimeTable(val){
			console.log(val)
			this.toDelete = val;
			this.dialog = true;
		},
		cancel() {
			this.isVisbleNew = false;
			this.name = "";
		},
		submit() {
			if (this.$refs.formPla.validate()) {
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
						//this.isVisbleNew = false
						this.$router.push("/admin/timetable/" + id + "/edit");
					}
				})
				.catch(err => {
					console.log(err);
				});
			}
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
