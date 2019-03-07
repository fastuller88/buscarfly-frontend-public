<template>
	<div id="newPlace">
		<v-card flat>
			<v-flex md12>
				<places
					ref="lugares"
					v-model="form.label"
					placeholder="¿Dónde está tu estación, terminal o parada?"
					@change="handleChangePlace"
					:options="optionsPlaces"
					@suggestions="handleSuggestionsPlaces"
				>
				</places>
			</v-flex>
			<v-flex md12>
				<span class="caption gris--text"
					>Precisa la ubicación haciendo click en el mapa y luego completa los
					datos</span
				>
			</v-flex>
			<v-flex xs12> <div id="mapNewPlace"></div> </v-flex>
			<v-flex sm12 v-show="isVisible">
				<v-form ref="formPlaces" lazy-validation>
					<v-container grid-list-xs fluid>
						<v-layout wrap row>
							<v-flex xs12>
								<span class="title">Dirección</span><br />
								<span class="title grey--text">{{ place.value }}</span
								><br />
								<!-- 				          <v-text-field
				          	readonly
				          	height="10px"
				          	outline
				          	label="Dirección"
				          	v-model="place.name"
				          ></v-text-field>	 -->
							</v-flex>
							<v-flex xs12>
								<v-select
									:items="itemsTipoParadas"
									v-model="place.type"
									label="Tipo"
									outline
									:rules="[rules.required]"
								></v-select>
							</v-flex>
							<v-flex xs12>
								<v-text-field
									outline
									label="Nombre del terminal u oficina de la parada"
									placeholder="Ej. Quitumbe"
									v-model="place.nameStation"
									:rules="[rules.required, rules.max40]"
								></v-text-field>
							</v-flex>
							<v-flex xs12>
								<v-text-field
									outline
									label="Descripción"
									placeholder="Ej. Directamente en el terminal, andenes del 10 al 15"
									v-model="place.description"
									:rules="[rules.required, rules.max40]"
								></v-text-field>
							</v-flex>
						</v-layout>
						<v-card-actions>
							<v-btn
								v-if="!isEdit"
								large
								class="button-completion"
								@click="submit(true)"
								>Crear Lugar</v-btn
							>
							<v-btn
								v-if="isEdit"
								large
								class="button-completion"
								@click="beforeUpdate"
								>Actualizar Lugar</v-btn
							>
						</v-card-actions>
					</v-container>
				</v-form>
			</v-flex>
		</v-card>
		<v-dialog v-model="dialog" max-width="500" persistent>
			<v-card>
				<v-card-title class="headline"
					><v-icon x-large color="info2" class="mr-2">info</v-icon
					>Aviso</v-card-title
				>
				<v-card-text>
					<span
						>Todas las rutas que contengan este lugar serán modificadas</span
					>
				</v-card-text>
				<v-card-actions>
					<v-spacer></v-spacer>
					<v-btn color="btndialog" flat="flat" @click.native="dialog = false"
						>Cancelar</v-btn
					>
					<v-btn color="btndialog" flat="flat" @click.native="submit(false)"
						>Modificar</v-btn
					>
				</v-card-actions>
			</v-card>
		</v-dialog>
	</div>
</template>

<script>
require("../../../../static/css/style.css");
import {
	HTTP,
	MBOX_ACC_TOKEN,
	PLACES_ALGOLIA_TOKEN,
	PLACES_ALGOLIA_API_ID
} from "../../../app.config";
import store from "../../../store";
import { _ } from "underscore";
import Places from "vue-places";
import LeafletGeocoder from "leaflet-control-geocoder";

