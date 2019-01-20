<template>
  <div id="booking">
    <Menu></Menu>
    <v-container grid-list-xs style="max-width:80%;">
      <v-layout row wrap>
				<v-flex xs12 mb-2>
					<div>
						<span class="headline">Venta de boletos</span><br/>
			<!-- 			<span class="gris--text subheading">Mira todos los precios asignados a una ruta</span><br/> -->
					</div>
				</v-flex>  
				<v-flex xs12 mb-3>
					<v-divider></v-divider>
				</v-flex>				  	
        <v-flex d-flex xs12 sm12 md12 lg9 xl9 order-sm2 order-md2 order-lg1 order-xs3 mt-4>
          <v-layout row wrap>
            <v-flex d-flex xs12 md7>
              <v-slide-y-transition>
                <v-card flat v-show="paso == 1" class="transparent">
                  <v-layout row wrap>
                    <v-flex xs12 mb-4>
                      <span class="subheading negrita"
											>1. ASIENTOS Y PASAJEROS</span>
                    </v-flex>
                    <v-flex xs12>
                      <Passanger :isMain="true" ref="principal"></Passanger>
                    </v-flex>
                    <v-flex xs12 v-if="numeroPasajeros > 1">
                      <Passanger :isMain="false" ref="dos" :numero="2"></Passanger>
                    </v-flex>
                    <v-flex xs12 v-if="numeroPasajeros > 2">
                      <Passanger :isMain="false" ref="tres" :numero="3"></Passanger>
                    </v-flex>
                    <v-flex xs12 v-if="numeroPasajeros > 3">
                      <Passanger :isMain="false" ref="cuatro" :numero="4"></Passanger>
                    </v-flex>
                    <v-flex xs12 v-if="numeroPasajeros > 4">
                      <Passanger :isMain="false" ref="cinco" :numero="5"></Passanger>
                    </v-flex>
                    <v-flex xs6 mt-3 pb-5 hidden-sm-and-down>
                      <!-- <v-btn large block color="fly white--text" @click.native="siguiente">Continuar</v-btn> -->
                    </v-flex>
                  </v-layout>
                </v-card>
              </v-slide-y-transition>
            </v-flex>
            <v-flex xs12 md5 text-xs-center>
              <v-slide-y-transition>
                <BusType1 :horario="horario" ref="bus" v-if="isVisbleBus" v-show="paso == 1" :seats="asientos" :maxSeatSelected="horario.numero_personas" :tramo="tramo" :horario.String="idHorario" :fechaSalida="horario.fecha_salida">
                </BusType1>
              </v-slide-y-transition>
            </v-flex>
            <v-flex xs12 mt-3 pb-5 hidden-md-and-up>
              <v-btn large block v-show="paso == 1" color="fly white--text" @click.native="siguiente">Continuar</v-btn>
            </v-flex>
            <v-flex d-flex xs12>
              <!-- ++++++++++++++++++++++++++++ PASO 2 +++++++++++++++++++++++++++++++++ -->
              <v-slide-y-transition>
                <v-card flat v-show="paso == 2" class="transparent">
                  <v-layout row wrap>
                    <v-flex 12>
                      <v-card flat v-show="paso == 2" class="transparent">
                        <v-layout row wrap>
                          <v-flex xs10>
                            <span class="subheading negrita"
														>1. ASIENTOS Y PASAJEROS</span>
                          </v-flex>
                          <v-flex xs2 text-xs-center>
                            <v-btn block flat color="transparent" style="padding:0px; margin:0" @click.stop="paso--">
                              <span
															style="text-transform: lowercase;"
															class="blue--text body-1"
															>Editar</span>
                            </v-btn>
                          </v-flex>
                          <v-flex xs12>
                            <v-layout row wrap>
                              <v-flex xs12 sm8 md8 lg8 xl8>
                                <v-layout row wrap>
                                  <v-flex xs12 sm12 md12 lg6 mt-2 v-for="i in numeroPasajeros" class="mb-2">
                                    <v-icon small color="fly">person</v-icon>
                                    <span class="body-1">Pasajero {{ i }}</span><br />
                                    <span style="margin-left:20px" class="body-2"
																		>{{ pasajeros[i - 1].nombre }}
																		{{ pasajeros[i - 1].apellido }}</span>
                                  </v-flex>
                                  <v-flex xs12 mt-2 class="mb-1">
                                    <v-icon small color="fly">email</v-icon>
                                    <span class="body-1"
																		>Sus boletos serán enviados a:</span><br />
                                    <span
																		style="margin-left:20px"
																		class="body-2"
																		>{{ pasajeros[0].email }}</span>
                                  </v-flex>
                                </v-layout>
                              </v-flex>
                              <v-flex xs12 sm4 md4 lg4 xl4 mt-2>
                                <span class="body-1">Asientos seleccionados</span>
                                <div class="mt-2">
                                  <div v-for="i in numeroPasajeros" class="mb-1">
                                    <v-icon color="fly">event_seat</v-icon>
                                    <span class="body-2"> asiento {{ i }}</span>
                                  </div>
                                </div>
                              </v-flex>
                            </v-layout>
                          </v-flex>
                        </v-layout>
                      </v-card>
                    </v-flex>
