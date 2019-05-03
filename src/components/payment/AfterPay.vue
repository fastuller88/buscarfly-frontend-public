<template>
  <div id="booking">
    <Menu color="primary--text"></Menu>
    <v-container grid-list-xs style="max-width:85%;">
      <v-layout row wrap>
        <v-flex d-flex xs12>
          <v-layout row wrap>
            <v-flex x12>
              <span class="display-1 negrita font-weight-black">Haz tus maletas</span>
            </v-flex>
            <v-flex xs12 mt-5>
               <img height="200" src="../../../static/img/ilustraciones/undraw_adventure_4hum.svg"></img>
            </v-flex>
        <v-flex xs12>
          <SummaryTrip :currency="currency"  :horario="horario" :passangers="pasajeros"></SummaryTrip>
        </v-flex>
          </v-layout>
        </v-flex>
    </v-layout>
    </v-container>
  </div>
</template>
<script>
require('../../../static/css/style.css');
import { URLWEB, HTTP, SERVER_TURURUTA, SERVICE_TOURS } from "../../app.config";
import Menu from '../Menu'
import SummaryTrip from "../booking/SummaryTrip";

export default {
  components: {
    Menu,
    SummaryTrip,
  },
  data() {
    return {
      currency: 'USD',
      pasajeros: [],
      horario: [],
      serviceTour: '',
      config: '',
      ticket: '',
      idTour: '',
      idTicket: ''
    }
  },
  methods:{
    getData() {
      let data = {
          idTour: this.idTour,
          idTicket: this.idTicket
      }
      HTTP.post('admin/tickets/getTicket', data)
        .then(response => {
          let result = response.data;
          this.ticket = result.data[0];
          //this.money.prefix = this.ticket.currency.symbol + ' ';

          //console.log(response)

        })
        .catch(e => {
          console.log(e)

        })

    }    

},
 mounted() {
    this.serviceTour = SERVICE_TOURS[0]
    this.config = {
      headers: {
        Authorization: 'Bearer ' + this.serviceTour.token
      }
    }
    const idTour = this.$route.params.idTour;
    const idTrack = this.$route.params.idTrack;

    axios.get(this.serviceTour.url + `admin/tour/seats/${idTour}/${idTrack}/${idUser}/${this.codeView}`, this.config)
      .then(response => {
        this.horario = response.data.track;
      });

  }
}

</script>

<style>

</style>