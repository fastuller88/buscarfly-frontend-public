<template>
  <div id="reset_password" class="mt-4" style="max-width: 800px; margin: auto;">
    <div class="text-xs-center mb-4 mt-5">
          <BuscarflyIcon size="120px" fillColor="#431195"></BuscarflyIcon><br/>
          <span class="headline" >Restablecer tu contraseña</span>
    </div>   
    <v-form v-model="valid" ref="form" lazy-validation>
      <v-card class="ma-2">
        <v-container style="max-width: 400px;" fluid grid-list-md >
            <v-layout justify-center row wrap ma-3>
              <v-flex xs12 class="primary--text text-xs-center">
                  <span class="body-2 priamry--text">
                    Ingresa tu correo electrónico y te enviaremos los pasos para restablecer tu contraseña
                  </span>
              </v-flex>
            <v-flex></v-flex>
            <v-flex xs12>
              <v-text-field v-show="false"
              ></v-text-field>
             <v-flex></v-flex> 
            </v-flex>               
            <v-flex xs12>
              <v-text-field
                label="Correo electrónico"
                v-model="email"
                :rules="[rules.required, rules.email]"
                v-on:keyup="keymonitor"
              ></v-text-field>
             <v-flex></v-flex> 
            </v-flex>          
              <v-flex class="text-xs-center" xs12 sm12>
                <v-btn block 
                color="btn-buscar large white--text" 
                @click="submit"
                :disabled="!valid"
                >enviar</v-btn>
              </v-flex>                                                          
            </v-layout>
          </v-container> 
      </v-card>     
    </v-form>
    <v-alert 
    outline 
    class="ma-3 text-xs-center" 
    color="error" 
    icon="warning" 
    value="true" 
    v-if="error"
    transition="scale-transition"
    >
      Es necesario un correo electrónico válido
    </v-alert>     
  
  <v-layout row justify-center>
    <v-dialog persistent v-model="dialog" max-width="290">
      <v-card>
        <v-card-title class="headline">Recuperar contraseña</v-card-title>
        <v-card-text>Estimado usuario la inforamción ha sido enviada a su correo electrónico</v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="green darken-1" flat="flat" @click.native="$router.push('/account/login')">Aceptar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-layout>
  </div>       
</template>

<script>
  import BuscarflyIcon from "../../../static/img/icons/buscarfly.vue"
  import axios from 'axios';
  import { HTTP } from '../../app.config';

  export default {
    components: {
      BuscarflyIcon,
    },    
    data () {
      return {
        dialog: false,
        error: false,
        valid: true,        
        alert: false, 
        email: null,
        rules: {
          required: (value) => !!value || 'Requerido',
          email: (value) => {
            const pattern = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
            return pattern.test(value) || 'Correo electrónico inválido'
          }
        }        
        }
    },
    methods: {
        submit() {  
          if (this.email){
            if (this.$refs.form.validate()) {             
              HTTP.get('user/auth/reset_password/'+this.email)
                .then(response => {
                  if(response.data.message === 'ok'){
                    this.dialog = true
                    this.error = false
                  }else{
                    this.error = true
                  }
                })
                .catch(e => {
                  console.log(e)
                  this.validacion_email = false;
                })             


            }
          }
          else{
            this.alert = false
            this.error = true
          }
        },
        keymonitor: function(event) {
          if(event.key == "Enter")
            this.submit();
       }            
    }  
  }
</script>

<style>
  .btn-buscar{
    color: #fff;
    background-color: #28a745;
    background-image: linear-gradient(-180deg, #ff595e 0%, #e64a4e 90%);
  } 
</style>