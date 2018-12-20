<template>
	<div id="NewPrice">
		<Menu class="mb-4"></Menu>
		<div class="container-lg">
		<v-container grid-list-md>
			<v-form v-model="validPrice" ref="formPrices" lazy-validation>
			<v-layout row wrap
        justify-center
        align-center
			>
				<v-flex xs12 mb-2>
					<div>
						<span class="headline">Nuevo modelo de precios</span><br/>
						<span class="gris--text subheading">Agrea nuevos modelo de precios</span><br/>
					</div>
				</v-flex>
				<v-flex xs12 mb-3>
					<v-divider></v-divider>
				</v-flex>
				<v-flex xs12  mb-4>
 					<v-card flat class="card-resultado pa-3">
						<v-layout row wrap>
							<v-flex xs12 md12 text-xs-left mt-1 mb-2>
								<v-icon small color="primary">timeline</v-icon><span class="highlighted subheading"> Selecciona la ruta</span>
<!-- 								<span class="gris--text">Agrega todos los precios que pertenecen a esta plantilla. Puedes crear diferentes grupos de precios por la misma ruta.</span> -->
							</v-flex>
<!-- 							<v-flex xs12 text-xs-left selected="false">
								<v-chip color="primaryold" text-color="white">{{fullName}}</v-chip>
							</v-flex> -->
					    <v-flex md12>
								<v-autocomplete
								 	single-line
									outline
									@input="handleChangeRoute"
									:rules="[rules.required]"
				          :items="listRoutes"
				          v-model="rutaSelectedCombo"
				          item-text="name"
				          label="Ruta ..."
				          clearable
					       >
						      <template slot="no-data">
						        <v-list-tile>
						          <v-list-tile-title>
						            Sin resultados
						          </v-list-tile-title>
						        </v-list-tile>
						      </template>
							      <template
							        slot="item"
							        slot-scope="{ item, tile }"
							      >
							        <v-list-tile-avatar
							          color="indigo"
							          class="headline font-weight-light white--text"
							        >
							          {{ item.name ?  item.name.charAt(0)  : ''}}
							        </v-list-tile-avatar>
							        <v-list-tile-content>
							          <v-list-tile-title v-text="item.name"></v-list-tile-title>
							          <v-list-tile-sub-title v-text="item.trayecto"></v-list-tile-sub-title>
							          <v-list-tile-sub-title class="caption" v-text="item.trayecto_corto"></v-list-tile-sub-title>
							        </v-list-tile-content>
							        <v-list-tile-action>
							          <v-icon>mdi-coin</v-icon>
							        </v-list-tile-action>
							      </template>
			          </v-autocomplete>
							</v-flex>
