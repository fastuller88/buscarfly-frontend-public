<template>
  <div>
  <div id="dashboard" class="greygit">
  <Menu></Menu>
  </div>
    <div>
      <v-layout row wrap align-content-center align-content-space-between justify-center>
        <v-flex md3 class="white">
          <v-card flat>
            <v-layout pa-4 row wrap>
              <v-flex>
              <v-flex xs12 mb-3>
                    <v-layout row wrap>
                      <v-flex xs12 text-xs-left>
                        <span class="subheading font-weight-bold" >Boletería</span>
                      </v-flex>
                      <v-flex xs12 text-xs-left>
                        <v-btn small color="buscar" dark to="admin/schedule/search">
                          Buscar horarios<v-icon class="ml-2">search</v-icon>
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
        <v-flex md7  class="greygit">
         <v-card
            class="mt-3 mx-auto"
            max-width="400"
          >
            <v-sheet
              class="v-sheet--offset mx-auto"
              color="cyan"
              elevation="12"
              max-width="calc(100% - 32px)"
            >
              <v-sparkline
                :labels="labels"
                :value="value"
                color="white"
                line-width="2"
                padding="16"
              ></v-sparkline>
            </v-sheet>

            <v-card-text class="pt-0">
              <div class="title font-weight-light mb-2">User Registrations</div>
              <div class="subheading font-weight-light grey--text">Last Campaign Performance</div>
              <v-divider class="my-2"></v-divider>
              <v-icon
                class="mr-2"
                small
              >
                mdi-clock
              </v-icon>
              <span class="caption grey--text font-weight-light">last registration 26 minutes ago</span>
            </v-card-text>
          </v-card>          
        </v-flex>
        <v-flex md2  class="greygit">
        </v-flex>
      </v-layout>
    </div>
</div>
</template>
<script>
require('../../../static/css/style.css')
import PanelRoutes from './panelDashboard/PanelRoutes';
import PanelTimeTables from './panelDashboard/PanelTimeTables';
import store from '../../store'
import { APIENDPOINT, URLWEB, HTTP } from '../../app.config';
import Menu from './MainMenu'
export default {
  name: 'dashboard',
  components: {
    Menu,
    PanelRoutes,
    PanelTimeTables
  },
  data() {
    return {
      isLogo: true,
      data:{},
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
    goToSettigns(){
      this.$router.push('/admin/settings/profile')
    },
    logout() {
      this.$store.dispatch('logout')
      this.session = this.$store.getters.isAuthenticated
    }
  },
  mounted() {
    this.logo = URLWEB+"/upload/" + localStorage.getItem('logo');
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
