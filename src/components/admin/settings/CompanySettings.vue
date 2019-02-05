<template>
  <div id="companySettings">
    <Menu></Menu>
    <div class="container-lg">
      <v-container grid-list-md>
        <v-layout row wrap >
          <v-flex md3>
            <MenuVertical active="1"></MenuVertical>
          </v-flex>
          <v-flex md9>
            <v-layout row wrap ml-3>
            <v-flex xs12>
              <div class="subhead">
                <span class="headline">Información de la empresa</span>
              </div>
            </v-flex>
            <v-flex xs12 mb-4>
              <v-divider></v-divider>
            </v-flex>
            <v-flex md12>
               <v-layout row wrap>
                <v-flex md9>
                    <v-layout row wrap>
                      <v-flex xs12>
                        <span class="body-2">Nombre de la empresa</span>
                      </v-flex>
                      <v-flex xs12>
                        <el-input  v-model="nameCompany"></el-input>
                        <br/><small class="gris--text">Nombre completo y legal de tu empresa</small>
                      </v-flex>
                      <v-flex xs12>
                        <span class="body-2">RUC de la empresa</span>
                      </v-flex>
                      <v-flex xs12>
                        <el-input  v-model="identifyCompany"></el-input>
                        <br/><small class="gris--text">Número de identificación de tu empresa</small>
                      </v-flex>
                      <v-flex xs12 mt-3>
                        <span class="body-2">Dirección</span>
                      </v-flex>
                      <v-flex xs12>
                        <el-input v-model="addressCompany"></el-input>
                        <br/><small class="gris--text">Dirección en dónde se encuentra tu empresa de transporte.</small>
                      </v-flex>
                      <v-flex xs12 mt-3>
                        <span class="body-2">País</span>
                      </v-flex>
                      <v-flex xs12>
                        <el-input v-model="country"></el-input>
                        <br/><small class="gris--text">El país dónde se encuentra la oficina principal de tu empresa</small>
                      </v-flex>
                      <v-flex xs12 mt-3>
                        <span class="body-2">Número de teléfono</span>
                      </v-flex>
                      <v-flex xs12>
                        <el-input v-model="phone"></el-input>
                        <br/><small class="gris--text">Contacto telefónico al cual tus clientes pueden llamar</small>
                      </v-flex>
                      <v-flex xs12 mt-3>
                        <span class="body-2">Correo electrónico</span>
                      </v-flex>
                      <v-flex xs12>
                        <el-input v-model="email"></el-input>
                        <br/><small class="gris--text">Dirección de correo electrónicoal cual tus clientes pueden escribirte</small>
                      </v-flex>
                      <v-flex xs12 mt-3>
                        <span class="body-2">Página web</span>
                      </v-flex>
                      <v-flex xs12>
                        <el-input v-model="web"></el-input>
                        <br/><small class="gris--text">Tus clientes podrán ver tu página web</small>
                      </v-flex>
                      <v-flex xs12 mt-3>
                        <span class="body-2">Correo para notificaciones</span>
                      </v-flex>
                      <v-flex xs12>
                        <el-input v-model="emailNotify"></el-input>
                        <br/><small class="gris--text">Rrutas te enviará notificaciones a este correo electrónico</small>
                      </v-flex>
                      <v-flex xs12 mt-3>
                        <v-btn class="buscar white--text">Actualizar información</v-btn>
                      </v-flex>
                    </v-layout>
                </v-flex>

               </v-layout>

            </v-flex>
            </v-layout>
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
import Menu from '../MainMenu'
import MenuVertical from './Menu'
import axios from 'axios'
import {APIENDPOINT, HTTP, MBOX_ACC_TOKEN } from '../../../app.config'
import store from '../../../store'
require('../../../../static/css/style.css')
var _ = require('lodash')
export default {
  name: 'list-unity-company',
  components: {
    Menu,
    MenuVertical
  },
  data() {
    return {
      identifyCompany: '',
      emailNotify: '',
      web: '',
      email: '',
      phone: '',
      country: '',
      nameFile:'',
      imageUrl: '',
      logoDefault: "company_default.svg",
      logo: '',
      showUpload: false,
      urlEndPoint: APIENDPOINT + 'upload',
      urlLogos: "./upload/",
      addressCompany: "Español",
      currency: "USD",
      timeZone: "Ecuador",
      visibility: false,
      nameCompany: '',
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
  },
  methods: {
    loadData() {
      this.$Progress.start();
      HTTP.get(`company/find/${this.companyId}`)
        .then(response => {
          let company = response.data
          if (company.logo == "") {
            this.logo = this.logoDefault
          } else this.logo = company.logo;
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
.avatar-uploader .el-upload {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

.avatar-uploader .el-upload:hover {
  border-color: #409EFF;
}

.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  line-height: 178px ! important;
  text-align: center;
}

.avatar {
  width: 178px;
  height: 178px;
  display: block;
}

.logo {
  font-family: 'Montserrat', sans-serif;
  font-size: 32px;
  letter-spacing: -.07em;
  font-weight: bold;
  font-style: italic;
  color: white;
  padding: 5px
}

.el-dropdown-link2 {
  cursor: pointer;
  color: white;
  font-size: 18px;
}

.el-icon-arrow-down {
  font-size: 14px;
}

.el-dropdown-menu__item {
  font-family: Helvetica Neue, Helvetica, PingFang SC, Hiragino Sans GB, Microsoft YaHei, SimSun, sans-serif;
}

.dropdown-divider {
  height: 1px;
  margin: 8px 1px;
  background-color: #e1e4e8;
}

.item {
  font-family: Helvetica Neue, Helvetica, PingFang SC, Hiragino Sans GB, Microsoft YaHei, SimSun, sans-serif;
  list-style-type: none;
}

</style>