<!-- 							<v-flex xs12 md3 text-xs-left selected="false">
								<v-text-field
								 single-line
		            label="Nombre"
		            v-model="priceName"
		            :rules="[rules.required]"
		            outline
								></v-text-field>
							</v-flex>
							<v-flex xs12>
								<v-card color="greygit px-5 pt-3" v-if="this.routeSelected.name">
												<v-flex xs12 md12 text-xs-left mb-5>
													<span class="gris--text subheading">Estos son los tramos de tu ruta. Activa haciendo click en <code>vender boletos en esta ruta</code> para cofigurar los diferentes precios</span>
												</v-flex>

													<v-layout row wrap
														v-for="(track, index) in listTrackPrices"
														:key="track._id"
														align-center justify-center
													>

														<v-flex xs12 mb-4>
																<v-layout row 	align-center justify-center wrap >
																<v-flex xs3>
																	<span class="title">{{routeSelected.tracks[index].lugar_origen.city}}</span><br/>
																	<span class="caption">{{routeSelected.tracks[index].lugar_origen.name}}</span>
																</v-flex>
																<v-flex xs1>
																	<v-icon color="primary">keyboard_arrow_right</v-icon>
																</v-flex>
																<v-flex xs3 ml-4>
																	<span class="title">{{routeSelected.tracks[index].lugar_destino.city}}</span><br/>
																	<span class="caption">{{routeSelected.tracks[index].lugar_destino.name}}</span>
																</v-flex>
																<v-flex text-xs-center xs4 pl-3>
																	<v-switch solo v-model="track.isbooking"  color="fly"  label="Vender boletos en esta ruta"></v-switch>
																</v-flex>

															</v-layout>
														</v-flex>

														<v-flex xs12>
															<v-layout row wrap align-center v-if="track.isbooking">
																	<v-flex md3></v-flex>
																	<v-flex md2 text-xs-center d-inline-flex my-auto class="align-center justify-center">

																		<span class="highlighted"><v-icon small color="primary">accessibility</v-icon> Adulto</span>

																	</v-flex>
																	<v-flex md2 text-xs-center d-inline-flex my-auto class="align-center justify-center"><span class="highlighted">
																			<v-icon small color="primary">child_care</v-icon> Niño</span>

																	</v-flex>
																	<v-flex md2 text-xs-center d-inline-flex my-auto class="align-center justify-center">
																		<span class="highlighted"><v-icon small color="primary">person</v-icon> Tercera edad</span>

																	</v-flex>
																	<v-flex md2 text-xs-center d-inline-flex my-auto class="align-center justify-center">
																		<span class="highlighted"><v-icon small color="primary">accessible</v-icon> Discapacitado</span>

																	</v-flex>
																	<v-flex md1 text-xs-center></v-flex>
																	<v-flex xs12 mt-2>
																		<v-layout align-center v-for="(type, indexm) in track.types">
																			<v-flex md2 t text-xs-rigth d-inline-flex my-auto class="align-center justify-center">
																				<span class="highlighted">{{type.description}}</span>
																			</v-flex>
																			<v-flex md1 t text-xs-rigth d-inline-flex my-auto class="align-center justify-center">
																		    <v-checkbox
																		    @change="handleActiveChanel(type)"
																		    :readonly = "type.name == 'default'"
																		    v-model="type.active"
																		    ></v-checkbox>
																			</v-flex>
																			<v-flex md2>
																				<v-text-field
																				  v-if="type.active"
																					:ref="'txt'+index+indexm"
																					:id="'txt'+index+indexm"
																				 	single-line
																					@keypress="stripTheGarbage($event)"
																          label="Precio"
																          prepend-inner-icon="attach_money"
																					v-model="type.types.adult"
																				  @blur="type.types.adult=formatDollars(type.types.adult)"
																					:disabled='!type.active'
																          :rules="[rules.required, rules.cantidad(type.types.adult, type.active)]"
														            	outline
																				></v-text-field>
																			</v-flex>
																			<v-flex md2>
																				<v-text-field
																				 	single-line
																				 	v-if="type.active"
																					@keypress="stripTheGarbage($event)"
																					:disabled='!type.active'
																          label="Precio"
																          prepend-inner-icon="attach_money"
																					v-model="type.types.child"
																          @blur="type.types.child=formatDollars(type.types.child)"
																          :rules="[rules.required, rules.cantidad(type.types.child, type.active)]"
														            	outline
																				></v-text-field>
																			</v-flex>
																			<v-flex md2>
																				<v-text-field
																				 	single-line
																				 	v-if="type.active"
																					@keypress="stripTheGarbage($event)"
																					:disabled='!type.active'
																          label="Precio"
																          prepend-inner-icon="attach_money"
																					v-model="type.types.senior"
																          @blur="type.types.senior=formatDollars(type.types.senior)"
																          :rules="[rules.required, rules.cantidad(type.types.senior, type.active)]"
														            	outline
																				></v-text-field>
																			</v-flex>
																			<v-flex md2>
																				<v-text-field
																					v-if="type.active"
																				 	single-line
																				 	:disabled='!type.active'
																					@keypress="stripTheGarbage($event)"
																          label="Precio"
																          prepend-inner-icon="attach_money"
																					v-model="type.types.special"
																          @blur="type.types.special=formatDollars(type.types.special)"
																          :rules="[rules.required, rules.cantidad(type.types.special, type.active)]"
														            	outline
																				></v-text-field>
																			</v-flex>
																		</v-layout>
																	</v-flex>

																</v-layout>
																	<v-flex xs12 mb-5 mt-4>
																		<v-divider></v-divider>
																	</v-flex>
													</v-flex>
																</v-layout>
								</v-card>
							</v-flex> -->


						</v-layout>
		        <v-card-actions class="mt-2">
		        	<v-spacer></v-spacer>
