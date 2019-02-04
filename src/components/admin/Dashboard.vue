<template>
  <div id="dashboard" class="greygit">
    <!--   		<Menu></Menu>		 -->
    <div class="negro" style="justify-content: center">
      <v-toolbar flat class="negro mb-3" dark>
        <v-toolbar-title class="ma-0 pa-0">
          <span class="logo">RRutas</span>
        </v-toolbar-title>
        <v-spacer></v-spacer>
        <el-dropdown>
          <span class="el-dropdown-link2">Administrador</span>
          <el-dropdown-menu slot="dropdown" class="my-2">
            <li class="item px-3">{{company.data.email}}</li>
            <li class="item dropdown-divider"></li>
            <div @click="logout">
              <el-dropdown-item>
                <el-button @click="logout" type="text">Salir</el-button>
              </el-dropdown-item>
            </div>
          </el-dropdown-menu>
        </el-dropdown>
      </v-toolbar>
    </div>
    <v-layout row wrap class="container-lg" align-content-center align-content-space-between justify-center>
      <v-flex xs12 sm12 md5 lg4 mt-3 hidden-xs-only>
        <v-card class="white pa-4" max-width="370">
          <v-flex xs12 text-xs-center layout align-center justify-center mb-3 v-if="!showUpload">
            <img style="max-width:100%; max-height:230px" :src="urlLogos+company.data.logo" >
		      </v-flex>
            <v-flex text-xs-center mb-4 v-if="!showUpload">
              <el-button type="text" @click="showUpload=true; nameFile=''; imageUrl=''">Cambiar imagen</el-button>
            </v-flex>
            <v-flex xs12 text-xs-center layout align-center justify-center mb-3 v-if="showUpload">
              <el-upload class="avatar-uploader" name="foo" :action="urlEndPoint" :show-file-list="false" accept="image/*" :on-success="handleAvatarSuccess" :before-upload="beforeAvatarUpload">
                <img v-if="imageUrl" :src="imageUrl" class="avatar">
                <i v-else class="el-icon-plus avatar-uploader-icon"></i>
              </el-upload>
            </v-flex>
            <v-flex text-xs-center mb-5 v-if="showUpload">
              <v-btn small color="fly" dark @click="updateLogoCompany" flat>Guardar</v-btn>
              <v-btn small color="gris" dark @click="showUpload=false; imageUrl=''" flat>Cancelar</v-btn>
            </v-flex>
            <div v-show="!isUpdateCompany">
              <v-flex>
                <span class="headline">{{company.data.cooperativa}}</span><br />
                <span class="subheading gris--text mt-5">{{company.data.email}}</span><br />
                <span class="subheading gris--text">{{company.data.direccion}}</span><br />
                <span class="subheading gris--text">{{company.data.telefono}}</span>
              </v-flex>
              <v-flex text-xs-center>
                <v-btn color="gris3" block @click.stop="isUpdateCompany=true">Editar</v-btn>
              </v-flex>
            </div>
            <div v-show="isUpdateCompany">
              <v-flex>
                <v-text-field label="Nombre Empresa" v-model="company.data.cooperativa"></v-text-field>
              </v-flex>
              <v-flex>
                <v-text-field label="Email" v-model="company.data.email" disabled></v-text-field>
              </v-flex>
              <v-flex>
                <v-text-field label="Dirección" v-model="company.data.direccion"></v-text-field>
              </v-flex>
              <v-flex>
                <v-text-field label="Teléfono" v-model="company.data.telefono"></v-text-field>
              </v-flex>
              <v-flex text-xs-center>
                <v-btn small color="fly" dark @click="updateInfoCompany" flat>Guardar</v-btn>
                <v-btn small color="gris" dark @click="isUpdateCompany=false" flat>Cancelar</v-btn>
              </v-flex>
            </div>
        </v-card>
      </v-flex>
      <v-flex xs12 sm12 md7 lg8>
        <v-card flat color="greygit">
          <v-container fluid grid-list-lg>
            <v-layout wrap>
              <v-flex xs12 mb-3>
                <v-card to="" hover color="carbon" max-width="600">
                  <v-layout row wrap py-2 px-4>
                    <v-flex xs2 text-xs-left>
                      <img src="static/img/ilustraciones/undraw_map_primary.svg" height="80px" />
											</v-flex>
                      <v-flex xs10 text-xs-left class="white--text" pl-5>
                        <v-layout row wrap>
                          <v-flex xs12 text-xs-left>
                            <span class="headline negro--text ml-2 font-weight-medium">Rutas</span><br />
                          </v-flex>
                          <v-flex xs12 text-xs-left>
                            <v-btn small outline color="negro" dark to="admin/routes/new">
                              Nueva<v-icon class="ml-2">add</v-icon>
                            </v-btn>
                            <v-btn outline small color="negro" dark to="admin/routes/list-routes">
                              Mis Rutas<v-icon class="ml-2">list</v-icon>
                            </v-btn>
                          </v-flex>
                        </v-layout>
                      </v-flex>
                  </v-layout>
                </v-card>
              </v-flex>
              <v-flex xs12 mb-3>
                <v-card to="" hover color="applecore2" max-width="600">
                  <v-layout row wrap py-2 px-4>
                    <v-flex xs2 text-xs-left>
                      <img src="static/img/ilustraciones/undraw_maker_launch_crhe.svg" height="80px" />
											</v-flex>
                      <v-flex xs10 text-xs-left class="white--text" pl-5>
                        <v-layout row wrap>
                          <v-flex xs12 text-xs-left>
                            <span class="headline negro--text ml-2 font-weight-medium">Unidades de transporte</span><br />
                          </v-flex>
                          <v-flex xs12 text-xs-left>
                            <v-btn small outline color="negro" dark to="/admin/units/list-unit">
                              Mis Unidades<v-icon class="ml-2">list</v-icon>
                            </v-btn>
                          </v-flex>
                        </v-layout>
                      </v-flex>
                  </v-layout>
                </v-card>
              </v-flex>
              <v-flex xs12 mb-3>
                <v-card to="" hover color="turquoise" max-width="600">
                  <v-layout row wrap py-2 px-4>
                    <v-flex xs2 text-xs-left>
                      <img src="static/img/ilustraciones/undraw_wallet_aym5.svg" height="80px" />
											</v-flex>
                      <v-flex xs10 text-xs-left class="white--text" pl-5>
                        <v-layout row wrap>
                          <v-flex xs12 text-xs-left>
                            <span class="headline negro--text ml-2 font-weight-medium">Precios</span><br />
                          </v-flex>
                          <v-flex xs12 text-xs-left>
                            <v-btn small outline color="negro" dark to="admin/price/new-price">
                              Nuevo<v-icon class="ml-2">add</v-icon>
                            </v-btn>
                            <v-btn small outline color="negro" dark to="admin/price/list-prices">
                              Mis Precios<v-icon class="ml-2">list</v-icon>
                            </v-btn>
                          </v-flex>
                        </v-layout>
                      </v-flex>
                  </v-layout>
                </v-card>
              </v-flex>
              <v-flex xs12 mb-3>
                <v-card to="" hover color="marine" max-width="600">
                  <v-layout row wrap py-2 px-4>
                    <v-flex xs2 text-xs-left>
                      <img src="static/img/ilustraciones/undraw_schedule_pnbk.svg" height="80px" />
											</v-flex>
                      <v-flex xs10 text-xs-left class="white--text" pl-5>
                        <v-layout row wrap>
                          <v-flex xs12 text-xs-left>
                            <span class="headline negro--text ml-2 font-weight-medium">Plantillas y Planificación de horarios</span><br />
                          </v-flex>
                          <v-flex xs12 text-xs-left>
                            <v-btn small outline color="negro" dark to="admin/template/list-templates">
                              Plantilla de rutinas<v-icon class="ml-2">list</v-icon>
                            </v-btn>
                            <v-btn small outline color="negro" dark to="admin/timetable/list-timetable">
                              Planificaciones<v-icon class="ml-2">calendar_today</v-icon>
                            </v-btn>
                          </v-flex>
                        </v-layout>
                      </v-flex>
                  </v-layout>
                </v-card>
              </v-flex>
              <v-flex xs12 mb-3>
                <v-card to="" hover color="applecore" max-width="600">
                  <v-layout row wrap py-2 px-4>
                    <v-flex xs2 text-xs-left>
                      <img src="static/img/ilustraciones/undraw_team_ih79.svg" height="80px" />
											</v-flex>
                      <v-flex xs10 text-xs-left class="white--text" pl-5>
                        <v-layout row wrap>
                          <v-flex xs12 text-xs-left>
                            <span class="headline negro--text ml-2 font-weight-medium">Usuarios</span><br />
                          </v-flex>
                          <v-flex xs12 text-xs-left>
                            <v-btn small outline color="negro" dark to="admin/routes/new">
                              Ventanilla<v-icon class="ml-2">add</v-icon>
                            </v-btn>
                            <v-btn small outline color="negro" dark to="admin/routes/new">
                              AGENCIAS<v-icon class="ml-2">add</v-icon>
                            </v-btn>
                          </v-flex>
                        </v-layout>
                      </v-flex>
                  </v-layout>
                </v-card>
              </v-flex>
              <v-flex xs12 mb-3>
                <v-card to="" hover color="citrus" max-width="600">
                  <v-layout row wrap py-2 px-4>
                    <v-flex xs2 text-xs-left>
                      <img src="static/img/ilustraciones/undraw_printing_invoices_5r4r.svg" height="80px" />
											</v-flex>
                      <v-flex xs10 text-xs-left class="white--text" pl-5>
                        <v-layout row wrap>
                          <v-flex xs12 text-xs-left>
                            <span class="headline negro--text ml-2 font-weight-medium">Boletería</span><br />
                          </v-flex>
                          <v-flex xs12 text-xs-left>
                            <v-btn small outline color="negro" dark to="admin/schedule/search">
                              Vender<v-icon class="ml-2">check</v-icon>
                            </v-btn>
                            <v-btn small outline color="negro" dark to="admin/tickets">
                              Boletos<v-icon class="ml-2">fas fa-ticket-alt</v-icon>
                            </v-btn>                            
                          </v-flex>
                        </v-layout>
                      </v-flex>
                  </v-layout>
                </v-card>
              </v-flex>
            </v-layout>
          </v-container>
        </v-card>
      </v-flex>
    </v-layout>
  </div>