<!--                     <v-flex xs12 mt-4 mb-3>
                      <span class="subheading negrita"
											>2. SELECCIONE LA FORMA DE PAGO</span>
                    </v-flex>
                    <v-flex xs11 mb-3>
                      <Payment :valorTotal="valorTotal"></Payment>
                    </v-flex> -->
                    <v-flex xs1></v-flex>
                  </v-layout>
                </v-card>
              </v-slide-y-transition>
            </v-flex>
          </v-layout>
        </v-flex>
        <v-flex xs12 sm12 md12 lg3 xl3 order-xs1 class="mt-4 pt-3">
          <SummaryTrip :horario="horario"></SummaryTrip>
          <v-btn v-if="paso == 1" large block color="fly white--text" @click.native="siguiente" class="hidden-md-and-down">Continuar</v-btn>
        </v-flex>
      </v-layout>
    </v-container>
  </div>
</template>
<script>
require('../../../../static/css/style.css');
import { URLWEB, HTTP } from "../../../app.config";
import axios from "axios";
import BusType1 from "../../bus_types/BusType1";
import Passanger from "../../passanger/Passanger";
import Payment from "../payment/Payment";
import SummaryTrip from "./SummaryTrip";
import VueTimers from "vue-timers/mixin";
import Menu from '../Menu'

