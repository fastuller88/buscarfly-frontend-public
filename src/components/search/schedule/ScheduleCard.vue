<template>
  <div id="horarios" style="width:100%">
    <v-layout column>
      <v-flex xs12>
        <v-card @click="goToBooking" flat hover class="white card-resultado px-2 pb-2">
          <v-card-title>
            <v-layout justify-center align-center row wrap>
              <!-- ********************** version web ******************** -->
              <v-flex xs12 ma-y py-0 v-if="!isOneCompany">
                <img height="28px" :src="horario.company.logo"></img>
              </v-flex>
              <v-flex xs12 class="text-xs-left" style="margin-bottom:-20px;" hidden-md-and-down>
                <v-layout row wrap class="pb-2">
                  <v-flex xs6 text-xs-center d-flex align-center py-0>
                    <span class="headline textpres--text  font-weight-black">{{ horario.departure }}</span>
                    <span class="duration">
                      <span class="separator-duration"></span>
                      {{horario.duracion_horas}}h{{horario.duracion_minutos}}
                      <span class="separator-duration"></span>
                    </span>
                    </span>
                  </v-flex>
                  <v-flex xs4 align-center py-0 align-center>
                    <span class="headline textpres--text font-weight-black ">{{ getTimeArrived(horario.arrival_time) }}</span>
                    <!-- <span class="subheading font-weight-thin textpres--text">{{horario.lugar_destino.county }}</span><br /> -->
                  </v-flex>
                  <v-flex xs2 class="text-xs-right" py-0 align-center>
                    <!-- <span class="caption mr-1">Precio por {{adultos}} adulto</span> -->
                    <!-- <v-icon size="20px">person</v-icon> -->
                    <!-- <span class="body-1 ml-2 mr-1">$</span> -->
                    <span class="headline font-weight-black textpres--text">{{currency}} {{horario.prices.types[0].types.adult.value * adultos}}</span>
                  </v-flex>
                  <v-flex xs6 py-0 align-center>
                    <span class="subheading font-weight-thin textpres--text">{{horario.lugar_origen.county }}</span>
                  </v-flex>
                  <v-flex xs4 py-0 align-center>
                    <span class="subheading font-weight-thin textpres--text">{{horario.lugar_destino.county }}</span>
                  </v-flex>
                </v-layout>
              </v-flex>
              <!-- ********************** version phone ******************** -->
              <v-flex xs12 class="text-xs-left" style="margin-bottom:-20px;" hidden-lg-and-up>
                <v-layout row wrap class="pb-2">
                  <v-flex xs6 text-xs-center d-flex align-center py-0>
                    <span class="title textpres--text  font-weight-black">{{ horario.departure }}</span>
                    <span class="duration">
                      <span class="separator-duration"></span>
                      {{horario.duracion_horas}}h{{horario.duracion_minutos}}
                      <span class="separator-duration"></span>
                    </span>
                    </span>
                  </v-flex>
                  <v-flex xs6 align-center py-0 align-center>
                    <span class="title textpres--text font-weight-black ">{{ getTimeArrived(horario.arrival_time) }}</span>
                    <!-- <span class="subheading font-weight-thin textpres--text">{{horario.lugar_destino.county }}</span><br /> -->
                  </v-flex>
                  <v-flex xs6 py-0 align-center>
                    <span class="subheading font-weight-thin textpres--text">{{horario.lugar_origen.county }}</span>
                  </v-flex>
                  <v-flex xs4 py-0 align-center>
                    <span class="subheading font-weight-thin textpres--text">{{horario.lugar_destino.county }}</span>
                  </v-flex>
                  <v-flex xs2 class="text-xs-right" py-0 align-center>
                    <!-- <span class="caption mr-1">Precio por {{adultos}} adulto</span> -->
                    <!-- <v-icon size="20px">person</v-icon> -->
                    <!-- <span class="body-1 ml-2 mr-1">$</span> -->
                    <span class="title font-weight-black textpres--text">{{currency}} {{horario.prices.types[0].types.adult.value * adultos}}</span>
                  </v-flex>
                </v-layout>
              </v-flex>
              <!-- ********************** version phone ******************** -->
              <v-flex xs12 class="text-xs-left mt-3" style="margin-bottom:-10px;" hidden-lg-and-up>
                <v-layout row wrap>
                  <v-flex xs8 mt>
                    <span class="caption textpres--text text-capitalize">{{ $t('card-schedule-route') }}: {{horario.tramo_corto}}</span>
                  </v-flex>
                  <v-flex xs4 text-xs-right v-if="horario.unity">
                    <span class="textpres--text"><span class="strong font-weight-black">{{horario. amount_seats_unity - horario.amount_seats_booking}}</span> {{ $t('card-schedule-seats')}} <br />{{ $t('card-schedule-aviables')}}</span>
                  </v-flex>
                  <v-flex xs12 v-if="String(horario.prices.types[1].active) == String('false')">
                    <v-layout row wrap>
                      <v-flex xs12 md6>
                      </v-flex>
                      <v-flex xs12 md6>
                        <el-alert title="Este tramo solo se vende en ventanilla" type="warning" :closable="false">
                        </el-alert>
                      </v-flex>
                    </v-layout>
                  </v-flex>
                  <v-flex xs12 v-else>
                    <v-layout row wrap>
                      <v-flex xs12 md6>
                      </v-flex>
                      <v-flex xs12 md6>
                        <el-alert title="Venta en línea disponible" type="success" :closable="false">
                        </el-alert>
                      </v-flex>
                    </v-layout>
                  </v-flex>                  
                </v-layout>
              </v-flex>
              <!-- ********************** version web ******************** -->
              <v-flex xs12 class="text-xs-left mt-3" style="margin-bottom:-10px;" hidden-md-and-down>
                <v-layout row wrap>
                  <v-flex xs10 mt>
                    <span class="caption textpres--text text-capitalize">{{ $t('card-schedule-route') }}: {{horario.tramo_corto}}</span>
                  </v-flex>
                  <v-flex xs2 text-xs-right v-if="horario.unity">
                    <span class="subheading textpres--text"><span class="strong font-weight-black">{{horario.amount_seats_unity - horario.amount_seats_booking}}</span> {{ $t('card-schedule-seats')}} <br />{{ $t('card-schedule-aviables')}}</span>
                  </v-flex>
                  <v-flex xs12 v-if="String(horario.prices.types[1].active) == String('false')">
                    <v-layout row wrap>
                      <v-flex xs12 md6>
                      </v-flex>
                      <v-flex xs12 md6>
                        <el-alert title="Este tramo solo se vende en ventanilla" type="warning" :closable="false">
                        </el-alert>
                      </v-flex>
                    </v-layout>
                  </v-flex>
                  <v-flex xs12 v-else>
                    <v-layout row wrap>
                      <v-flex xs12 md6>
                      </v-flex>
                      <v-flex xs12 md6>
                        <el-alert title="Venta en línea disponible" type="success" :closable="false">
                        </el-alert>
                      </v-flex>
                    </v-layout>
                  </v-flex>                   
                </v-layout>
              </v-flex>
            </v-layout>
          </v-card-title>
          <!--           <v-card-actions class="hidden-xs-only">
            <v-flex xs12 class="ml-2 mr-2">
              <v-layout justify-center align-center row>              
                <v-flex xs12 class="grey lighten-3 text-xs-center mr-1">
                  <span class="caption">{{ horario.departure }}</span>
                  <v-icon class="ml-3 mr-3" size="15px" color="primaryold">directions_bus</v-icon>
                  <span class="caption">{{ getTimeArrived(horario.arrival_time) }}</span>
                </v-flex>
              </v-layout>
            </v-flex>
            <v-spacer></v-spacer>
              <v-btn outline small color="primaryold" @click="goToBooking">Vender</v-btn> 
          </v-card-actions> -->
        </v-card>
      </v-flex>
    </v-layout>
  </div>