</template>
<script>
require('../../../static/css/style.css')
import store from '../../store'
import { APIENDPOINT, URLWEB, HTTP } from '../../app.config';
import Menu from './Menu'
export default {
  name: 'dashboard',
  components: {
    Menu,
  },
  data() {
    return {
      isUpdateCompany: false,
      logoDefault: "company_default.svg",
      nameFile: "",
      companyId: "",
      urlEndPoint: APIENDPOINT + 'upload',
      urlLogos: "./upload/",
      showUpload: false,
      imageUrl: '',
      company: {
        id: "",
        data: {
          logo: "",
          email: ""
        }
      }
    }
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
    beforeAvatarUpload(file) {},
    logout() {
      this.$store.dispatch('logout')
      this.session = this.$store.getters.isAuthenticated
    }
  },
  mounted() {
    //const companyId = store.state.companyId
    this.$Progress.start();
    this.companyId = localStorage.getItem('companyId')
    HTTP.get('admin/company/' + this.companyId)
      .then(response => {
        let infoCompany = response.data.company
        this.company.id = this.companyId
        this.company.data = infoCompany

        if (response.data.company.logo == "") {
          this.company.data.logo = this.logoDefault
          localStorage.setItem('logo', this.logoDefault)
        }
        this.$Progress.finish();
      }).catch(e => {
        console.log(e)
        this.$Progress.fail();
      });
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