export default {
  components: {
    BusType1,
    Passanger,
    Payment,
    SummaryTrip,
    mixins: [VueTimers],
    Menu
  },
  data() {
    return {
      idBookingtemp: "",
      contadorMin: 0,
      show: false,
      isVisbleBus: false,
      paso: 1,
      horario: {},
      asientos: {},
      numeroPasajeros: 1,
      tramo: "",
      idHorario: "",
      pasajeros: [
        { nombre: "", apellido: "", email: "", pais: "", tipo: "", numero: "" },
        { nombre: "", apellido: "", email: "", pais: "", tipo: "", numero: "" },
        { nombre: "", apellido: "", email: "", pais: "", tipo: "", numero: "" },
        { nombre: "", apellido: "", email: "", pais: "", tipo: "", numero: "" },
        { nombre: "", apellido: "", email: "", pais: "", tipo: "", numero: "" },
        { nombre: "", apellido: "", email: "", pais: "", tipo: "", numero: "" },
        { nombre: "", apellido: "", email: "", pais: "", tipo: "", numero: "" },
        { nombre: "", apellido: "", email: "", pais: "", tipo: "", numero: "" },
        { nombre: "", apellido: "", email: "", pais: "", tipo: "", numero: "" },
        { nombre: "", apellido: "", email: "", pais: "", tipo: "", numero: "" }
      ]
    };
  },
  computed: {
    valorTotal: function() {
      // `this` points to the vm instance
      return (
        this.horario.numero_personas * this.horario.precio +
        this.horario.valor_servicio
      );
    }
  },
  methods: {
    siguiente() {
      var pasajerosColection = [];
      var isValidMain = true;
      var isValidDos = true;
      var isValidTres = true;
      var isValidCuatro = true;
      var isValidCinco = true;
      var isAllSeats = this.$refs.bus.isValid();
      if (!isAllSeats) {
        this.$notify({
          title: "Oops",
          message: "Parece que has olvidado seleccionar los asientos",
          type: "warning"
          // offset: 50,
          // position: 'top-left'
        });
      }

      isValidMain = this.$refs.principal.submitForm();

      if (this.numeroPasajeros > 1) isValidDos = this.$refs.dos.submitForm();
      if (this.numeroPasajeros > 2) isValidTres = this.$refs.tres.submitForm();
      if (this.numeroPasajeros > 3)
        isValidCuatro = this.$refs.cuatro.submitForm();
      if (this.numeroPasajeros > 4)
        isValidCinco = this.$refs.cinco.submitForm();

      if (
        isValidMain &&
        isValidDos &&
        isValidTres &&
        isValidCuatro &&
        isValidCinco &&
        isAllSeats
      ) {
        pasajerosColection.push(this.$refs.principal.getPassanger());

        if (this.numeroPasajeros > 1)
          pasajerosColection.push(this.$refs.dos.getPassanger());
        if (this.numeroPasajeros > 2)
          pasajerosColection.push(this.$refs.tres.getPassanger());
        if (this.numeroPasajeros > 3)
          pasajerosColection.push(this.$refs.cuatro.getPassanger());
        if (this.numeroPasajeros > 4)
          pasajerosColection.push(this.$refs.cinco.getPassanger());

        this.pasajeros = pasajerosColection;

        this.paso++;
      }
    },
    log() {
      console.log(this.contadorMin);
      this.contadorMin += 1;
      if (this.contadorMin == 15) this.$router.replace("/timeout");
    },
    createBooking(){
		    	const formData = {
				    tourId: this.horario.idTour,
				    trackId: this.horario.id,
				    booking:{
				    	numero_personas: this.adultos,
				    	valor_servicio: VALOR_SERVICIO,
				    	is_active: true
				    }
		    	}
          HTTP.post('admin/booking/new', formData)
          .then(response => {
            // this.numeroDenuncia = response.data.codigo_denuncia;
            const id_booking = response.data.id_booking;
            this.$router.push('/admin/booking?id='+id_booking)
          })
          .catch(e => {
           	this.cosole(e)
          })    	
    }
  },
  mounted() {



    const idBooking = this.$route.params.id;

    console.log(idBooking)

    //this.idBookingtemp = idBooking;


    // HTTP.get("booking/" + idBooking)
    //   .then(response => {
    //     if (response.data.message == "OK") {
    //       this.horario = response.data.booking;
    //       this.numeroPasajeros = this.horario.numero_personas;

    //       this.tramo = this.horario.tramo ?
    //         this.horario.tramo :
    //         `${this.horario.ciudad_origen},${this.horario.ciudad_destino}`;
    //       this.idHorario = this.horario.id_horario;

    //       HTTP.get(
    //           "virtualtransport/" +
    //           this.horario.id_horario +
    //           "/" +
    //           this.horario.fecha_salida +
    //           "/" +
    //           this.tramo
    //         )
    //         .then(response => {
    //           // this.horario = response.data.booking
    //           // this.numeroPasajeros = this.horario.numero_personas
    //           this.asientos = response.data.vt;
    //           this.isVisbleBus = true;
    //         })
    //         .catch(e => {
    //           console.log(e);
    //         });
    //     } else {
    //       this.$router.replace("/timeout");
    //     }
    //   })
    //   .catch(e => {
    //     console.log(e);
    //     this.$router.replace("/timeout");
    //   });
  },
  created() {
    // It looks OK for the first look
    // But imagine that you have more than one timer
    this.$options.interval = setInterval(this.log, 60000);
    // Ok? What about check if timer works?
    // And it's not reactive so you should create data option
    console.log(this.$options.interval !== null);
    // Still ok? So what about reusable timers?
    // New method for that? Rly?

  },
  beforeDestroy() {
    clearInterval(this.$options.interval);
    // borrar asientos reservados no comprados
    HTTP.get("booking/" + this.idBookingtemp)
      .then(response => {
        this.horario = response.data.booking;
        this.numeroPasajeros = this.horario.numero_personas;
        this.tramo = this.horario.tramo ?
          this.horario.tramo :
          `${this.horario.ciudad_origen},${this.horario.ciudad_destino}`;
        this.idHorario = this.horario.id_horario;
      })
      .catch(e => {
        console.log(e);
      });
  }
};

</script>
<style scoped>
.stepper__content {
  border-left: none !important;
}

.stepper,
.stepper__header {
  box-shadow: none !important;
}

.card-resumen {
  background-color: #f2f2f2;
  border-radius: 6px;
  padding-bottom: 10px;
}

.card-resumen-inside {
  background-color: #fff;
  border-radius: 6px;
  margin-left: 20px;
  margin-right: 20px;
  padding: 10px;
  margin-bottom: 20px;
}

.negrita {
  font-weight: bold;
}

.demo-input-label {
  display: inline-block;
  width: 130px;
}

.stepper__step__step {
  background-color: red !important;
}

.bus {
  padding: 15px;
  margin-right: 30px;
  border-style: solid;
  border-width: 1px;
  border-color: rgba(0, 0, 0, 0.2) !important;
  border-radius: 35px;
}

</style>