export default {
	components: {
		Places
	},
	props: ["data"],
	data() {
		return {
			dialog: false,
			isEdit: false,
			place: {},
			form: {
				label: null,
				data: {}
			},
			optionsPlaces: {
				apiKey: PLACES_ALGOLIA_TOKEN,
				aroundLatLngViaIP: true,
				language: "es",
				appId: PLACES_ALGOLIA_API_ID
			},
			mboxMapNewPlace: null,
			descripcion: null,
			estacion: null,
			itemsTipoParadas: ["Terminal Terrestre", "Oficina", "Aeropuerto",'Parada'],
			isVisible: false,
			isValid: false,
			totalName: "",
			rules: {
				required: value => !!value || "Requerido",
				max40: v => (v ? v.length <= 40 || "Máximo 40 caracteres" : true)
			}
		};
	},
	computed: {
		formIsValid() {
			return (
				this.place.type && this.place.nameStation && this.place.description
			);
		}
	},
	mounted() {
		this.mboxMapNewPlace = L.mapbox
			.map("mapNewPlace", "mapbox.streets")
			.setView([0, 0], 1);
		this.mboxMapNewPlace.on("click", e => this.changeMarker(e));
		if (this.data !== null) {
			//console.log(this.data);
			this.place.type = this.data.type;
			this.isVisible = true;
			this.updateLocationToMap(true, this.data, true);
			let place = this.data;
			this.place = place;
			this.isEdit = true;

			console.log(this.place);
			//this.obtenerDireccion(this.data.latlng);
			//this.handleChangePlace(this.data)
		}
	},
	created() {
		L.mapbox.accessToken = MBOX_ACC_TOKEN;
	},
	methods: {
		beforeUpdate() {
			if (this.$refs.formPlaces.validate()) {
				this.dialog = !this.dialog;
			}
		},
		changeMarker(e) {
			console.log(e);
			this.updateLocationToMap(true, e, false);
			this.obtenerDireccion(e.latlng);
			this.isVisible = true;
		},
		handleSuggestionsPlaces(e) {
			if (e.suggestions.length === 0) {
				return;
			}
		},
		submit(isNew) {
			//console.log(this.place)
			//let prefix = this.place.street == '' :
			if (this.$refs.formPlaces.validate()) {
				let name = this.place.nameStation;
				name = name
					.replace("Terminal", "")
					.replace("Terrestre", "")
					.replace("Aeropuerto", "")
					.replace("Oficina", "")
					.replace("Estacion", "")
					.replace("terminal", "")
					.replace("terrestre", "")
					.replace("aeropuerto", "")
					.replace("oficina", "")
					.replace("estacion", "")
					.replace("estación", "")
					.replace("Estación", "");
				this.place.nameStation = name.trim();
				this.place.name = this.place.type + " " + name.trim();
				this.place.label =
					this.place.name +
					", " +
					this.place.county +
					", " +
					this.place.country;
				//const valPlacae =  this.place.value;
				//this.place.value = this.place.city;
				this.place.value = this.place.label;

				if (isNew) {
					HTTP.post("places/new", {
						companyId: store.state.companyId,
						place: this.place
					})
						.then(res => {
							console.log(res);
							this.$emit("newPlaceAdded", res.data.data);
						})
						.catch(err => {
							console.log(err);
							this.$store.dispatch('emitError', err);
						});
				} else {
					this.place._id = this.data._id;
					HTTP.post("places/edit", {
						companyId: store.state.companyId,
						place: this.place
					})
						.then(res => {
							console.log(res.data.data);
							//this.$emit("newPlaceAdded", res.data.data);
							//console.log(this.place);
							this.$emit("placeEdited", res.data.data);
						})
						.catch(err => {
							console.log(err);
							this.$store.dispatch('emitError', err);
						});
				}
			}
		},
		handleChangePlace(val) {
			//console.log(val)
			if (val.latlng) {
				this.form.data = val;
				//this.place = {};
				this.updateLocationToMap(false, val);
			}
		},
		updateLocationToMap(addPoint = true, stop, zoom = true) {
			if (this.estacion) this.estacion.clearLayers();
			let geojson = [];
			let point = {
				type: "Feature",
				geometry: {
					type: "Point",
					coordinates: [stop.latlng.lng, stop.latlng.lat]
				},
				properties: {
					"marker-color": "#fd9426",
					"marker-size": "small",
					"marker-symbol": "bus"
				}
			};
			geojson.push(point);

			if (addPoint)
				this.estacion = L.mapbox
					.featureLayer()
					.setGeoJSON(geojson)
					.addTo(this.mboxMapNewPlace);

			let coords = [
				[stop.latlng.lng, stop.latlng.lat],
				[stop.latlng.lng, stop.latlng.lat]
			];
			let bounds = coords.reduce(function(bounds, coord) {
				return bounds.extend(coord);
			}, new mapboxgl.LngLatBounds(coords[0], coords[1]));
			//console.log(zoom)
			if (zoom) {
				this.mboxMapNewPlace.fitBounds([[bounds._ne], [bounds._sw]]);
				this.mboxMapNewPlace.setZoom(this.mboxMapNewPlace.getZoom() - 2);
			}
		},
		obtenerDireccion(latlng) {
			L.Control.Geocoder.nominatim().reverse(
				L.latLng(latlng.lat, latlng.lng),
				18,
				street => {
					var direccion = street[0].properties;
					//console.log(street);
					//var calle = direccion.road;

					let name =
						direccion.address.county +
						", " +
						direccion.address.state +
						", " +
						direccion.address.country;

					this.totalName = direccion.address.road
						? direccion.address.road + ", " + name
						: name;

					//console.log(this.isEdit);

					// let datos = {
					// 	city: direccion.address.city,
					// 	administrative: direccion.address.state,
					// 	country: direccion.address.country,
					// 	county: direccion.address.county,
					// 	postcode: direccion.address.postcode,
					// 	street: direccion.address.road,
					// 	name: this.totalName,
					// 	value: "",
					// 	label: "",
					// 	type: "",
					// 	nameStation: "",
					// 	latlng: latlng,
					// 	description: ""
					// };

					let oriPlace = this.place;

					let address = direccion.address;
					let nom = '';
					if(_.has(address, "city")) nom = address.city
					else if (_.has(address, "town")) nom = address.town
					else if (_.has(address, "village")) nom = address.village
					else if (_.has(address, "county")) nom = address.county


					this.place.city = nom;
					this.place.administrative = direccion.address.state;
					this.place.country = direccion.address.country;
					this.place.county = direccion.address.county;
					this.place.postcode = direccion.address.postcode;
					this.place.street = direccion.address.road;
					this.place.name = this.totalName;
					this.place.latlng = latlng;
					this.place.description = oriPlace.description;
					this.place.value = "";
					//this.place.type = "";
					//this.place = datos;

					//console.log(datos)
					//this.form.label = datos.value;
				}
			);
		}
	}
};
</script>

<style>
#mapNewPlace {
	width: 100% !important;
	/*height: 100vh;*/
	height: 350px !important;
}
.ap-dropdown-menu ap-with-places {
	z-index: 10000 !important;
}
.leaflet-bottom,
.leaflet-top {
	z-index: 20 !important;
}
</style>
