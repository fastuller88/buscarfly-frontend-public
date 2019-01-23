<template>
  <v-card class="elevation-0 card-resumen">
    <v-card-title primary-title>
      <div>
        <div class="subheading">Detalles del Viaje</div>
        <span class="subheading negrita">{{horario.lugar_origen.value}}</span>
        <v-icon color="grey">trending_flat</v-icon><span class="ml-2 subheading negrita">{{horario.lugar_destino.value}}</span><br />
        <span class="title"> {{personas}} </span>
        <v-icon  color="secondary">person</v-icon>
      </div>
    </v-card-title>
    <div class="card-resumen-inside">
      <v-layout row wrap>
        <v-flex d-felx xs6 text-xs-left>
          <img v-show="horario.company.logo" height="35px" :src="url+horario.company.logo"></img><br />
        </v-flex>
        <v-flex d-felx xs6 text-xs-right>
          <span class="subheading">{{horario.company.name}}</span>
        </v-flex>
        <v-flex d-felx xs12 text-xs-right>
          <span v-if="horario.unity.number" class="headline">N° {{horario.unity.number}}</span>
          <span v-else class="headline red--text">SIN TRANSPORTE ASIGNADO</span>
        </v-flex>
        <v-flex xs12 mt-2>
          <span class="subheading">{{fechaSalidaConvert}}</span>
        </v-flex>
        <v-flex xs12 mt-3>
          <span class="title">{{horario.departure}} - </span><span class="title">{{arrivalTime}}</span>
        </v-flex>
      </v-layout>
    </div>
    <div class="card-resumen-inside">
      <v-layout row wrap>
        <v-flex xs9 class="caja-valores">
          <span class="caption">Pasajes ({{personas}})</span><br /><br />
        </v-flex>
        <v-flex xs3 class="text-xs-right caja-valores">
          <span class="caption">{{$n(valorTotal, 'currency') }}</span><br /><br />
        </v-flex>
<!--         <v-flex xs9 class="caja-valores">
          <span class="caption">Servicio</span><br /><br />
        </v-flex>
        <v-flex xs3 class="text-xs-right caja-valores">
          <span class="caption">{{$n(horario.valor_servicio, 'currency') }}</span><br /><br />
        </v-flex>
 -->        <v-flex xs9 class="caja-valores">
          <span class="subheading negrita">Total <span class="caption">(incluido impuestos)</span></span>
        </v-flex>
        <v-flex xs3 class="text-xs-right caja-valores">
          <span class="subheading negrita">{{$n (valorPagar, 'currency') }}</span>
        </v-flex>
      </v-layout>
    </div>
  </v-card>
</template>
<script>
import moment from 'moment'
import { URLWEB } from '../../../app.config';

export default {
  components: {

  },
  props: ['horario', 'personas'],
  data() {
    return {
      lenguaje: 'es',
      url: URLWEB + 'static/img/logo_companies/',
    }
  },
  computed: {
    arrivalTime(){
      return this.horario.arrival_time.substring(0,5);
    },
    valorTotal: function() {
      // `this` points to the vm instance
      return this.horario.numero_personas * this.horario.precio
    },
    valorPagar: function() {
      // `this` points to the vm instance
      return this.valorTotal + this.horario.valor_servicio
    },
    fechaSalidaConvert: function() {
      //console.log("fecha  "+this.horario.fecha_salida)
      // const fecha = moment(this.horario.fecha_salida).format('DD-MM-YYYY');
      //
      //console.log("fecha  "+this.horario.fecha_salida)

      return moment(this.horario.shortdate, 'YYYY-MM-DD').format('ddd D MMM');
    }
  },
  mounted: function() {
    moment.locale(this.lenguaje);
    console.log("++++");
    console.log(this.horario)
  }
};

</script>
<style scoped>
.card-resumen {
  background-color: #f2f2f2;
  border-radius: 6px;
  padding-bottom: 10px
}

.card-resumen-inside {
  background-color: #fff;
  border-radius: 6px;
  margin-left: 20px;
  margin-right: 20px;
  padding: 10px;
  margin-bottom: 20px
}

.negrita {
  font-weight: bold;
}

.caja-valores {
  height: 25px;
}

</style>