<!-- 		          <v-btn  color="gris3"  @click="cancel()">Cancelar</v-btn>
		          <v-btn class="white--text" color="buscar" @click="submit" :disabled="!isValid">Guardar</v-btn> -->
		          <v-btn class="white--text" color="buscar" @click="$router.push('/admin/route/'+rutaSelectedCombo+'/prices/new')" :disabled="!rutaSelectedCombo.length>0">Continuar</v-btn>
		        </v-card-actions>
		      </v-card>
				</v-flex>



			</v-layout>
		</v-form>
		</v-container>
	</div>
    <v-dialog v-model="dialog" max-width="290">
      <v-card>
        <v-card-title class="headline">Info</v-card-title>
        <v-card-text>Su nueva grupo de precios ha sido guardada.</v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="fly" flat="flat" @click.native="goto">Aceptar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
</div>
</template>

<script>
  import { _ } from 'underscore'
import ViewCardRoute from '../route/ViewCardRoute'
import Menu from '../Menu'
import axios from 'axios'
import { HTTP, MBOX_ACC_TOKEN } from '../../../app.config'
import store from '../../../store'
require('../../../../static/css/style.css')
export default {
  name: 'new-price-company',
  components: {
	    Menu,
	    ViewCardRoute
},
  data () {
	    	return {
	    		isVisbleNew: false,
	    	  form: {
	    	  	number: '',
	    	  	owner: '',
	    	  	floor: 'Uno',
	    	  	color: '',
	    	  	seats: []
	    		},
        	rules: {
          		required: (value) => !!value || 'Requerido',
		          existe_codigo: (v) => this.existeCodigo(v) || 'Ya existe este código',
		          cantidad: (v, active) => {
		          	if (active)		          		{
              if (v > 0) return true
		          		else return 'Valor cero'
            }		          	else return true
		          }
        	},
	    	  items: ['Uno', 'Dos'],
	    	  isValid: true,
	    	 	listRoutes: [],
	    	 	validPrice: false,
	    	 	routeSelected: [],
	    	 	rutaSelectedCombo: '',
	    	 	listTrackPrices: [],
	    	 	prices: {
	    	 		_id: '',
	    	 		name: '',
	    	 		currency: 'USD',
	    	 		types: []
	    	 	},
	    		dialog: false,
	    		priceName: 'PRECIO REGULAR',
	    		priceDefault: [],
	    		trayectos: [],
	    		trayectosOriginal: [],
	    		searchInput: '',
	    		toDelete: '',
	    		companyId: null,
	    		tour: ''

	    	}
	  },
	  computed: {
	  	fullName: function () { return this.priceName + ' (' + this.rutaSelectedCombo + ')' }
	  },
	  watch: {

	  	searchInput (val) {
	  		this.trayectos = _.filter(this.trayectosOriginal,
	  			function (o)	  				{
	  					// busqueda tipo like
	  					return o[0].trayecto.toLowerCase().indexOf(val.toLowerCase()) > -1
	  				}
	  			)
	  	}
	  },
	 	methods: {
	 			goto () {
     this.dialog = false
     this.$router.push(`/admin/route/${this.routeSelected.name}/prices`)
	 			},
	 			handleActiveChanel (type) {
	 				// console.log(type)
	 				type.types.adult = '0.00'
	 				type.types.child = '0.00'
	 				type.types.senir = '0.00'
	 				type.types.special = '0.00'
	 			},
	    	formatDollars (price) {
		      if (price) {
		        var num = price

		        num = Number(num)

		        var countDecimals = function (value) {
		          if (Math.floor(value) === value) return 0
		          return value.toString().split('.')[1].length || 0
		        }

		        var decimal = countDecimals(num)

		        if (decimal < 2) {
		          num = num.toFixed(2)
		        }

		        if (decimal > 2) {
		          num = num.toFixed(decimal)
		        }

		        if (parseInt(num) < 1) {
		          num = '.' + String(num).split('.')[1]
		        }
		        if (num == '.00')		        	{ num = '0.00' }
		        return num
		      }
		    },
	    stripTheGarbage (e) {
	      if (e.keyCode < 48 && e.keyCode !== 46 || e.keyCode > 59) {
	        e.preventDefault()
	      }
	    },
     handleChangeRoute () {
       this.routeFilter = this.listRoutes
       if (this.rutaSelectedCombo) {
    			this.routeSelected = _.find(this.listRoutes, routem => {
    				return routem.name == this.rutaSelectedCombo
    })
       }
  this.resetValues()
       this.putNewTypesPrice()
       console.log(this.routeSelected.name)
  },
     resetValues	() {
	    	 this.listTrackPrices = []
  },
	 		cancel () {
     this.isVisbleNew = false
     this.routeSelected = []
     this.rutaSelectedCombo = ''
     this.resetValues()
	 		},
	 		existeCodigo (v) {
		 		let result = _.find(this.listRoutes, (r) => {
		 			if (r.tracks.prices)		 				{ return r.tracks.prices.name == this.fullName }		 			else		 				{ return true }
		 		})
		 		console.log(result)
		 		// let r = result ? true : false;
		 		// return !r
		 		return result
	 		},
	  	submit () {
	  		if (this.$refs.formPrices.validate()) {
		  		_.map(this.routeSelected.tracks, (track, index) => {
		  			console.log(index)
		  			this.listTrackPrices[index].name = this.priceName
		  			console.log(!_.has(track, 'prices'))
		  			if (!_.has(track, 'prices'))		  				{ track['prices'] = [] }
		  			return track.prices.push(this.listTrackPrices[index])
		  			// return track;
		  		})
		 			let data = {
     companyId: this.companyId,
     route: this.routeSelected
		    		}

	    		HTTP.post('admin/price/new', data).then((res) => {
	    				if (res.status == 200) {
	    					this.dialog = true
	    				}
	    			})
	    			.catch((err) => {
	    				console.log(err)
	    			})
		  		console.log(this.routeSelected)
		  	}
	  	},
	 		newElement () {
	 			// this.resetValues();
	 			this.isVisbleNew = true
	 			// this.getRandom();
	 		},

     querySearch (queryString, cb) {
  var t = this.trayectos

				// console.log(t)

    	var results = queryString ? this.createFilter(queryString) : t
    	cb(results)
     },
     createFilter (queryString) {
  return ['a', 'b']
     },
     handleSelect (item) {

     },
     putNewTypesPrice () {
  _.each(this.routeSelected.tracks, (track, idx) => {
  let pri = {
		    	 		_id: idx,
		    	 		name: this.priceName,
		    	 		isbooking: false,
		    	 		currency: 'USD',
		    	 		types: [
			    	 		{name: 'default', active: true, description: 'Ventanilla', types: {adult: '0.00', child: '0.00', senior: '0.00', special: '0.00'}},
			    	 		{name: 'internet', active: true, description: 'Internet', types: {adult: '0.00', child: '0.00', senior: '0.00', special: '0.00'}},
			    	 		{name: 'angecy', active: false, description: 'Agencia', types: {adult: '0.00', child: '0.00', senior: '0.00', special: '0.00'}},
			    	 		{name: 'point', active: false, description: 'Puntos de venta', types: {adult: '0.00', child: ' 0.00', senior: '0.00', special: '0.00'}}
		    	 	]
}
  this.listTrackPrices.push(pri)
})

				// console.log(this.listTrackPrices)
     },
    	deleteRoute (trayecto) {
    		this.toDelete = trayecto
    		this.dialog = true
    	},
    	confirmDelete () {
      		HTTP.post('routes/delete', {
      			trayecto: this.toDelete,
      			companyId: this.companyId
      		}).then((res) => {
      				if (res.status == 200) {
      					this.dialog = false
      					this.cargarCompany()
      				}
      			})
      			.catch((err) => {
      				console.log(err)
    			})
    },
    	cargarCompany () {
      HTTP.get(`company/find/${this.companyId}`)
				.then(response => {
  let company = response.data
  this.listRoutes = company.routes
})
				.catch(e => {
  console.log(e)
})
    	}
	  },
	  created () {
      this.companyId = localStorage.getItem('companyId')
      this.cargarCompany()
	  },
	  mouted () {

	  }
}
</script>

<style>

</style>