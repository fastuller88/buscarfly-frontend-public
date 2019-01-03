<template>
	<div id="timeTable">
		<Menu></Menu>
		<div id="menuTabs" class="greygit">
			<div class="container-lg">
				<v-container py-3 pl-4>
					<v-layout row wrap>
						<v-flex xs12>
							<router-link to="/admin/timetable/list-timetable">
								<a class="headline">Mis Programaciones / </a>
							</router-link>
							<router-link :to="link">
								<a class="headline">{{ data.name }} /</a>
							</router-link>
							<router-link to="#">
								<a class="headline">{{ day }}</a>
							</router-link>
						</v-flex>
					</v-layout>
				</v-container>
			</div>
		</div>
		<div class="container-lg">
			<v-container grid-list-md>
				<v-layout row wrap justify-center align-center>

				</v-layout>
			</v-container>
		</div>
	</div>
</template>

<script scoped>
require("../../../../static/css/style.css");
var _ = require("lodash");

import "tui-calendar/dist/tui-calendar.css";
import Menu from "../Menu";
import axios from "axios";
import { HTTP, MBOX_ACC_TOKEN } from "../../../app.config";
import store from "../../../store";
const moment = require("moment");
moment.locale("es");
export default {
	name: "time-table",
	components: {
		Menu,
	},
	data() {
		return {
			vistaSelected: { text: "Mensual", value: "month" },
			items: [
				{ text: "Diario", value: "day" },
				{ text: "Semanal", value: "week" },
				{ text: "Mensual", value: "month" }
			],
			listShed: [],
			template: null,
			rules: {
				required: value => !!value || "Requerido"
			},
			listTemplates: [],
			listTours: [],
			lisToursChanged: [],
			data: [],
			timeTableId: "",
			eventLauchend: null,
			shed: "",
			dialog: false,
			date: "",

		};
	},
	filters: {},
	computed: {
	  	day: function () {
	  		return this.date
	  	},
	  	link: function () {
	  		return '/admin/timetable/' + this.timeTableId +'/edit'
	  	}
	},
	watch: {},
	methods: {
		submit() {
			let data = {
				companyId: this.companyId,
				timetableId: this.timeTableId,
				data: this.listShed
			};
			HTTP.post("admin/timetable/update", data)
				.then(res => {
					if (res.status == 200) {
						this.dialog = false;
						this.template = null;
					}
				})
				.catch(err => {
					console.log(err);
				});
		},
		cargarTemplates() {
			HTTP.get(`company/find/${this.companyId}`)
				.then(response => {
					let data = response.data;
					this.listTemplates = data.templates;
					//console.log(this.listTemplates)
				})
				.catch(e => {
					console.log(e);
				});
		},
		cargarCompany() {
			console.log(this.timeTableId);
			HTTP.get(`admin/find/timetable/${this.companyId}/${this.timeTableId}`)
				.then(response => {
					let result = response.data;
					this.data = result.data[0];
					//this.scheduleList = this.data.tours;
					console.log(this.data);
					//this.toursToShedule(this.data.tours);
					//this.cargarTemplates();
				})
				.catch(e => {
					console.log(e);
				});
		}
	},
	created() {
		this.timeTableId = this.$route.params.id;
		this.date = this.$route.params.date;
		this.companyId = localStorage.getItem("companyId");
		this.cargarCompany();
		this.template = null;
	},
	mounted() {
	}
};
</script>

<style>
</style>
