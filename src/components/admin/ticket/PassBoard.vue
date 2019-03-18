<template>
  <v-card class="elevation-0 card-resumen printing">
    <v-card-title primary-title>
      <div class="card-resumen-inside">
        <table>
          <thead>
            <tr>
              <th>
                <img height="55px" :src="horario.company ? url+horario.company.logo : ''"></img>
              </th>
              <th>
                <!-- <span class="subheading">{{horario.company.name}}</span> -->
                <span class="subheading ma-3">Transportes unidos 16 de agosto</span>
              </th>
            </tr>
            <tr>
              <th colspan="2">
                <span class="title font-weight-thin">Unidad N°{{horario.unity.number}}</span>
              </th>
            </tr>
            <tr>
              <th colspan="2" class="center">
                <div class="box-important">
                  <span class="departure box-important">{{fechaSalidaConvert}} {{horario.departure}} hrs.</span>
                </div>
              </th>
            </tr>
            <tr>
              <th colspan="2" class="center">
                <span class="departure negrita">{{horario.lugar_origen.city}} -</span>
                <span class="departure negrita">{{horario.lugar_destino.city}}</span>
              </th>
            </tr>
            <tr>
              <th colspan="2" class="center">
                <span class="departure-track">{{horario.tramo_corto}}</span>
              </th>
            </tr>
            <tr>
              <th>
                <span>Pasajero:</span>
              </th>
              <th>
                <span class="subheading">{{passangers[0].nombre}} {{passangers[0].apellido}}</span><br />
              </th>
            </tr>
            <tr>
              <th>
                <span>Asientos:</span>
              </th>
              <th>
                <span v-for="passanger, index in passangers" class="departure">{{passanger.seat}}<span v-if="index != passangers.length - 1">, </span>
                </span><br />
              </th>
            </tr>
            <tr>
              <th>
                <span>Boletos:</span>
              </th>
              <th>
                {{textTypesPassanger}}
              </th>
            </tr>
            <tr>
              <th>
                <span>Valor:</span>
              </th>
              <th>
                <span class="subheading">{{$n (valorTotal, 'currency') }}</span>
              </th>
            </tr>
            <tr>
              <th colspan="2">
                <div class="center" v-html="createQrCode('dasd7asdasjnda')"></div>
              </th>
            </tr>
            <tr>
              <th colspan="2" class="center">
                <span class="gris--text app center">www.{{APP_NAME}}.com</span>
              </th>
            </tr>
          </thead>
        </table>
        <v-layout row wrap>
        </v-layout>
      </div>
    </v-card-title>
  </v-card>
</template>
<script>
import moment from 'moment'
import { URLWEB, APP_NAME } from '../../../app.config';
import { Printd } from 'printd'
import { _ } from 'underscore';

export default {
  components: {

  },
  props: ['horario', 'passangers'],
  data() {
    return {
      APP_NAME: APP_NAME,
      lenguaje: 'es',
      url: URLWEB + 'upload/',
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
      cssText: `

        @import url("https://fonts.googleapis.com/css?family=VT323");

        .card-resumen {
          background-color: #fff;
          border-radius: 6px;
        }

        .card-resumen-inside {
          background-color: #fff;
          border-radius: 6px;
        }
        .negrita {
          font-weight: bold;
        }
        .printing {
          font-family: 'VT323', monospace ! important;
          max-width: 300px;
          text-align: center;
        }
        th{
          text-align: left;
        }
        .center{
          text-align: center;
        }     
        .departure{
          font-size: 1em;
        }  
        .box-important{
          color: #ffffff !important;
          background-color: #000000 !important;
        }
        .app{
          text-transform: lowercase;
          text-align: center;
        } 
        .departure-track{
          font-size: 0.6em ! important;
        }         
@media print {
body {-webkit-print-color-adjust: exact;}
}                 
      `
    }
  },
  watch: {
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
      let valor = this.valorTotal + this.horario.valor_servicio;
      return valor;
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
    createQrCode(codigo) {
      var qr = require('qr-image');
      var qr_svg = qr.image(codigo, { type: 'svg' });
      var svg_string = qr.imageSync(codigo, { type: 'svg', size: 3 });
      return svg_string;
    },
    print() {
      const printCallback = ({ launchPrint }) => {
        launchPrint()
        console.log("cargado")
        this.$router.push("/")
      }
      // text or urls is supported
      const scripts = [`
        (() => console.log('Hello from IFrame!'))()
      `]

      this.d = new Printd()
      const { contentWindow } = this.d.getIFrame()
      this.d.print(this.$el, [this.cssText], scripts, printCallback)
    },
    reviewPrices() {
      this.textTypesPassanger = '',
        this.listPrices = [];
      console.log("calculando")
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

      this.$emit("updateTotalToPay", this.valorTotal);

      this.textTypesPassanger = _.reduce(this.listPrices, (memo, item, idx) => {

        let typo = _.find(this.typesPassenger, types => { return types.value == item.type });

        console.log(typo)


        return memo + (item.amount + ' ' + (item.amount == 1 ? typo.label : typo.labelp) + (this.listPrices.length - 1 > idx ? ', ' : ''));
      }, '');

      console.log(this.textTypesPassanger)

    },
  },
  mounted: function() {
    moment.locale(this.lenguaje);
    console.log(this.horario)
    this.reviewPrices()

    // console.log('when component is mounted!')

    // const { Printd } = window.printd

    // this.d = new Printd()

    // const { contentWindow } = this.d.getIFrame()

    // contentWindow.addEventListener(
    //   'beforeprint', () => console.log('before print event!')
    // )
    // contentWindow.addEventListener(
    //   'afterprint', () => console.log('after print event!')
    // )
  }
};

</script>
<style scoped>
@import url("https://fonts.googleapis.com/css?family=Questrial");
@import url("https://fonts.googleapis.com/css?family=VT323");
@import url("https://fonts.googleapis.com/css?family=IBM+Plex+Mono");

/*font-family: "Questrial";*/
.card-resumen {
  background-color: #f2f2f2;
  border-radius: 6px;
  padding-bottom: 10px
}

.card-resumen-inside {
  background-color: #fff;
  border-radius: 6px;
  padding: 10px;
}

.negrita {
  font-weight: bold;
}

.printing {
  max-width: 600px;
  /*border: solid 1px #ccc;*/
  /*  text-align: center;*/
  /*  padding: 1em;
  margin: 2em auto;*/
}

.app {
  text-transform: lowercase;
  text-align: center;
}

.center {
  text-align: center;
}

th {
  text-align: left;
}

.departure {
  font-size: 1.8em;
}
.departure-track{

}

.box-important {

}
@media print {
body {-webkit-print-color-adjust: exact;}
}

</style>