</template>
<script>
import Vue from 'vue'
import axios from 'axios';
import { HTTP, URLWEB, VALOR_SERVICIO } from '../../../app.config';

export default {
  components: {

  },
  props: ['adultos', 'horario', 'fechaSalida', 'company', 'isOneCompany'],
  data() {
    return {
      isVisibleDetalles: false,
      url: "../../upload/",
      companyId: '',
      currency: '',
    }
  },
  methods: {
    getTimeArrived(val) {
      return val.substring(0, 5)
    },
    goToBooking() {
      if (String(this.horario.prices.types[1].active) == String("true")) {
        if (this.horario.company.web_shop == '') {
          const idTour = this.horario.idTour;
          const idTrack = this.horario.id;
          console.log(this.horario)
          const domain = this.company ? this.company.domain : this.horario.company.domain;
          this.$router.push(domain + `/booking/tour/${idTour}/track/${idTrack}`);
        }else{
          // this.$router.go(this.horario.company.web_shop)
          window.open(this.horario.company.web_shop, '_blank')
        }

      }
    }
  },
  mounted() {
    console.log(this.horario)
    this.currency = this.horario.prices.currency.symbol;
    this.companyId = localStorage.getItem('companyId');
  },

};

</script>
<style scoped>
.texto-opaco {
  color: rgba(0, 0, 0, .54) ! important
}

.card-resultado {
  border-style: solid ! important;
  border-width: 1px ! important;
  border-color: rgba(0, 0, 0, .2) ! important;
  border-radius: 10px ! important;
  margin-top: 3px ! important;
}

.caja-hora {
  width: 200px;
}

.caja-nombres-ciudad {
  width: 188px;
}

.negrita {
  font-weight: bold;
}

a {
  text-decoration: none
}

.duration {
  color: #a1a9c3;
  font-size: 14px;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  text-align: center;
  width: 100%;
}

.separator-duration {
  background-color: #a1a9c3;
  -webkit-box-flex: 2;
  -ms-flex-positive: 2;
  flex-grow: 2;
  height: 1px;
  margin: auto 4px;
  border-radius: 1px;
  opacity: .45;
}

</style>
