<template>
  <div id="listUnityCompany">
    <Menu class="mb-4"></Menu>
    <div class="container-xxl">
      <v-container grid-list-md>
        <v-layout row wrap justify-center align-center>
          <v-flex xs12 mb-1>
            <div class="subhead">
            <router-link :to="COMPANY_DOMAIN+'/admin'" class="headline link">
              Administración /
            </router-link>
              <span class="headline">Boletos</span><br />
              <span class="gris--text subheading">Listado boletos</span><br />
              <span class="negro--text subheading highlighted">Boletos</span><span class="ml-1 counter">{{listTickets.length}}</span>
            </div>
          </v-flex>

          <v-flex xs12 mb-4>
            <v-divider></v-divider>
          </v-flex>
          <v-flex xs12>
            <v-card flat>
              <v-layout row wrap px-2>
                <v-flex xs1><span class="font-weight-medium">Boleto</span></v-flex>
                <v-flex xs2 text-xs-center><span class="font-weight-medium">Fecha de Reserva</span></v-flex>
                <v-flex xs1><span class="font-weight-medium">N° Asiento</span></v-flex>
                <v-flex xs2><span class="font-weight-medium">Trayecto</span></v-flex>
                <v-flex xs1><span class="font-weight-medium">Estado</span></v-flex>
                <v-flex xs2><span class="font-weight-medium">Pasajero</span></v-flex>
                <v-flex xs2><span class="font-weight-medium">Agente</span></v-flex>
<!--                 <v-flex xs1><span class="font-weight-medium">Tipo</span></v-flex> -->
                <v-flex xs12>
                  <v-divider></v-divider>
                </v-flex>
              </v-layout>
            </v-card>
          </v-flex>
          <v-flex xs12>
            <v-card flat color="gris3" class="card-resultado">
              <v-layout row wrap pa-2>
                <v-flex xs1>
                  <el-input v-model="codeTicket" size='small' style="width:100%" clearable></el-input>
                </v-flex>
                <v-flex xs2>
                  <v-layout row wrap>
                    <v-flex xs12>
                      <el-date-picker style="width:100%" size='small' v-model="desde" type="date" placeholder="Desde" format="dd-MM-yyyy"  value-format="dd-MM-yyyy">
                      </el-date-picker>
                    </v-flex>
                    <v-flex xs12>
                      <el-date-picker style="width:100%" size='small' v-model="hasta" type="date" placeholder="Hasta" format="dd-MM-yyyy" value-format="dd-MM-yyyy">
                      </el-date-picker>
                    </v-flex>
                  </v-layout>
                </v-flex>
                <v-flex xs1></v-flex>
                <v-flex xs2>
                  <el-select clearable v-model="trackSeleted" filterable size='small' placeholder="Trayecto"  style="width:100%">
                    <el-option
                      v-for="item, index in listTracks"
                      :key="index"
                      :label="item"
                      :value="item">
                    </el-option>
                  </el-select>
                </v-flex>
                <v-flex xs1>

                </v-flex>
                <v-flex xs2>
                    <el-input v-model="passanger" size='small' style="width:100%" clearable></el-input>
                </v-flex>
                <v-flex xs2>
                    <el-input v-model="searchInput" size='small' style="width:100%" clearable></el-input>
                </v-flex>
                <v-flex xs1 text-xs-right>
                  <el-button @click="getData()" style='height:38px, width:100%' type="danger" class='body-2 pa-2'>Buscar</el-button>
                </v-flex>
