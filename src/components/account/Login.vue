<template>
  <div class="header2">
  <div id="login" class="mt-3" style="max-width: 400px; margin: auto; mb-5">
    <div class="text-xs-center mb-2 mt-5">
      <div class="mt-5 pt-2 mb-4">
      <Logo size="72px" fillColor="#fff" ></Logo><br />
    </div>
      <span class="headline white--text font-weight-bold">Inicia sesión</span><br/>
      <span class="subheading grey--text">Bienvenido de vuelta</span><br />
    </div>
    <v-form>
      <v-card class="ma-2 white pa-1 mt-3">
        <v-progress-linear v-show="isVisibleProgress" :indeterminate="true"></v-progress-linear>
        <v-container class="pb-0 pt-0" style="max-width: 800px;" fluid grid-list-md>
          <v-layout justify-center row wrap ma-3>
            <v-flex xs12 sm12>
              <v-text-field id="username" label="Email" v-model="loginDetails.email"></v-text-field>
            </v-flex>
            <v-flex xs12 sm12>
              <v-text-field <v-text-field id="current-password" label="Contraseña" :append-icon="e1 ? 'visibility' : 'visibility_off'" :append-icon-cb="() => (e1 = !e1)" :type="e1 ? 'password' : 'text'" v-model="loginDetails.password" v-on:keyup="keymonitor"></v-text-field>
              <div class="text-xs-right">
                <router-link to="/account/reset-password" active-class="active">
                  <span class="priamry--text caption">
                    ¿Olvidaste la contraseña?
                  </span>
                </router-link>
              </div>
            </v-flex>
            <v-flex class="text-xs-center" xs12 sm12>
              <v-btn block large round class="btn-buscar white--text" @click="onLoginButtonClick">Entrar</v-btn>
            </v-flex>
          </v-layout>
        </v-container>
      </v-card>
      <v-card class="ma-2 mt-0 elevation-1">
        <v-container class="pb-0 pt-0" style="max-width: 800px;" fluid grid-list-md>
          <v-layout justify-center row wrap ml-3 mr-3>
            <v-flex class="pa-3 text-xs-center" xs12 sm12>
              ¿Eres nuevo en {{APP_NAME}}?
              <router-link to="/account/signup" active-class="active">
                <span class="body-2">
                    Crea tu cuenta
                  </span>
              </router-link>
            </v-flex>
          </v-layout>
        </v-container>
      </v-card>
    </v-form>
    <v-alert outline class="ma-3 text-xs-center" color="error" icon="warning" value="true" v-if="error" transition="scale-transition">
      Usuario o Contraseña incorrecto
    </v-alert>
  </div>
</div>
</template>
<script>
import Logo from "../../../static/img/icons/tururutaUnbox.vue"
import axios from 'axios';
import { HTTP, APP_NAME } from '../../app.config';

var config = {
  headers: { 'X-My-Custom-Header': 'Header-Value' }
};

export default {
  components: {
    Logo,
  },
  data() {
    return {
      APP_NAME:APP_NAME,
      isVisibleProgress: false,
      mode: true,
      e1: true,
      loginDetails: {
        email: "",
        password: ""
      },
      error: false
    }
  },
  methods: {
    onLoginButtonClick() {
      this.isVisibleProgress = true;
      const formData = {
        email: this.loginDetails.email.trim(),
        password: this.loginDetails.password.trim(),
      }
      if (this.loginDetails.email === "" || this.loginDetails.password === "") {
        this.error = true
        this.isVisibleProgress = false;
      } else {
        this.$store.dispatch('login', { email: formData.email, password: formData.password }).then(() => {
          //console.log(this.$store.getters.isAuthenticated);
          this.error = !this.$store.getters.isAuthenticated;
          this.isVisibleProgress = false;
           //this.$router.go('/' + localStorage.getItem("domain") + '/dashboard')
        }).catch(err=>{
          this.error = !this.$store.getters.isAuthenticated;
          this.isVisibleProgress = false;
        })
        //this.error = !this.$store.getters.isAuthenticated;
      }
    },
    keymonitor: function(event) {
      if (event.key == "Enter")
        this.onLoginButtonClick();
    }
  }
};

</script>
<style scoped>
.header2 {
  /*background-image:linear-gradient(to bottom right,#7753eb,#4264fb) !important;*/
  /*background-color: #4264fb!important;*/
  /*background-image: url(/static/img/ilustraciones/home-top-grid-xl.svg);*/
  background: linear-gradient(302deg, #060f2c, #3e3a6b) ! important;

  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
  -webkit-font-smoothing: antialiased;
  min-height: 1000px !important;
}

a {
  text-decoration-line: none;
}

.btn-buscar {
  color: #fff ! important;
  background-color: #28a745 ! important;
  background-image: linear-gradient(-180deg, #ff595e 0%, #e64a4e 90%) ! important;
}

</style>
