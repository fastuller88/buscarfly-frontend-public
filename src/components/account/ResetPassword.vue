<template>
  <div id="reset_password" class="mt-4" style="max-width: 800px; margin: auto;">
<p class="text-xs-center mt-4 white--text display-1 highlighted">
<svg height="80px" enable-background="new 0 0 841.9 595.3" viewBox="0 0 841.9 595.3" xmlns="http://www.w3.org/2000/svg">

<path class="st0" d="M562.7,349.8l-62-56.9c0,0-11.5-7.5-1-19.5l66-62.1c0.8-0.7,4.8-4.6,6.7-12.2c2.3-9.1,0.8-19.7-4.5-31.4
  c-1.1-2.9-7.9-20.6-21.9-38.5c-20.3-26-46.1-39.8-74.6-39.8H339.7c0,0-15.1-0.5-14.4,14l-0.1,7.6c1,11.2-5.5,5-5.5,5l-30.4-23.8
  c-3.5-1.9-6.8-2.8-9.9-2.8c-9.7,0-15.2,6.5-15.6,15.2l0,0.2v354.2c0,0,3.4,25.2,27.4,7l24.1-21.2c9.3-6.5,10.2,1.7,10.2,1.7
  c0.2,7-1,26.4,13.7,26.1l140.1,0c0.8,0,19.2-0.5,39.9-12.1c18.8-10.5,43.2-32.4,53.3-77.5c0.1-0.2,0.2-0.4,0.3-0.7
  C575.9,373.6,575,360.4,562.7,349.8z M325.4,168L325,394.1c0,0,1.3,8.4-5,14.2l-22,18c0,0-8.8,5.2-8.7-9.5V135c0.9-11.8,9-4.2,9-4.2
  l23.2,24.6C321.3,155.3,326.8,160.3,325.4,168z M350.1,146.1v-26.8c0.1,0-0.7-6.8,7.1-6.8h119.5c0,0,49.9-1.9,74.4,62.6
  c0,0,7.1,13.7,0,20.5l-71.9,68c-5.1,2.1-8.8,0.8-10.3-0.2c0.1,0.1,0.1,0.1,0.2,0.2l-0.2-0.2c-0.9-0.5-1.1-0.9-0.5-0.5l-107.9-99.6
  C350,155.5,350.1,146.1,350.1,146.1z M360.1,192.1l91.1,84.7c6,6.4,0,10.7,0,10.7L356.8,377c0,0-6.7,5.2-6.7-7.1v-175
  C350.1,194.9,350.6,183.3,360.1,192.1z M553.7,384.8c0,0-12.7,53.1-57.7,64.9c0,0-3.8,1.5-17.5,3.1l-119.2-0.2c-9.9,1-9.2-10-9.2-10
  v-23c0,0-0.8-8,6.4-13.7l105.7-97.4c10.5-11.7,18.2-5.7,18.2-5.7l70,66.5C550.4,369.4,557.5,375.5,553.7,384.8z" fill="#431195" storke="none" fill-rule="evenodd"/>  
</svg>
</p>    

    <div class="text-xs-center mb-4">
          <span class="title" >Restablecer tu contraseña</span>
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
                required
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
          <v-btn color="green darken-1" flat="flat" @click.native="$router.push('/login')">Aceptar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-layout>


  </div>       
</template>

<script>

  import axios from 'axios';
  import { HTTP } from '../../app.config';

  export default {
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
              HTTP.get('usuario/reset_password/'+this.email)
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