<!--                 <v-flex xs1></v-flex> -->
<!--                 <v-flex xs1></v-flex> -->
              </v-layout>
            </v-card>
          </v-flex>
          <v-flex xs12>
            <v-divider></v-divider>
          </v-flex>
          <v-flex xs12 v-for="ticket, index in listTickets">
              <small class="gris--text">{{index+1}}</small> <TicketViewCard :data="ticket"></TicketViewCard>
          </v-flex>
          <v-flex xs12 pa-2>
            <v-layout
              v-if="!isCompleted"
              my-3
              justify-center
              align-center
              row
              wrap
              class="box-no-result"
            >
              <v-flex xs12 text-xs-center>
                <v-progress-circular
                  indeterminate
                  color="gris"
                ></v-progress-circular>
                <v-flex xs12 text-xs-center mt-1>
                  <span class="gris--text">Cargando datos...</span>
                </v-flex>
              </v-flex>
            </v-layout>
          </v-flex>

          <v-flex xs12 pa-2>
            <v-layout
              v-if="listTickets.length == 0"
              my-3
              justify-center
              align-center
              row
              wrap
              class="box-no-result"
            >
              <v-flex xs6 text-xs-center>
                <span class="title gris--text">Ningún boleto encontrado para los filtros aplicados</span>
              </v-flex>
            </v-layout>
          </v-flex>
        </v-layout>
      </v-container>
    </div>

  </div>
</template>
<script>
// import ViewCardRoute from './ViewCardRoute'
import moment from 'moment'
import Menu from '../Menu';
import TicketViewCard from './TicketViewCard';
import axios from 'axios';
import { HTTP, MBOX_ACC_TOKEN } from '../../../app.config'
import store from '../../../store'
require('../../../../static/css/style.css')
var _ = require('lodash')
export default {
  name: 'list-unity-company',
  components: {
    Menu,
    TicketViewCard
  },
  data() {
    return {
      COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
      isCompleted: false,
      passanger: '',
      trackSeleted:'',
      desde:null,
      hasta:null,
      dialog: false,
      searchInput: '',
      isCompleted: true,
      companyId:'',
      listTickets: '',
      listTicketsOriginal: '',
      listTracks:[],
      codeTicket:''

    }
  },
  filters: {

  },
  computed: {

  },
  watch: {
    searchInput(val) {
      let result = _.filter(this.listTickets,
        function(o) {
          return o.owner.toLowerCase().indexOf(val.toLowerCase()) > -1 || String(o.number).indexOf(String(val)) > -1
        }
      )
      this.listTickets = result
    }
  },
  methods: {
    filtrarPassanger(){
      let result = _.filter(this.listTickets,
        function(o) {
          return o.owner.toLowerCase().indexOf(val.toLowerCase()) > -1 || String(o.number).indexOf(String(val)) > -1
        }
      )
      this.listTickets = result
    },
    getData() {
      //FIXME: la recuperación de tickets tiene que ser arreglada en el back porque no devuelve todos los tickets
      this.isCompleted= false;
      let tourId = this.$route.query.tour ? this.$route.query.tour : '';
      let traksNames = [];
      this.$Progress.start();
      this.companyId = localStorage.getItem('companyId')
      console.log(this.desde)
      if(!this.desde){
        this.desde = new Date();
      }
      if(!this.hasta){
        this.hasta = new Date();
      }

      let filters = {
        companyId : this.companyId,
        since: moment(this.desde, "DD-MM-YYYY").format("DD-MM-YYYY"),
        until: moment(this.hasta, "DD-MM-YYYY").format("DD-MM-YYYY"),
        track: this.trackSeleted,
        codeTicket: this.codeTicket,
        passanger: this.passanger,
        tour : tourId,
      }
      HTTP.post('admin/tickets/find', filters)
        .then(response => {
            this.isCompleted= true;
           let result = response.data;
           this.listTickets = result;
           console.log(response);
           if(this.listTracks.length==0){
             _.each(this.listTickets, ticket=>{
              traksNames.push(ticket.track)
             });
             this.listTracks = _.uniq(traksNames);
           }

           this.$Progress.finish();
           
          //console.log(response)

        })
        .catch(e => {
          console.log(e)
           this.$Progress.fail();
            this.isCompleted= true;
        })

    }
  },
  created() {
    this.desde = new Date();
    this.hasta = new Date();
    this.getData()


  },
  mouted() {

  }
};
</script>
<style>
</style>
