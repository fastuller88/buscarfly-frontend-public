<template>
  <div>
    <div id="dashboard" class="greygit">
      <Menu></Menu>
    </div>
    <div class="greygit">
      <v-layout row wrap align-content-center align-content-space-between justify-center>
        <v-flex md3 class="white">
          <v-card flat>
            <v-layout pa-4 row wrap fluid fill-height>
              <v-flex>
                <v-flex xs12 mb-3>
                  <v-layout row wrap>
                    <v-flex xs12 text-xs-left>
                      <span class="subheading font-weight-bold" >Boletería</span>
                    </v-flex>
                    <v-flex xs12 text-xs-left>
                      <v-btn small color="buscar" dark to="admin/schedule/search">
                        Horarios<v-icon class="ml-2">search</v-icon>
                      </v-btn>
                      <v-btn small color="fly" dark to="admin/tickets">
                        Reservas<v-icon class="ml-2">fas fa-ticket-alt</v-icon>
                      </v-btn>
                    </v-flex>
                  </v-layout>
                </v-flex>
                <v-flex xs12 my-1>
                  <v-divider></v-divider>
                </v-flex my-1>
                <v-flex xs12 my-1 mt-3>
                  <PanelTimeTables></PanelTimeTables>
                </v-flex>
                <v-flex xs12 my-1>
                  <v-divider></v-divider>
                </v-flex>
                <v-flex xs12 my-1>
                  <PanelRoutes></PanelRoutes>
                </v-flex>
              </v-flex>
            </v-layout>
          </v-card>
        </v-flex>
        <v-flex md6 class="text-xs-left" px-2>
          <PanelTours></PanelTours>
        </v-flex>
        <v-flex md3 class="" pr-3>
<!--           <v-card class="mx-auto card-resultado my-3" max-width="400" flat>
            <v-card-title>
              <span class="subheading font-weight-bold">Actividad reciente</span>
            </v-card-title>
            <v-card-text>
            <span class="body-1 font-weight-bold">Ruta creada Cuenaca-Gualaquiza</span><br/>
            <small class="gris--text">Alguna información extra -</small> <small class="gris--text"> Otra mierda</small>
            </v-card-text>
          </v-card> -->
          <v-card class="mt-5 mx-auto card-resultado" max-width="350" flat>
            <v-sheet class="v-sheet--offset mx-auto " color="gris3" elevation="0" max-width="calc(100% - 32px)">
              <v-sparkline height=100 :labels="labels" :value="value" color="#431195" line-width="2" padding="16"></v-sparkline>
            </v-sheet>
            <v-card-text class="pt-0">
              <div class="title font-weight-light mb-2">Ventas globales en este día</div>
              <v-divider></v-divider>
            </v-card-text>
            <v-card-actions class="justify-center">
                <v-btn small block flat>Ir al reporte</v-btn>
              </v-card-actions>
          </v-card>
        </v-flex>
      </v-layout>
    </div>
  </div>
</template>
<script>
require('../../../static/css/style.css')
import PanelRoutes from './panelDashboard/PanelRoutes';
import PanelTimeTables from './panelDashboard/PanelTimeTables';
import PanelTours from './panelDashboard/PanelTours';
import store from '../../store'
import { APIENDPOINT, URLWEB, HTTP } from '../../app.config';
import Menu from './MainMenu'
export default {
  name: 'dashboard',
  components: {
    Menu,
    PanelRoutes,
    PanelTimeTables,
    PanelTours
  },
  data() {
    return {
      isLogo: true,
      data: {},
      isUpdateCompany: false,
      logoDefault: "company_default.svg",
      nameFile: "",
      companyId: "",
      urlEndPoint: APIENDPOINT + 'upload',
      urlLogos: "./upload/",
      showUpload: false,
      imageUrl: '',
      labels: [
        '12am',
        '3am',
        '6am',
        '9am',
        '12pm',
        '3pm',
        '6pm',
        '9pm'
      ],
      value: [
        200,
        675,
        410,
        390,
        310,
        460,
        250,
        240
      ]
    }
  },
  methods: {
    goToSettigns() {
      this.$router.push('/admin/settings/profile')
    },
    logout() {
      this.$store.dispatch('logout')
      this.session = this.$store.getters.isAuthenticated
    }
  },
  mounted() {
    this.logo = URLWEB + "/upload/" + localStorage.getItem('logo');
    this.$Progress.start();
    this.companyId = localStorage.getItem('companyId')
    HTTP.get('admin/company/' + this.companyId)
      .then(response => {
        let infoCompany = response.data.company
        this.data = infoCompany;
        this.$Progress.finish();
      }).catch(e => {
        console.log(e)
        this.$Progress.fail();
      });
  }
};

</script>
<style scoped>
.v-sheet--offset {
  top: -24px;
  position: relative;
}

</style>
