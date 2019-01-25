<template>
  <div class="seat" v-if="data.visible">
    <a><v-icon :color="getColor()" x-large  @click.stop="change">event_seat</v-icon>
  	</a>
<!--     <div style="margin-top: -13px">
    	<small  class="gris2--text strong">{{data.numero}}</small>
 		</div>   -->
  </div>
</template>
<style>
.seat {
  background-color: transparent;
  margin-bottom: 5px;
}

.el-notification__title {
  font-family: 'Roboto', sans-serif !important;
  font-size: 16px !important;
  font-weight: 700 ! important;
}

.el-notification__content {
  font-family: 'Roboto', sans-serif !important;
  font-size: 14px;
  line-height: 21px;
  margin: 6px 0 0;
  color: #606266;
  text-align: justify;
}

</style>
<script>
import { HTTP} from '../../app.config';
require('../../../static/css/style.css')
export default {
  props: {
    // isOcupado: {default: false, type: Boolean},
    isCompleto: { default: false, type: Boolean },
    data: { type: Object }
  },
  data() {
    return {
      e6: 1,
      show: false,
      colorsTransition: ["verde", "fly"],
      color: "verde",
      colorBussy: "grey lighten-1",
      colorIsWatching: "black",
      positionColor: 0,
      idBooking: '',
      userId: ''
    }
  },
  methods: {
    getColor(){
      console.log(this.data)
      if(this.data.isOcupado && !this.data.is_payment && !this.data.seleccionado)
        return this.colorIsWatching
      else if(this.data.isOcupado && this.data.is_payment)
        return this.colorBussy
      else
        return this.color;
    },
    // Funcion para cambiar el estado del asiento
    change() {
      this.$emit("loading", true);

      //console.log(this.data)
      const formData = {
      	tourId: this.data.horario,
        seat: {
          number: this.data.numero,
          booking_tracks: [{
              name: this.data.tramo,
              is_local_sale: true,
              is_payment: false,
              seller: this.userId,
              code: this.data.code
            }]
          }
      };
                //console.log(formData)
      //ver si uncheck



      if (this.positionColor == 0 && !this.data.isOcupado) {
        if (!this.isCompleto) {


          // Marcar tramo en la base de datos
          HTTP.post('admin/seat/booking', formData)
            .then(response => {
              //console.log(response)
            this.positionColor += 1;
            this.color = this.colorsTransition[this.positionColor]
            let seatToSend = {isAdd: true, seat: formData.seat}
            this.$emit("updateCounterSeat", seatToSend);
            this.$emit("loading", false);

            })
            .catch(e => {
              console.log(e)
            })

        } else {

          // this.$message.error('La fotografía tiene que estar en formato JPG o PNG, por favor elimine y agregue una nueva, de otra forma esta no será registrada');
          this.$notify({
            title: 'Oops',
            message: 'Parece que has superado el límite de asientos',
            type: 'warning',
            offset: 50,
            position: 'top-left'
          });

        }

      } else if (this.positionColor > 0 && !this.isOcupado) {
        this.positionColor = 0;
        this.color = this.colorsTransition[this.positionColor]
        this.$emit("updateCounterSeat", false, this.data.numero);
        HTTP.post('virtualtransport/unbooking', formData)
          .then(response => {
            //console.log(response)

          })
          .catch(e => {
            console.log(e)
          })
      }

    }
  },
  mounted() {
    this.idBooking = this.$route.query.id;
    this.userId =  localStorage.getItem('userId');
    console.log("selecionado seat " + this.data.seleccionado)
    if(this.data.seleccionado)
      this.color = this.colorsTransition[1];
  }
};

</script>
