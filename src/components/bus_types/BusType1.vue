<template>
  <v-container grid-list-lg style="max-width:300px">
    <v-layout row wrap class="bus">
      <!-- fila -->
      <v-flex xs1></v-flex>
      <v-flex xs2></v-flex>
      <v-flex xs2></v-flex>
      <v-flex xs2></v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[37]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[38]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex xs1></v-flex>
      <!-- fila -->
      <v-flex xs1></v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[33]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[34]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex xs2></v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[35]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[36]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex xs1></v-flex>
      <!-- fila -->
      <v-flex xs1></v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[29]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[30]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex xs2></v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[31]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[32]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex xs1></v-flex>
      <!-- fila -->
      <v-flex xs1></v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[25]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[26]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex xs2></v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[27]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[28]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex xs1></v-flex>
      <!-- fila -->
      <v-flex xs1></v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[21]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[22]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex xs2></v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[23]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[24]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex xs1></v-flex>
      <!-- fila -->
      <v-flex xs1></v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[17]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[18]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex xs2></v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[19]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[20]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex xs1></v-flex>
      <!-- fila -->
      <v-flex xs1></v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[13]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[14]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex xs2></v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[15]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[16]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex xs1></v-flex>
      <!-- fila -->
      <v-flex xs1></v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[9]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[10]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex xs2></v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[11]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[12]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex xs1></v-flex>
      <!-- fila -->
      <v-flex xs1></v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[5]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[6]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex xs2></v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[7]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[8]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex xs1></v-flex>
      <!-- fila -->
      <v-flex xs1></v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[1]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[2]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex xs2></v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[3]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
        <Seat :data="this.seat[4]" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)" :fechaSalida="fechaSalida"></Seat>
      </v-flex>
      <v-flex xs1></v-flex>
      <!-- fila -->
      <v-flex xs1></v-flex>
      <v-flex xs2 mt-4><span class="body-2 grey--text">Entrada</span></v-flex>
    </v-layout>
  </v-container>
</template>
<script>
import Seat from './Seat'

export default {
  components: {
    Seat,
  },
  props: [
    'maxSeatSelected',
    'seats',
    'horario',
    'tramo',
    'fechaSalida',
    'horario',
    'code'
  ],
  data() {
    return {
      seat: [
        { nombre: "seat0", isOcupado: false, numero: "0", horario: "", tramo: "" },
        { nombre: "seat1", isOcupado: false, numero: "1", horario: "", tramo: "" },
        { nombre: "seat2", isOcupado: false, numero: "2", horario: "", tramo: "" },
        { nombre: "seat3", isOcupado: false, numero: "3", horario: "", tramo: "" },
        { nombre: "seat4", isOcupado: false, numero: "4", horario: "", tramo: "" },
        { nombre: "seat5", isOcupado: false, numero: "5", horario: "", tramo: "" },
        { nombre: "seat6", isOcupado: false, numero: "6", horario: "", tramo: "" },
        { nombre: "seat7", isOcupado: false, numero: "7", horario: "", tramo: "" },
        { nombre: "seat8", isOcupado: false, numero: "8", horario: "", tramo: "" },
        { nombre: "seat9", isOcupado: false, numero: "9", horario: "", tramo: "" },
        { nombre: "seat10", isOcupado: false, numero: "10", horario: "", tramo: "" },
        { nombre: "seat11", isOcupado: false, numero: "11", horario: "", tramo: "" },
        { nombre: "seat12", isOcupado: false, numero: "12", horario: "", tramo: "" },
        { nombre: "seat13", isOcupado: false, numero: "13", horario: "", tramo: "" },
        { nombre: "seat14", isOcupado: false, numero: "14", horario: "", tramo: "" },
        { nombre: "seat15", isOcupado: false, numero: "15", horario: "", tramo: "" },
        { nombre: "seat16", isOcupado: false, numero: "16", horario: "", tramo: "" },
        { nombre: "seat17", isOcupado: false, numero: "17", horario: "", tramo: "" },
        { nombre: "seat18", isOcupado: false, numero: "18", horario: "", tramo: "" },
        { nombre: "seat19", isOcupado: false, numero: "19", horario: "", tramo: "" },
        { nombre: "seat20", isOcupado: false, numero: "20", horario: "", tramo: "" },
        { nombre: "seat21", isOcupado: false, numero: "21", horario: "", tramo: "" },
        { nombre: "seat22", isOcupado: false, numero: "22", horario: "", tramo: "" },
        { nombre: "seat23", isOcupado: false, numero: "23", horario: "", tramo: "" },
        { nombre: "seat24", isOcupado: false, numero: "24", horario: "", tramo: "" },
        { nombre: "seat25", isOcupado: false, numero: "25", horario: "", tramo: "" },
        { nombre: "seat26", isOcupado: false, numero: "26", horario: "", tramo: "" },
        { nombre: "seat27", isOcupado: false, numero: "27", horario: "", tramo: "" },
        { nombre: "seat28", isOcupado: false, numero: "28", horario: "", tramo: "" },
        { nombre: "seat29", isOcupado: false, numero: "29", horario: "", tramo: "" },
        { nombre: "seat30", isOcupado: false, numero: "30", horario: "", tramo: "" },
        { nombre: "seat31", isOcupado: false, numero: "31", horario: "", tramo: "" },
        { nombre: "seat32", isOcupado: false, numero: "32", horario: "", tramo: "" },
        { nombre: "seat33", isOcupado: false, numero: "33", horario: "", tramo: "" },
        { nombre: "seat34", isOcupado: false, numero: "34", horario: "", tramo: "" },
        { nombre: "seat35", isOcupado: false, numero: "35", horario: "", tramo: "" },
        { nombre: "seat36", isOcupado: false, numero: "36", horario: "", tramo: "" },
        { nombre: "seat37", isOcupado: false, numero: "37", horario: "", tramo: "" },
        { nombre: "seat38", isOcupado: false, numero: "38", horario: "", tramo: "" },
        { nombre: "seat39", isOcupado: false, numero: "39", horario: "", tramo: "" },
      ],
      countSeatSelected: 0,
      isCompleto: false
    }
  },
  methods: {
    sumarSeat(isSumar) {
      if (isSumar)
        this.countSeatSelected++;
      else
        this.countSeatSelected--;

      if (this.countSeatSelected < this.maxSeatSelected)
        this.isCompleto = false
      else
        this.isCompleto = true
    },
    isValid() {
      return this.countSeatSelected === this.maxSeatSelected
    }
  },
  mounted() {

    for (var i = 0; i < this.seats.length; i++) {
      var numSeat = this.seats[i].number;
      this.seat[numSeat].isOcupado = true
    }

    for (var i = 0; i < this.seat.length; i++) {
      this.seat[i].horario = this.horario
      this.seat[i].tramo = this.tramo;
      this.seat[i].code = this.code;
    }

  }
};

</script>
<style scoped>
.asiento {
  background-color: blue;

}

.bus {
  padding-top: 15px;
  padding-bottom: 15px;
  border-style: solid;
  border-width: 1px;
  border-color: rgba(0, 0, 0, .2) ! important;
  border-radius: 35px;

}

</style>
