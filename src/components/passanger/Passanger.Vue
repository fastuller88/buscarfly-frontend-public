<template>
  <el-form :model="data" :rules="rules" ref="ruleForm" v-if="isMain">
    <v-layout row wrap>
      <v-flex xs12 mb-3>
        <v-icon color="greengit">event_seat</v-icon><span class="title"> {{data.seat}}</span>
        <br />
        <span class="body-2" v-if="!isMain"> <v-icon small color="git">person</v-icon> Pasajero </span>
        <span class="body-2" v-if="isMain"> <v-icon small color="git">person</v-icon> Pasajero Principal</span>
      </v-flex>
      <v-flex xs12 md6>
        <span class="body-1">Nombres</span>
        <el-form-item prop="nombre">
          <el-input v-model="data.nombre" clearable>
          </el-input>
        </el-form-item>
      </v-flex>
      <v-flex xs12 md6>
        <span class="body-1">Apellidos</span>
        <el-form-item prop="apellido">
          <el-input v-model="data.apellido" clearable>
          </el-input>
        </el-form-item>
      </v-flex>
      <v-flex xs12 md6 v-if="isMain">
        <span class="body-1">Tipo identificación</span>
        <el-form-item prop="tipo_identificacion">
          <el-select v-model="data.tipo_identificacion" placeholder="" style="width:100%; margin-top:2px">
            <el-option v-for="item in options" :key="item.alpha3Code" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
      </v-flex>
      <v-flex xs12 md6 v-if="isMain">
        <v-flex xs12><span class="body-1">Número identificación</span></v-flex>
        <el-form-item prop="identifiacion">
          <el-input v-model="data.identifiacion" clearable>
          </el-input>
        </el-form-item>
      </v-flex>
      <v-flex xs12 md6 v-if="isMain">
        <v-flex xs12><span class="body-1">Email</span></v-flex>
        <el-form-item prop="email">
          <el-input v-model="data.email" clearable>
          </el-input>
        </el-form-item>
      </v-flex>
      <v-flex xs12 md6>
        <span class="body-1">Tipo pasajero</span>
        <el-form-item prop="types_passenger">
          <el-select v-model="data.tipo_pasajero" placeholder="" style="width:100%; margin-top:2px">
            <el-option v-for="item in types_passenger" :key="item.alpha3Code" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
      </v-flex>
    </v-layout>
  </el-form>
  <el-form :model="data" ref="ruleForm" v-else>
    <v-layout row wrap>
      <v-flex xs12 mb-3>
        <v-icon color="greengit">event_seat</v-icon><span class="title"> {{data.seat}}</span>
        <br />
        <span class="body-2" v-if="!isMain"> <v-icon small color="git">person</v-icon> Pasajero </span>
        <span class="body-2" v-if="isMain"> <v-icon small color="git">person</v-icon> Pasajero Principal</span>
      </v-flex>
      <v-flex xs12 md6>
        <span class="body-1">Nombres</span>
        <el-form-item prop="nombre">
          <el-input v-model="data.nombre" clearable>
          </el-input>
        </el-form-item>
      </v-flex>
      <v-flex xs12 md6>
        <span class="body-1">Apellidos</span>
        <el-form-item prop="apellido">
          <el-input v-model="data.apellido" clearable>
          </el-input>
        </el-form-item>
      </v-flex>
      <v-flex xs12 md6>
        <span class="body-1">Tipo pasajero</span>
        <el-form-item prop="types_passenger">
          <el-select v-model="data.tipo_pasajero" placeholder="" style="width:100%; margin-top:2px">
            <el-option v-for="item in types_passenger" :key="item.alpha3Code" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
      </v-flex>
    </v-layout>
  </el-form>
</template>
<script>
import axios from 'axios';

export default {
  props: {
    // isOcupado: {default: false, type: Boolean},
    isMain: { default: false, type: Boolean },
    data: { type: Object }
  },
  data() {
    return {
      isComponentValid: false,
      nombre: '',
      rules: {
        nombre: [
          { required: true, message: 'Requerido', trigger: 'blur' },
          { min: 3, max: 50, message: 'Tamaño máximo 50 caracteres', trigger: 'blur' }
        ],
        apellido: [
          { required: true, message: 'Requerido', trigger: 'blur' },
          { min: 3, max: 50, message: 'Tamaño máximo 50 caracteres', trigger: 'blur' }
        ],
        email: [
          // { required: true, message: 'Requerido', trigger: 'blur' },
           { type: 'email', message: 'Formato incorrecto', trigger: ['blur', 'change'] }
        ],
        pais: [
          // { required: true, message: 'Requerido', trigger: 'blur, change' }
        ],
        identifiacion: [
          // { required: true, message: 'Requerido', trigger: 'blur' }
        ],
        tipo_identificacion: [
          // { required: true, message: 'Requerido', trigger: 'blur, change' }
        ],

      },
      options: [{
        value: 'CI',
        label: 'CI'
      }, {
        value: 'Pasaporte',
        label: 'Pasaporte'
      }, {
        value: 'Otros',
        label: 'Otros'
      }],
      types_passenger: [{
        value: 'adult',
        label: 'Adulto'
      }, {
        value: 'child',
        label: 'Niño'
      }, {
        value: 'senior',
        label: 'Tercera edad'
      },{
        value: 'special',
        label: 'Discapacitado'
      }],
      value: '',
      countries: [],
      loading: false,
    }
  },
  watch: {
    "data.nombre": function(val) {
      this.submitForm();
      this.data.valid = this.isComponentValid

    },
    "data.apellido": function(val) {
      this.submitForm();
      this.data.valid = this.isComponentValid
    },
    "data.email": function(val) {
      this.submitForm();
      this.data.valid = this.isComponentValid
    },
    "data.tipo_pasajero": function(val){
      this.$emit("updatePassanger", true);
    }

  },
  methods: {
    submitForm() {
      this.$refs.ruleForm.validate((valid) => {
        if (valid) {
          this.isComponentValid = true;
          return true;
        } else {
          this.isComponentValid = false;
          return false;
        }
      });
    },
    remoteMethod(query) {
      var vm = this;
      if (query !== '') {
        this.loading = true;

        axios.get('https://restcountries.eu/rest/v2/name/' + query)
          .then(function(response) {
            vm.loading = false;
            vm.countries = response.data
            console.log(response);
          })
          .catch(function(error) {
            console.log(error);
          });

      } else {
        this.options4 = [];
      }
    }
  },
  mounted() {
    //this.submitForm();
  }
};

</script>
<style>
.el-scrollbar__view {
  font-family: 'Roboto', sans-serif !important;
  font-size: 14px !important;
  font-weight: 400;
}

.el-select-dropdown__empty {
  font-family: 'Roboto', sans-serif !important;
  font-size: 14px !important;
  font-weight: 400;
}

</style>
