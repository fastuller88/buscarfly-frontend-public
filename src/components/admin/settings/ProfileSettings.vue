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
                  <el-form :model="data" status-icon :rules="rules" ref="ruleForm" label-width="120px" class="demo-ruleForm">
                    <v-layout row wrap v-if="data">
                      <v-flex xs12>
                        <span class="body-2">Nombre</span><br/>
                        <small class="gris--text">El nombre de tu empresa, como se mostrará a tus clientes.</small>
                      </v-flex>
                      <v-flex xs12>
                        <el-form-item  label-width="0" prop="name">
                          <el-input  v-model="data.name"></el-input>
                        </el-form-item>
                      </v-flex>
                      <v-flex xs12>
                        <span class="body-2">Dominio</span><br/>
                        <small class="gris--text text-lowercase">Como te econtrarán tus clientes. https://{{APP_NAME}}.com/<strong>{{data.domain}}</strong></small>
                      </v-flex>
                      <v-flex xs12>
                        <el-form-item  label-width="0" prop="domain">
                          <el-input  v-model="data.domain">
                             <template slot="prepend"><span  class="text-lowercase">https://{{APP_NAME}}.com/</span></template>
                          </el-input>
                        </el-form-item>
                      </v-flex>                      
                      <v-flex xs12>
                        <span class="body-2">Idioma</span>
                      </v-flex>
                      <v-flex xs12>
                        <el-input disabled  v-model="data.languages[0].nativeName"></el-input>
                        <br/><small class="gris--text">El idioma por defecto de tu tienda. La página de inicio de tu área de reserva se abrirá en este idioma por defecto.</small>
                      </v-flex>
                      <v-flex xs12 mt-3>
                        <span class="body-2">Moneda</span>
                      </v-flex>
                      <v-flex xs12>
                        <el-input disabled v-model="data.currencies[0].code"></el-input>
                        <br/><small class="gris--text">Todos los precios de los boletos, y todos los pagos serán recibido en esta moneda.</small>
                      </v-flex>
                      <v-flex xs12 mt-3>
                        <span class="body-2">Zona horaria</span>
                      </v-flex>
                      <v-flex xs12>
                      <el-select disabled v-model="data.timezones.default" placeholder="Seleccionar">
                        <el-option
                          v-for="item in data.timezones.options"
                          :key="item"
                          :label="item"
                          :value="item">
                        </el-option>
                      </el-select>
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
                  </el-form>
                </v-flex>
                <v-flex md4>
                  <v-card flat>
                    <v-layout row wrap>
                      <v-flex xs12 text-xs-center layout align-center justify-center v-if="!showUpload">
                          <img style="max-width:100%; max-height:230px" :src="urlLogos+logo" >
                      </v-flex>
                      <v-flex text-xs-center v-if="!showUpload">
                        <el-button type="text" @click="showUpload=true; nameFile=''; imageUrl=''">Cambiar imagen</el-button>
                      </v-flex>
                      <v-flex xs12 text-xs-center layout align-center justify-center  v-if="showUpload">
                        <el-upload class="avatar-uploader" name="foo" :action="urlEndPoint" :show-file-list="false" accept="image/*" :on-success="handleAvatarSuccess">
                          <img v-if="imageUrl" :src="imageUrl" class="avatar">
                          <i v-else class="el-icon-plus avatar-uploader-icon"></i>
                        </el-upload>
                      </v-flex>
                      <v-flex text-xs-center v-if="showUpload">
                        <v-btn small class="button-secondary" dark @click="showUpload=false; imageUrl=''" flat>Cancelar</v-btn>
                        <v-btn small class="button-completion" dark @click="updateLogoCompany" flat>Guardar</v-btn>
                      </v-flex>
                    </v-layout>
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
import {APIENDPOINT, APP_NAME, HTTP, MBOX_ACC_TOKEN } from '../../../app.config'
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
      var validateDomain = (rule, value, callback) => {
        if (value === '') {
          callback(new Error('Requerido'));
        } else {
          let isValid = this.validDomain(value);
          if(!isValid)  callback(new Error('No poner mayúsculas, espacios ni caracteres especiales'));
          else{
            if(value.trim() != this.originalDomain.trim()){
              HTTP.get('user/auth/domain/name/' + value.trim())
                .then(response => {
                  if (response.data.message != "ok")
                    callback(new Error('Dominio ya está tomado'));
                  else  callback();
                })
                .catch(e => {
                  console.log("Dominio tomado");
                  console.log(this.errors)
                  callback(new Error('Dominio ya está tomado'));
                  this.validacionDomain = false;
                })
            } else callback();
          }
        }
      }; 
    return {
      APP_NAME: APP_NAME,
      validacionDomain :false,
      data: null,
      nameFile:'',
      originalDomain:'',
      imageUrl: '',
      logoDefault: "company_default.svg",
      logo: 'company_default.svg',
      showUpload: false,
      urlEndPoint: APIENDPOINT + 'upload',
      urlLogos: "/upload/",
      dialog: false,
      companyId: null,
      rules: {
        name: [{ required: true, message: 'Requerido' }],
        domain: [
          { required: true, message: 'Requerido' },
          { validator: validateDomain}
        ]
      }
    }
  },
  filters: {

  },
  computed: {

  },
  watch: {
  },
  methods: {
    consultarDomain(value) {

    },    
    validDomain(value){
      console.log(value)
      const pattern = /^[a-z0-9]*$/;
      let isvalid = pattern.test(value.trim())
      return isvalid ;
    },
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
          this.data = response.data.company
          console.log(this.data)
          this.originalDomain =  this.data.domain;
          if (this.data.logo == "") {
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
