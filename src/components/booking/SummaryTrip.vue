<template>
  <div>
    <v-card class="card-resumen-summary" color="#fff">
      <v-card-title primary-title>
        <div>
          <div class="subheading">Detalles del Viaje</div>
          <span class="subheading">{{horario.lugar_origen.county}}</span>
          <v-icon color="grey">trending_flat</v-icon><span class="ml-2 subheading">{{horario.lugar_destino.county}}</span><br />
          <small>{{horario.tramo_corto}}</small><br />
          <!--         <span class="title mt-1"> {{passangers.length}} </span>
        <v-icon color="secondary">person</v-icon> -->
        </div>
      </v-card-title>
      <div class="card-resumen-summary-inside">
        <v-layout row wrap>
          <v-flex d-felx xs6 text-xs-left>
            <img v-show="horario.company.logo" height="22px" :src="horario.company.logo"></img><br />
          </v-flex>
          <v-flex d-felx xs6 text-xs-right>
            <span class="subheading font-weight-bold">{{horario.company.name}}</span>
          </v-flex>
          <v-flex xs12 text-xs-right>
            <span v-if="horario.unity.number" class="subheading">Unidad N° {{horario.unity.number}}</span>
            <el-alert :closable="false" v-else title="Transporte no asignado" type="error">
            </el-alert>
          </v-flex>
          <v-flex xs12>
            <span class="subheading">{{fechaSalidaConvert}}</span>
          </v-flex>
          <v-flex xs12>
            <span class="title">{{horario.departure}} - </span><span class="title">{{arrivalTime}}</span>
          </v-flex>
        </v-layout>
      </div>
    </v-card>
    <v-card class="card-resumen-summary mt-3 mb-2" color="#fff">
      <v-card-title primary-title>
          <!--         <v-flex xs9 class="caja-valores">
          <span class="caption">Pasajes ({{passangers.length}})</span><br /><br />
        </v-flex> -->
          <!--         <v-flex xs3 class="text-xs-right caja-valores">
          <span class="caption">{{$n(valorTotal, 'currency') }}</span><br /><br />
        </v-flex> -->
          <!--         <v-flex xs9 class="caja-valores">
          <span class="caption">Servicio</span><br /><br />
        </v-flex>

 -->
          <v-flex xs8>
            <span class="subheading">Boletos: {{textTypesPassanger}}
              <!-- <span class="caption">(incluido impuestos)</span> -->
            </span>
          </v-flex>
          <v-flex xs4 class="text-xs-right caja-valores">
            <span class="title">{{currency}} {{valorTotal}}</span>
          </v-flex>
          <v-flex xs8>
            <span class="subheading">Impuestos:
              <!-- <span class="caption">(incluido impuestos)</span> -->
            </span>
          </v-flex>
          <v-flex xs4 class="text-xs-right caja-valores">
            <span class="title">{{currency}} {{fee}}</span>
          </v-flex>
          <v-flex xs8>
            <span class="subheading negrita">Total:
              <!-- <span class="caption">(incluido impuestos)</span> -->
            </span>
          </v-flex>
          <v-flex xs4 class="text-xs-right caja-valores">
            <span class="title negrita">{{currency}} {{valorPagar}}</span>
          </v-flex>
        </v-layout>
      </v-card-title>
    </v-card>
  </div>
</template>
<script>
import moment from 'moment'
import { URLWEB, TOKEN_BCF, HTTP } from '../../app.config';
import { _ } from 'underscore';

