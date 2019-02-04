<template>
  <div id="listUnityCompany">
    <Menu class="mb-4"></Menu>
    <div class="container-lg">
      <v-container grid-list-md>
        <v-layout row wrap justify-center align-center>
          <v-flex xs12 mb-3>
            <div class="subhead">
              <span class="headline">Boletos</span><br />
              <span class="gris--text subheading">Listado boletos</span><br />
            </div>
          </v-flex>
          <v-flex xs7>
            <el-input placeholder="Buscar boleto..." v-model="searchInput" size='medium' style="width:100%" clearable>ƒ</el-input>
          </v-flex>
          <v-flex xs2 text-xs-left pl-5>
            <span class="negro--text subheading highlighted">Boletos</span><span class="ml-1 counter">{{listUnitys.length}}</span>
          </v-flex>
          <v-flex xs3 ma-0 pa-0 text-xs-right>

          </v-flex>
          <v-flex xs12 mb-3>
            <v-divider></v-divider>
          </v-flex>


        </v-layout>
      </v-container>
    </div>
    <v-dialog v-model="dialog" max-width="500" persistent>
      <v-card>
        <v-card-title class="headline"><v-icon x-large color="info2" class="mr-2">info</v-icon>Aviso</v-card-title>
        <v-card-text><span>¿Esta seguro de elimnar la unidad de trasporte </span><span class="highlighted">{{toDelete.number}}</span><span class="body-1">? Si ya se han asignado horarios a esta unidad de transporte estos permacerán igual.</span></v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="btndialog" flat="flat" @click.native="dialog=false">Cancelar</v-btn>
          <v-btn color="btndialog" flat="flat" @click.native="confirmDelete">Aceptar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
// import ViewCardRoute from './ViewCardRoute'
import Menu from '../Menu'
import axios from 'axios'
import { HTTP, MBOX_ACC_TOKEN } from '../../../app.config'
import store from '../../../store'
require('../../../../static/css/style.css')
var _ = require('lodash')
export default {
  name: 'list-unity-company',
  components: {
    Menu
    // ViewCardRoute
  },
  data() {
    return {
      color: ['#00A0B0', '#CC333F', '#EB6841', '#EDC951', '#42C916', '#9FF9F0', '#F77692', '#4AE2BC', '#54FFB4', '#BCE2FF', '#F7B2CE', '#5EED78', '#2EEAE1', '#BA13DB', '#F271DA', '#29AD3D', '#1B79B7', '#F7DC62', '#8437D6', '#22B5A8', '#5698B1', '#FDB8BD', '#FF4D9A', '#D92976', '#22B857', '#151FD2', '#8A50F9', '#E4DB7A', '#3064F7', '#C225A3'],
      backgroundChip: 'citrus',
      isVisbleNew: false,
      items: ['1', '2'],
      form: {
        number: '',
        owner: '',
        floor: 'Uno',
        color: '',
        company: '',
        seats: [{floor: '1', number: ''}]
      },
      formUpdate: {},
      company: '',
      seatsFloorOne: '',
      seatsFloorSecond: '',
      listUnitys: [],
      headers: [{
          text: 'Número Unidad',
          align: 'center',
          sortable: true,
          value: 'number'
        },
        { text: 'Nombre Propietario', value: 'owner', align: 'left' },
        { text: 'Pisos', value: 'floor', align: 'left' },
        { text: 'Número de asientos', value: 'carbs', align: 'center', sortable: false },
        { text: '', value: '', align: 'left', sortable: false  }
      ],
      rules: {
        required: (value) => !!value || 'Requerido',
        numero_unico: (v) => this.existeNumero(v) || 'Ya existe este número',
        max: (v) => v.length <= 40 || 'Máximo 40 caracteres',
        max5: (v) => v.length <= 5 || 'Máximo 5 caracteres',
        minseats: (v) => v > 0 || 'Debe ser mayor a 0'
      },
      dialog: false,
      listUnitysOriginal: [],
      searchInput: '',
      toDelete: '',
      companyId: null
    }
  },
  filters: {

  },
  computed: {

  },
  watch: {
    searchInput(val) {
      let result = _.filter(this.listUnitysOriginal,
        function(o) {
          return o.owner.toLowerCase().indexOf(val.toLowerCase()) > -1 || String(o.number).indexOf(String(val)) > -1
        }
      )
      this.listUnitys = result
    }
  },
  methods: {
    loadData() {
      this.$Progress.start();
      HTTP.get(`company/find/${this.companyId}`)
        .then(response => {
          let company = response.data
          //console.log(company)
          this.listUnitys = company.transports
          this.listUnitysOriginal = this.listUnitys;
          this.company = company.cooperativa;
          this.$Progress.finish();
        })
        .catch(e => {
          console.log(e)
          this.$Progress.fail();
        })
    }
  },
  created() {
    this.companyId = localStorage.getItem('companyId')
    this.loadData()
  },
  mouted() {

  }
};
</script>
<style>
</style>
