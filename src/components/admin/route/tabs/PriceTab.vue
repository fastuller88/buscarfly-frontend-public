<template>
	<div id="PriceTab">
		<Menu></Menu>
		<MenuTabs class="mb-4" :data="data" :active="1"></MenuTabs>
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
				<v-btn :to="'/admin/route/'+data._id+'/prices/new'" class="justify-end" color="primaryold white--text" small>Nuevo modelo de precios</v-btn>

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
											<router-link  :to="'/admin/route/'+data._id+'/price/'+price._id">
											 <a class="title">{{price.name}}</a>
											</router-link>
										</v-flex>
										<v-flex xs3 text-xs-right>
											<!-- 	       	<v-btn class='pa-0 ma-0' small icon @click.native="isVisibleDetalles = !isVisibleDetalles">
								         		<v-icon color="negro">{{ isVisibleDetalles ?  'keyboard_arrow_up' : 'keyboard_arrow_down'  }}</v-icon>
								       	</v-btn> -->
											<v-btn small flat :to="'/admin/route/'+data._id+'/price/'+price._id">
												<v-icon class="px-2" small color="gris2">edit</v-icon
												><span class="gris2--text caption">Editar</span>
											</v-btn>
											<v-btn small flat @click.native="eliminar">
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
	    		data: [],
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