<template>
	<div id="listPrices">
		<Menu></Menu>
		<MenuTabs class="mb-4" :data="data" :active="0"></MenuTabs>
		<div class="container-lg">

				<v-flex xs12 mt-0>
<!-- 			      <span  class="counter-paradas">{{data.trayecto.split('-').length -2}}</span>
						<span class="mr-3 highlighted gris--text">{{data.trayecto.split('-').length -2 === 1 ? 'Parada': 'Paradas'}}</span>


			      <span  class="counter-tramos">{{data.tracks.length}}</span>
						<span class="mr-3 highlighted gris--text">{{data.tracks.length === 1 ? 'Tramo' : 'Tramos'}}</span>	 -->				
				</v-flex>
				<v-flex xs12 mt-3>

 					<v-card flat class="card-resultado pa-3">


				<v-layout
        justify-center
        align-center
        row
        wrap
        pa-0
        ma-0
				>
				<v-flex xs12 mt-4>
					<v-layout row wrap>
						<v-flex xs5 class="body-2">
							<h3 class="gris--text">Tramos</h3>
						</v-flex>
						<v-flex xs2>
							<h3 class="gris--text">Tiempo (hrs)</h3>
						</v-flex>
						<v-flex xs2>
							<h3 class="gris--text">Precio</h3>
						</v-flex>
					</v-layout>
				</v-flex>
				<v-flex xs12>
					<v-layout row wrap v-for="horario in data.tracks" :key="horario._id">
						<v-flex xs5 class="body-2 gris--text">
							<span>{{horario.tramo}}</span><br/>
							<small v-if="horario.tramo != horario.tramo_corto">{{horario.tramo_corto}}</small>
						</v-flex>
						<v-flex xs2 class="body-2 gris--text">
							<span>{{horario.duracion_horas}}:{{horario.duracion_minutos}}</span><br/>
						</v-flex>

						<v-flex xs2 class="body-2 gris--text">
							{{horario.isreservable  === true ? 'Es posible reservar' : 'No es posible reservar'}}
						</v-flex>
					</v-layout>
				</v-flex>

			</v-layout>

				<v-flex xs12 mt-3 pa-0 >
					<v-divider></v-divider>
				</v-flex>
			</v-layout>



 					</v-card>
 				</v-flex>			
		</div>
	</div>	
</template>

<script>
  require('../../../../../static/css/style.css')
	import { _ } from 'underscore';
	import Menu from '../../Menu'
	import MenuTabs from './MenuTabs'
	import axios from 'axios';
	import { HTTP, MBOX_ACC_TOKEN } from '../../../../app.config';
	import store from '../../../../store'
	export default {
		name: 'route-tb-company',
		components: {
	    MenuTabs,
	    Menu

		},
		data () {
	    	return {
	    		data: [],
	    		route: ''
	    	}
	  },
	  filters: {

	  },
    computed: {
    },
	  watch: {
	  },
	 	methods: {
    	cargarCompany(){
				HTTP.get(`admin/find/route/${this.companyId}/${this.route}`)
				.then(response => {
					let result = response.data
					this.data = result.data[0];
				})
				.catch(e => {
					console.log(e)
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