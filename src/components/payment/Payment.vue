<template>
  <div>
    <v-expansion-panel class="elevation-0"  v-model="mehtodsPayment.active">
      <v-expansion-panel-content v-for="item, index in mehtodsPayment">
        <template v-slot:actions>
          <v-icon color="teal"></v-icon>
        </template>
        <template v-slot:header>
          <v-layout row wrap align-center justify-left>
            <div class="pa-0 ma-0">
              <v-checkbox  v-model="mehtodsPayment[index].active" color="primary" single-line hide-details class="ma-0 pa-0">
              </v-checkbox>
            </div>
            <!-- ================ DEFAULT ===================================== -->            
            <div v-if="item.is_default">
              <img height="17px" src="../../../static/img/icons/visa.png"></img>
              <img height="20px" class="ml-2" src="../../../static/img/icons/mastercard.png"></img>
            </div>            
            <!-- ================ CACPEG ===================================== -->
            <div class="title font-weight-bold" v-else-if="item.value == 'cacpeg'">
              <img height="39px" class="ml-2" src="../../../static/img/icons/cacpeg.png"></img>
            </div>
            <!-- ================ JAZUAY ===================================== -->
            <div class="title font-weight-bold" v-else-if="item.value == 'jazuay'">
              <img height="41px" class="ml-2" src="../../../static/img/icons/jazuay.png"></img>
            </div>
          </v-layout>
        </template>
        <v-card class='px-3'>

          <!-- ================ DEFAULT ===================================== -->
          <v-card-text v-if="item.is_default">
            <el-form :model="data" :rules="rules" ref="ruleForm">
              <v-layout row wrap>
                <v-flex xs12 sm6 md6 lg6 pr-3 xl6>
                  <span class="body-1 textpres2--text">Nombres</span>
                  <el-form-item prop="nombre">
                    <el-input v-model="data.nombre" clearable>
                    </el-input>
                  </el-form-item>
                </v-flex>
                <v-flex xs12 sm6 md6 lg6 pr-3>
                  <span class="body-1 textpres2--text">Apellidos</span>
                  <el-form-item prop="apellido">
                    <el-input v-model="data.apellido" clearable>
                    </el-input>
                  </el-form-item>
                </v-flex>
                <v-flex xs12 sm6 md6 lg6 pr-3 xl6>
                  <span class="body-1 textpres2--text">Número de tarjeta</span>
                  <el-form-item prop="numeroTarjeta">
                    <el-input v-model.number="data.numeroTarjeta" clearable>
                    </el-input>
                  </el-form-item>
                </v-flex>
                <v-flex md2>
                  <span class="body-1 textpres2--text">Expiración</span>
                  <el-form-item prop="date">
                    <el-input placeholder="12/24" v-mask="'##/##'" v-model.number="data.date">
                    </el-input>
                  </el-form-item>
                </v-flex>
                <v-flex md2>
                  <span class="body-1 textpres2--text">CVV</span>
                  <el-form-item prop="cvv">
                    <el-input v-model.number="data.cvv">
                    </el-input>
                  </el-form-item>
                </v-flex>
                <v-flex xs6></v-flex>
              </v-layout>
            </el-form>
          </v-card-text>

          <!-- ================ CACPEG ===================================== -->
          <v-card-text v-else-if="item.value == 'cacpeg'">
            <el-form :model="dataCacpeg" :rules="rules" ref="ruleFormOther">
              <v-layout row wrap>
                <v-flex xs12 sm6 md6 lg6 pr-3 xl6>
                  <span class="body-1 textpres2--text">Nombre</span>
                  <el-form-item prop="name">
                    <el-input v-model.number="data.name" clearable>
                    </el-input>
                  </el-form-item>
                </v-flex>
                <v-flex md3>
                  <span class="body-1 textpres2--text">Código</span>
                  <v-layout row wrap>
                    <v-flex xs6 pr-2>
                      <el-form-item prop="code">
                        <el-input placeholder="code" v-model.number="data.code">
                        </el-input>
                      </el-form-item>
                    </v-flex>
                  </v-layout>
                </v-flex>
              </v-layout>
            </el-form>
          </v-card-text>
          <!-- ================ JAZUAY ===================================== -->
          <v-card-text v-else-if="item.value == 'jazuay'">
            <el-form :model="dataJAzuay" :rules="rules" ref="jAzuay">
              <v-layout row wrap>
                <v-flex md3>
                  <span class="body-1 textpres2--text">Código</span>
                  <v-layout row wrap>
                    <v-flex xs6 pr-2>
                      <el-form-item prop="code">
                        <el-input placeholder="code" v-model.number="data.code">
                        </el-input>
                      </el-form-item>
                    </v-flex>
                  </v-layout>
                </v-flex>
              </v-layout>
            </el-form>
          </v-card-text>
        </v-card>
      </v-expansion-panel-content>
    </v-expansion-panel>
  </div>
