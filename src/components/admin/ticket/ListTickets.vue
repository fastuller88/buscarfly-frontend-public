<template>
  <div id="listUnityCompany">
    <Menu class="mb-4"></Menu>
    <div class="container-xl">
      <v-container grid-list-md>
        <v-layout row wrap justify-center align-center>
          <v-flex xs12 mb-1>
            <div class="subhead">
            <router-link to="/admin" class="headline link">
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
                <v-flex xs3 text-xs-center><span class="font-weight-medium">Fecha de Reserva</span></v-flex>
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
                  <el-input v-model="searchInput" size='small' style="width:100%" clearable></el-input>
                </v-flex>
                <v-flex xs3>
                  <v-layout row wrap>
                    <v-flex xs6>
                      <el-date-picker style="width:100%" size='small' v-model="desde" type="date" placeholder="Desde" format="dd-MM-yyyy"  value-format="dd-MM-yyyy">
                      </el-date-picker>
                    </v-flex>
                    <v-flex xs6>
                      <el-date-picker style="width:100%" size='small' v-model="hasta" type="date" placeholder="Hasta" format="dd-MM-yyyy" value-format="dd-MM-yyyy">
                      </el-date-picker>
                    </v-flex>
                  </v-layout>
                </v-flex>
                <v-flex xs1></v-flex>
                <v-flex xs2>
                    <el-input v-model="searchInput" size='small' style="width:100%" clearable></el-input>
                </v-flex>
                <v-flex xs1>

                </v-flex>
                <v-flex xs2>
                    <el-input v-model="searchInput" size='small' style="width:100%" clearable></el-input>
                </v-flex>
                <v-flex xs2>
                    <el-input v-model="searchInput" size='small' style="width:100%" clearable></el-input>
                </v-flex>
<!--                 <v-flex xs1></v-flex> -->
<!--                 <v-flex xs1></v-flex> -->
              </v-layout>
            </v-card>
          </v-flex>
          <v-flex xs12>
            <v-divider></v-divider>
          </v-flex>
          <v-flex xs12 v-for="ticket in listTickets">
              <TicketViewCard :data="ticket"></TicketViewCard>
          </v-flex>


        </v-layout>
      </v-container>
    </div>

  </div>
</template>
<script>
// import ViewCardRoute from './ViewCardRoute'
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
      desde:'',
      hasta:'',
      dialog: false,
      searchInput: '',
      isCompleted: true,
      companyId:'',
      listTickets: '',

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
    loadData() {
      this.$Progress.start();
      this.companyId = localStorage.getItem('companyId')
      let filters = {
        companyId : this.companyId
      }
      HTTP.post('admin/tickets/find', filters)
        .then(response => {
           let result = response.data;
           this.listTickets = result;
           console.log(result);
           this.$Progress.finish();
           this.isCompleted= false;
          //console.log(response)

        })
        .catch(e => {
          console.log(e)
           this.$Progress.fail();
            this.isCompleted= false;
        })

    }
  },
  created() {
    this.loadData()
  },
  mouted() {

  }
};
</script>
<style>
</style>
