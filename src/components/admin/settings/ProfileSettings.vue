<template>
  <div id="companySettings">
    <Menu></Menu>
    <div class="container-lg">
      <v-container grid-list-md>
        <v-layout row wrap >
          <v-flex md3>
            <MenuVertical active="0"></MenuVertical>
          </v-flex>
          <v-flex md9>
            <v-layout row wrap ml-3>
            <v-flex xs12>
              <div class="subhead">
                <span class="headline">General</span>
              </div>
            </v-flex>
            <v-flex xs12 mb-4>
              <v-divider></v-divider>
            </v-flex>
            <v-flex md12>
               <v-layout row wrap>
                <v-flex md8>
                    <v-layout row wrap>
                      <v-flex xs12>
                        <span class="body-2">Nombre</span>
                      </v-flex>
                      <v-flex xs12>
                        <el-input  v-model="data.name"></el-input>
                        <br/><small class="gris--text">El nombre de tu empresa, como se mostrará a tus clientes.</small>
                      </v-flex>
                      <v-flex xs12 mt-3>
                        <span class="body-2">Idioma</span>
                      </v-flex>
                      <v-flex xs12>
                        <el-input disabled  v-model="data.language"></el-input>
                        <br/><small class="gris--text">El idioma por defecto de tu tienda. La página de inicio de tu área de reserva se abrirá en este idioma por defecto.</small>
                      </v-flex>
                      <v-flex xs12 mt-3>
                        <span class="body-2">Moneda</span>
                      </v-flex>
                      <v-flex xs12>
                        <el-input disabled v-model="data.currency"></el-input>
                        <br/><small class="gris--text">Todos los precios de los boletos, y todos los pagos serán recibido en esta moneda.</small>
                      </v-flex>
                      <v-flex xs12 mt-3>
                        <span class="body-2">Zona horaria</span>
                      </v-flex>
                      <v-flex xs12>
                        <el-input disabled v-model="data.timezone"></el-input>
                         <br/><small class="gris--text">La zona horaria predeterminada de tu empresa. Sin embargo, esta zona horaria se refiere solo a las marcas de tiempo que se muestran en el área de administración. Las zonas horarias para los horarios de salida / llegada están vinculadas a la estación correspondiente.</small>
                      </v-flex>
                      <v-flex xs12 mt-3>
                        <span class="body-2">Visibilidad</span>
                      </v-flex>
                      <v-flex xs12>
                        <v-switch
                          v-model="data.private"
                          hide-details
                        ></v-switch>
                         <br/><small class="gris--text">Si su tienda estará o no disponible para los clientes. Útil para hacer su tienda "privada" hasta que todo esté configurado.</small>
                      </v-flex>
                      <v-flex xs12 mt-3>
                        <v-btn class="button-completion">Actualizar información</v-btn>
                      </v-flex>
                    </v-layout>
                </v-flex>
                <v-flex md4>
                  <v-card flat>
                    <v-flex xs12 text-xs-center layout align-center justify-center mb-3 v-if="!showUpload">
                        <img style="max-width:100%; max-height:230px" :src="urlLogos+logo" >
                    </v-flex>
                    <v-flex text-xs-center mb-4 v-if="!showUpload">
                      <el-button type="text" @click="showUpload=true; nameFile=''; imageUrl=''">Cambiar imagen</el-button>
                    </v-flex>
                  </v-card>
                </v-flex>
               </v-layout>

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
      data:{},
      nameFile:'',
      imageUrl: '',
      logoDefault: "company_default.svg",
      logo: '',
      showUpload: false,
      urlEndPoint: APIENDPOINT + 'upload',
      urlLogos: "../../upload/",
      dialog: false,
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
    updateInfoCompany() {
      HTTP.post('admin/company', this.company)
        .then(response => {
          console.log(response)
          this.isUpdateCompany = false
        })
    },
    updateLogoCompany() {
      let data = { id: this.companyId, data: { logo: this.nameFile } }
      HTTP.post('admin/company', data)
        .then(response => {
          this.showUpload = false
          this.company.data.logo = this.nameFile
          localStorage.setItem('logo', this.nameFile)
          console.log(this.nameFile)
          if (this.nameFile == "") {
            this.company.data.logo = this.logoDefault
            localStorage.setItem('logo', this.logoDefault)
          }
        })
    },
    handleAvatarSuccess(res, file) {
      this.imageUrl = URL.createObjectURL(file.raw);
      this.nameFile = res.nameFile
    },
    loadData() {
      this.$Progress.start();
      HTTP.get('admin/company/' + this.companyId)
        .then(response => {
          let data = response.data.company
          console.log(data)
          if (data.logo == "") {
            this.data.logo = this.logoDefault
            this.logo = this.logoDefault;
            localStorage.setItem('logo', this.logoDefault)
          }
          this.$Progress.finish();
        }).catch(e => {
          console.log(e)
          this.$Progress.fail();
        });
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
<style scoped>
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