</template>
<script>
import { _ } from 'underscore';
import { HTTP, TOKEN_BCF } from "../../app.config";
export default {

  props: {
    valorTotal: { default: 0, type: Number },
    data: { default: {}, type: Object },
    payments: { default: {}, type: Array }
  },
  data() {
    return {
      mehtodsPayment: [],
      dataJAzuay: {
        code: '',
      },
      dataCacpeg: {
        name: '',
        code: '',
      },
      isComponentValid: false,
      rules: {
        nombre: [
          { required: true, message: 'Requerido', trigger: 'blur' },
          { min: 3, max: 50, message: 'Tamaño máximo 50 caracteres', trigger: 'blur' }
        ],
        apellido: [
          { required: true, message: 'Requerido', trigger: 'blur' },
          { min: 3, max: 50, message: 'Tamaño máximo 50 caracteres', trigger: 'blur' }
        ],
        numeroTarjeta: [
          { required: true, message: 'Requerido', trigger: 'blur' },
          { type: 'number', message: 'Ingrese números' }
        ],
        date: [
          { required: true, message: 'Requerido', trigger: 'blur' },
          { type: 'number', message: 'Ingrese números' },
        ],
        cvv: [
          { required: true, message: 'Requerido', trigger: 'blur' },
          { type: 'number', message: 'Ingrese números' },
        ],
      },
    }
  },
  watch: {
    "mehtodsPayment.active": function(val) {
      _.each(this.mehtodsPayment, (p, index)=>{
        if(index != val)
          p.active = false;
        else
          p.active = true;

      })
    },
    "data.nombre": function(val) {
      this.submitForm();
      this.data.valid = this.isComponentValid

    },
    "data.apellido": function(val) {
      this.submitForm();
      this.data.valid = this.isComponentValid
    },
    "data.numeroTarjeta": function(val) {
      this.submitForm();
      this.data.valid = this.isComponentValid
    },
    "data.mes": function(val) {
      this.submitForm();
      this.data.valid = this.isComponentValid
    },
    "data.anio": function(val) {
      this.submitForm();
      this.data.valid = this.isComponentValid
    },
    "data.anio": function(val) {
      this.submitForm();
      this.data.valid = this.isComponentValid
    },
  },
  methods: {
    hanlderChangeChk(item){
      console.log(item)
    },
    submitForm() {
      this.$refs.ruleForm.validate((valid) => {
        if (valid) {
          console.log("válido")

          return true;
        } else {
          this.isComponentValid = false;
          return false;
        }
      });
    },
    validPayment() {
      return new Promise((resolve, reject) => {
        this.$refs.ruleForm.validate((valid) => {
          resolve(valid);
        });
      });

    }
  },
  mounted() {
    console.log(this.mehtodsPayment)

  },
  created() {
    this.mehtodsPayment = _.map(this.payments, (paym, index) => {
      // const parsePay
      paym.active = false;
      paym.index = index;
      return paym;
    });
  }
};

</script>
<style>
.v-expansion-panel__header {
  padding: 12px 0px ! important;
}

</style>