export default {
  components: {

  },
  props: ['horario', 'passangers', 'currency', 'method', 'modal'],
  data() {
    return {
      settings: null,
      lenguaje: 'es',
      url: 'https://tururuta.com/upload/',
      fee: 0,
      FEED_BCF: 0,
      IVA: 0,
      feesMethod: null,
      valorTotal: 0,
      listPrices: [],
      textTypesPassanger: '',
      typesPassenger: [{
        value: 'adult',
        label: 'Adulto',
        labelp: 'Adultos'
      }, {
        value: 'child',
        label: 'Niño',
        labelp: 'Niños'
      }, {
        value: 'senior',
        label: 'Tercera edad',
        labelp: 'Tercera edad'
      }, {
        value: 'special',
        label: 'Discapacitado',
        labelp: 'Discapacitados'
      }],
    }
  },
  watch: {
    method: function(val) {
      //console.log(val)
      let method = _.filter(val.modal_payment, mpy => {
        return mpy.modal == this.modal;
      })
      this.feesMethod = method[0].fees;

      //console.log(this.feesMethod)
      this.calculateTotalValue(this.valorTotal);


    },
    valorTotal: function(val) {
      this.calculateTotalValue(val);

    },
    passangers: function() {
      this.reviewPrices();
    }
  },
  computed: {
    arrivalTime() {
      return this.horario.arrival_time.substring(0, 5);
    },
    valorPagar: function() {
      // `this` points to the vm instance
      let valor = parseFloat(this.valorTotal) + parseFloat(this.fee);
      return valor.toFixed(2);
    },
    fechaSalidaConvert: function() {
      //console.log("fecha  "+this.horario.fecha_salida)
      // const fecha = moment(this.horario.fecha_salida).format('DD-MM-YYYY');
      //
      //console.log("fecha  "+this.horario.fecha_salida)

      return moment(this.horario.shortdate, 'YYYY-MM-DD').format('ddd D MMM');
    }
  },
  methods: {
    getTotal(){
      return this.valorPagar;
    },
    calculateTotalValue(val) {
      let totalFeeMethod = 0;

      let setting = [];

      _.each(this.feesMethod, feeM => {
        if (feeM.more) {
          setting = _.filter(this.settings, setting => {
            return setting.name == feeM.more
          });
        } else {
          setting = [];
        }

        let more = setting.length == 1 && feeM.more ? setting[0].value : '0';
        totalFeeMethod = totalFeeMethod + (feeM.value * val + (feeM.value * val * more));

      });

      //console.log("total", totalFeeMethod)
      //console.log(this.FEED_BCF , this.FEED_BCF, this.IVA);

      let totalServicieBcf = (this.FEED_BCF * val) + ((this.FEED_BCF * val) * this.IVA);
      //console.log(totalServicieBcf);

      this.fee = (totalServicieBcf + totalFeeMethod).toFixed(2);
      this.$emit("updateTotalToPay", this.valorPagar);
      //console.log(this.method)      
    },
    reviewPrices() {
      this.textTypesPassanger = '',
        this.listPrices = [];
      //console.log("calculando")
      //console.log(this.passangers)
      let typesPrices = this.horario.prices.types[0].types;
      let types = Object.keys(typesPrices);
      let typesValuePrices = Object.keys(typesPrices).map(i => typesPrices[i]);


      _.each(types, (type, index) => {
        let passangerType = _.filter(this.passangers, passanger => {
          return passanger.tipo_pasajero == types[index];
        });
        let numberPassangerType = passangerType.length
        let valuePrice = typesValuePrices[index];
        if (numberPassangerType > 0)
          this.listPrices.push({ "type": types[index], amount: numberPassangerType, price: valuePrice })
      })

      this.valorTotal = _.reduce(this.listPrices, (memo, item, idx) => {
        return memo + (item.price * item.amount)
      }, 0);

      this.valorTotal = this.valorTotal.toFixed(2)

      this.$emit("updateTotalToPay", this.valorTotal);

      this.textTypesPassanger = _.reduce(this.listPrices, (memo, item, idx) => {

        let typo = _.find(this.typesPassenger, types => { return types.value == item.type });

        //console.log(typo)


        return memo + (item.amount + ' ' + (item.amount == 1 ? typo.label : typo.labelp) + (this.listPrices.length - 1 > idx ? ', ' : ''));
      }, '');

      //console.log(this.textTypesPassanger)

    },
    loadSettings() {
      HTTP.get('buscarfly/settings', {
          headers: {
            Authorization: 'Bearer ' + TOKEN_BCF
          }
        })
        .then(res => {
          this.settings = res.data;
          let ivaEcuador = _.filter(this.settings, setting => {
            return setting.name == 'iva_ecuador'
          });
          this.IVA = ivaEcuador[0].value;
          let feeBCF = _.filter(this.settings, setting => {
            return setting.name == 'fee_bcf'
          });
          this.FEED_BCF = feeBCF[0].value;
        })
        .catch(e => {
          console.log(e)
        })


    }
  },
  mounted: function() {
    this.reviewPrices()

  },
  created: function() {
    this.loadSettings();
    moment.locale(this.lenguaje);
  }
};

</script>
<style scoped>
.card-resumen-summary {
  border-radius: 12px ! important;
  padding-bottom: 1px ! important;
  color: #3a416f;
}

.card-resumen-summary-inside {
  background-color: #fff ! important;
  border-radius: 6px ! important;
  margin-left: 20px ! important;
  margin-right: 20px ! important;
  padding: 10px ! important;
  margin-bottom: 20px ! important;
}

.negrita {
  font-weight: bold ! important;
  ;
}

</style>
