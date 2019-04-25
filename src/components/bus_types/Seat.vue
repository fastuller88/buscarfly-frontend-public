<template>
  <div class="seat" v-if="data.visible" :key="">
    <v-icon :color="getColor()" x-large @click.stop="change">event_seat</v-icon>
    <div style="margin-top: -13px">
      <small :class="getColor()+'--text'">{{data.numero}}</small>
    </div>
  </div>
</template>
<style>
.color-number {
  color: #58606991
}

.seat {
  background-color: transparent;
  margin-bottom: 0px;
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
import { HTTP, SERVICE_TOURS } from '../../app.config';
import axios from "axios";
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
      key: 1,
      show: false,
      colorsTransition: ["secondary", "greencompletion"],
      color: "secondary",
      colorBussy: "gris4",
      colorIsWatching: "applecore2",
      positionColor: 0,
      idBooking: '',
      userId: '',
      serviceTour: '',
      config: '',
    }
  },
  watch: {
    // isCompleto: function(val){
    //   console.log(val)
    // },
    "data.seleccionado": function(val) {
      this.key++;
    }

  },
  methods: {
    stopLoading() {
      setTimeout(() => {
        this.$emit("loading", false);
      }, 500);
    },
    getColor() {
      //console.log(this.data)
      if (this.data.seleccionado)
        return this.colorsTransition[1];
      else if (this.data.isOcupado && this.data.is_payment)
        return this.colorBussy
      else if (this.data.isOcupado && !this.data.is_payment)
        return this.colorIsWatching;
      else if (!this.data.isOcupado && !this.data.seleccionado)
        return this.color;
    },
    // Funcion para cambiar el estado del asiento
    change() {
      
      //console.log("position" + this.positionColor)
      const formData = {
        tourId: this.data.horario,
        seat: {
          number: this.data.numero,
          booking_tracks: [{
            name: this.data.tramo,
            track: this.data.cities,
            is_local_sale: false,
            is_payment: false,
            status: 'checking',
            seller: this.serviceTour.id,
            code: this.data.code
          }]
        }
      };

      if (!this.data.isOcupado && !this.data.seleccionado) {



        console.log(this.$parent.$data)
        if (this.$parent.$data.countSeatSelected < 5) {
          this.data.seleccionado = true;
          this.$emit("loading", true);
          // Marcar tramo en la base de datos


          axios.post(this.serviceTour.url + 'admin/seat/booking', formData, this.config)
            .then(response => {
              //console.log(response.data.data.booking_tracks[0].id_ticket)
              formData.seat.id_ticket = response.data.data.booking_tracks[0].id_ticket;
              this.positionColor = 1;
              this.color = this.colorsTransition[this.positionColor]
              let seatToSend = { isAdd: true, seat: formData.seat }
              this.$emit("updateCounterSeat", seatToSend);
              this.stopLoading();
            })
            .catch(e => {
              this.data.seleccionado = false;
              alert("Lo sentimos el asiento ha sido reservado, seleccione otro");
              this.$emit("reload");
              this.stopLoading();
              console.log(e)
            })

        } else {

          // this.$message.error('La fotografía tiene que estar en formato JPG o PNG, por favor elimine y agregue una nueva, de otra forma esta no será registrada');
          this.$notify({
            title: 'Oops',
            message: 'Has superado el límite de asientos',
            type: 'warning',
            offset: 10,
            position: 'top-right'
          });
          //this.stopLoading();
        }
      } else if (this.data.seleccionado) {
        this.$emit("loading", true);
        this.positionColor = 0;
        this.color = this.colorsTransition[this.positionColor]

        //console.log(formData)



        axios.post(this.serviceTour.url + 'admin/seat/unbooking', formData, this.config)
          .then(response => {
            //console.log(response)
            let seatToSend = { isAdd: false, seat: formData.seat }
            this.$emit("updateCounterSeat", seatToSend);
            this.stopLoading();

          })
          .catch(e => {
            console.log(e)
          })

      }

    }
  },
  mounted() {
    this.serviceTour = SERVICE_TOURS[0]
    this.config = {
      headers: {
        Authorization: 'Bearer ' + this.serviceTour.token
      }
    }
    this.idBooking = this.$route.query.id;
    this.userId = localStorage.getItem('userId');
    //console.log("selecionado seat " + this.data.seleccionado)
    if (this.data.seleccionado)
      this.color = this.colorsTransition[1];
  }
};

</script>
