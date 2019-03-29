<template>
	<div id="PriceTab">
		<Menu></Menu>
		<MenuTabs class="mb-4" :data="data" :active="1"></MenuTabs>
		  <div class="divi">
		<div class="container-lg">
			<v-layout
	      row
	      wrap
	      justify-center align-center
			>
				<v-flex mt-0 v-if="data.tracks">
						<span v-if="data.tracks[0].prices"  class="counter-horarios">{{data.tracks[0].prices.length}}</span>
						<div v-else>
							<span class="counter-horarios mr-1">0</span><span class="mr-3 highlighted gris--text">Modelos de precios</span>
						</div>
						<span v-if="data.tracks[0].prices"  class="mr-3 highlighted gris--text">{{data.tracks[0].length === 1 ? 'Modelos de precios' : 'Modelo de precios'}}</span>
				</v-flex>
				<v-spacer></v-spacer>
				<v-btn v-if="$can('create', 'prices')"  :to="COMPANY_DOMAIN+'/admin/route/'+data._id+'/prices/new'"  class="button-primary justify-end" color="primaryold white--text" small>Nuevos precios</v-btn>

			</v-layout>
				<v-flex xs12 mt-3>
 					<v-card flat class="card-resultado px-5 py-5">
							<v-layout
				        row
				        wrap
							>
								<v-flex xs12 mb-5 v-if="data.tracks">
									<v-layout  row wrap v-for="price, index in data.tracks[0].prices"	align-center justify-center class="mb-2">
										<v-flex xs9>
											<router-link  :to="COMPANY_DOMAIN+'/admin/route/'+data._id+'/price/'+price._id" class="title link">
											{{price.name}}
											</router-link>
										</v-flex>
										<v-flex xs3 text-xs-right>
											<!-- 	       	<v-btn class='pa-0 ma-0' small icon @click.native="isVisibleDetalles = !isVisibleDetalles">
								         		<v-icon color="negro">{{ isVisibleDetalles ?  'keyboard_arrow_up' : 'keyboard_arrow_down'  }}</v-icon>
								       	</v-btn> -->
											<v-btn v-if="$can('update', 'routes')"  small flat :to="COMPANY_DOMAIN+'/admin/route/'+data._id+'/prices/new?price='+price._id">
												<v-icon class="px-2" small color="gris2">edit</v-icon
												><span class="gris2--text caption">Editar</span>
											</v-btn>
											<v-btn v-if="$can('delete', 'routes')"  small flat @click.native="beforeDelete(price)">
												<v-icon class="px-2" small color="gris2">clear</v-icon
												><span class="gris2--text caption">ELiminar</span>
											</v-btn>
										</v-flex>
										<v-flex xs12 mt-1 v-if="data.tracks">
												<span v-if="data.tracks[0].prices"  class="counter-reservas">{{calculateTrayectos(index)}}</span>
												<span v-if="data.tracks[0].prices"  class="mr-3 highlighted gris--text">{{calculateTrayectos(index) === 1 ? 'Tramo para venta' : 'Tramos para ventas'}}</span>
										</v-flex>

										<v-flex xs12 mt-3>
											<v-divider></v-divider>
										</v-flex>
									</v-layout>
								</v-flex>
							</v-layout>
						</v-layout>
 					</v-card>
 				</v-flex>
		</div>
		<v-dialog v-model="dialog" max-width="500">
			<v-card>
				<v-card-title class="headline"><v-icon x-large color="info2" class="mr-2">info</v-icon>Aviso</v-card-title>
				<v-card-text
					><span>¿Esta seguro de elimnar el precio </span
					><span class="highlighted">{{ toDelete.name }}</span
					><span class="body-1">? Si ya se han asignado horarios con este precio estos permanecerán igual.</span></v-card-text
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
	</div>
</template>

<script scoped>
  require('../../../../../static/css/style.css')
	import { _ } from 'underscore';
	import Menu from '../../Menu'
	import MenuTabs from './MenuTabs'
	import axios from 'axios';
	import { HTTP, MBOX_ACC_TOKEN } from '../../../../app.config';
	import store from '../../../../store'
	export default {
		name: 'price-tab-company',
		components: {
	    MenuTabs,
	    Menu

		},
		data () {
	    	return {
	    		COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
	    		dialog: false,
	    		data: [],
	    		toDelete: "",
	    		cantidadTrayectos: [],
	    	}
	  },
	  filters: {

	  },
    computed: {
    },
	  watch: {
	  },
	 	methods: {
	 		beforeDelete(price){
	 			this.toDelete = price;
	 			this.dialog = true;
	 		},
	 		confirmDelete(){
				let data = {
					companyId: this.companyId,
					route: this.route._id,
					price: this.toDelete
				};
				this.$Progress.start();
				HTTP.post("admin/price/delete", data)
					.then(res => {
						this.$Progress.finish();
						if (res.status == 200) {
							this.dialog = false;
							this.cargarCompany();
						}
					})
					.catch(err => {
						console.log(err);
						this.dialog = false;
						this.$Progress.fail();
						this.$store.dispatch('emitError', err);
					});
	 		},
			calculateTrayectos(index){
				let pricesBookeabled = _.filter(this.data.tracks, (track)=>{
					if(track.prices[index].isbooking) return track
				});
				return pricesBookeabled.length;
			},
    	cargarCompany(){
    		this.$Progress.start();
				HTTP.get(`admin/find/route/${this.companyId}/${this.route}`)
				.then(response => {
					let result = response.data
					this.data = result.data[0];
					this.$Progress.finish();
				})
				.catch(e => {
					console.log(e)
					this.$Progress.fail();
					this.$router.replace("/admin/route/prices/NotFound/404");
				})

    	}
	  },
	  created(){
	  	this.route = this.$route.params.route
			this.companyId = localStorage.getItem('companyId')
			this.cargarCompany()
	  },
	  mouted(){
	  }
	};
</script>