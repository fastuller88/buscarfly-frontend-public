<template>
	<div id="menuTabs" class="header-routes">
		<div class="container-lg">
			<div>
				<v-layout row wrap pt-4>
					<v-flex xs12>
						<router-link :to="COMPANY_DOMAIN+'/admin'" class="headline link">
							Administración ·
						</router-link>						
						<router-link :to="COMPANY_DOMAIN+'/admin/routes/list-routes'" class="headline link">
							Mis Rutas ·
						</router-link>
						<router-link to="#" class="headline highlighted link">
							{{ data.name }}
						</router-link>
						<br/>
						<span v-for="(stop, index) in data.stops">
							{{ stop.name }}
							<span v-if="index < data.stops.length - 1"> - </span></span>
						<br />
					</v-flex>
						<v-chip
							small
							:color="data.color"
							text-color="white"
							>{{ data.name }}
						<v-spacer></v-spacer>
						</v-chip>

					<v-flex xs12 pt-0>
						<v-tabs grow color="header" v-model="activeted">
							<v-tab @click="goto('/admin/route/' + data._id + '/')">
								<span class="negro--text body-1"
									><v-icon small color="#babbbe">timeline</v-icon>
									Trayectos</span
								>
							</v-tab>
							<v-tab @click="goto('/admin/route/' + data._id + '/prices')">
								<span class="negro--text body-1"
									><v-icon small color="#babbbe">attach_money</v-icon>
									Precios</span
								>
							</v-tab>
							<!-- 							<v-tab>
								<span class="negro--text body-1"
									><v-icon small color="primary">calendar_today</v-icon>
									Templates</span
								>
							</v-tab>
							<v-tab>
								<span class="negro--text body-1"
									><v-icon small color="primary">calendar_today</v-icon>
									Horarios</span
								>
							</v-tab> -->
						</v-tabs>
					</v-flex>
				</v-layout>
			</div>
		</div>
	</div>
</template>

<script>
import { _ } from "underscore";
import axios from "axios";
import { HTTP, MBOX_ACC_TOKEN } from "../../../../app.config";
import store from "../../../../store";
require("../../../../../static/css/style.css");
export default {
	name: "menu-tabs-company",
	props: ["active", "data"],
	components: {},
	data() {
		return {
			COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
			activeted: this.active
		};
	},
	methods: {
		goto(link) {
			this.$router.push(this.COMPANY_DOMAIN+link);
		}
	}
};
</script>

<style scoped>
.reponav-item {
	border: 1px solid transparent;
	border-radius: 3px 3px 0 0;
	border-top: 3px solid transparent;
	float: left;
	padding: 7px 15px 8px;
	color: #586069;
}
.reponav-item.selected {
	background-color: #fff;
	border-color: #e36209 #e1e4e8 transparent;
	color: #24292e;
}
.header-routes{
	background-color: #fafbfc ! important;
}
.v-tabs__slider{
	/*height: 3px ! important;*/
}
.v-tabs__div {
	border-bottom: 1px solid #e1e4e8 ! important;
}
</style>
