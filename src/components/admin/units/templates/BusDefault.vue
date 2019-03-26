<template>
  <div id="bustype1">
  <div v-cloak>
  <v-container grid-list-lg style="max-width:300px">
    <v-layout row wrap class="bus" pa-3>
      <!-- <v-progress-linear color="primaryold" v-if="loading" :indeterminate="true"></v-progress-linear> -->
      <v-flex xs12 v-for="fila in numeroFilas">
        <v-layout row wrap>
          <v-flex xs2 text-xs-center ma-0 pa-0 v-for="seat, index in takeGroupSeats(fila, 'left')">
             <div class="seat" v-if="seat.visible">
                <v-icon key="seat.numero" color="primary" x-large>event_seat</v-icon>
                <div style="margin-top: -13px">
                <small  class="primary--text'">{{seat.numero}}</small>
              </div>
            </div>             
          </v-flex>
          <v-flex xs4></v-flex>
          <v-flex xs2 text-xs-center ma-0 pa-0 v-for="seat, index in takeGroupSeats(fila, 'rigth')">
             <div class="seat" v-if="seat.visible">
              <v-icon  key="seat.numero" color="primary" x-large>event_seat</v-icon>
              <div style="margin-top: -13px">
                <small  class="primary--text'">{{seat.numero}}</small>
              </div>
            </div>
          </v-flex>
        </v-layout>
      </v-flex>
      <v-flex xs2 mt-4 text-xs-left><span class="body-2 grey--text">Entrada</span></v-flex>
      <v-spacer></v-spacer>
      <v-icon large class="mr-3">perm_identity</v-icon>
    </v-layout>
  </v-container>
  </div>
</div>
</template>
<script>
import { _ } from 'underscore';
const math = require('mathjs')


export default {
  components: {
  },
  props: [
    'seats',
  ],
  data() {
    return {
      listSeats:[],
      numeroFilas: 0,
    }
  },
  watch: {
    seats : (val)=>{
     //this.distribuirAsientos();
    }
  },
  methods: {
    takeGroupSeats(fila, hand) {
      //console.log("datos de la fila " + fila)
      //console.log(this.listSeats.slice(fila, fila + 4))
      let position = fila * 4 - 4;
      if (hand == 'left') {
        let pair = this.listSeats.slice(position, position + 2)
        return pair.reverse();
      } else {
        return this.listSeats.slice(position + 2, position + 4)
      }
    },    
    distribuirAsientos() {
      let totalAsiento = this.seats;
      let isPar = totalAsiento % 2 == 0
      //console.log("es par +++" + isPar);
      if (!isPar)
        this.listSeats.push({ nombre: "seat" + totalAsiento + 1, numero: totalAsiento + 1, visible: false});
      this.listSeats.reverse();
      this.numeroFilas = this.listSeats.length / 4;
      this.numeroFilas = math.floor(this.numeroFilas) + 1;
    },
  },
  mounted() {
    //console.log(this.seats);
    for(let i=0; i<this.seats; i++){
      this.listSeats.push({ nombre: "seat" + (i+1), numero: i + 1, visible: true});
    }
    this.distribuirAsientos();
  }
};

</script>
<style scoped>
[v-cloak] { display: none; }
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
.disabled
{
  pointer-events: none;
  /* for "disabled" effect */
  opacity: 0.1;
  background: #CCC;
}
.seat {
  background-color: transparent;
  margin-bottom: 0px;
}

</style>
