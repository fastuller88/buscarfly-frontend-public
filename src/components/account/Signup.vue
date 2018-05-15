<template>
  <v-content>
    <v-container fluid fill-height grid-list-md class="header">
     <!--  <v-layout row wrap style="padding-top:75px">  -->
       <v-layout row wrap justify-center py-5> 
        <v-flex xs12 md4 hidden-xs-only></v-flex>
         <v-flex xs12 md3>
            <v-card class="elevation-3">
              <v-form v-model="valid" ref="form" lazy-validation>
                <v-layout row wrap pa-4>
                  <v-flex xs12>
                    <div class="text-xs-left">
                          <span class="headline">Únete a Buscarfly</span><br />
                          <span class="subheading grey--text">Administra tu flota de transporte y vende boletos por internet</span><br />
                    </div>                        
                  </v-flex>                                  
                  <v-flex xs12>
                    <v-text-field
                      label="Nombre de la empresa de transporte"
                      v-model="registro.nombre"
                      :rules="[rules.required, rules.nombre]"
                    ></v-text-field>
                  </v-flex>                                           
                  <v-flex xs12>
                    <v-text-field
                      label="Correo electrónico"
                      v-model="registro.email"
                      :rules="[rules.required, rules.email, rules.email_unico]"
                    ></v-text-field>
                  </v-flex>               
                  <v-flex xs12>
                    <v-text-field
                      label="Contraseña"
                      v-model="registro.clave"
                      :rules="[rules.required, rules.clave]"
                      :append-icon="e1 ? 'visibility' : 'visibility_off'"
                       hint="Mínimo 8 caracteres"
                      :append-icon-cb="() => (e1 = !e1)"
                      :type="e1 ? 'password' : 'text'"          
                    ></v-text-field>
                  </v-flex>
                  <v-flex xs12 text-xs-center>      
                    <span class="caption grey--text">Registrándote estás de acuerdo con los <a href="../terms">términos y condiciones</a> y <a href="/terms">políticas de privacidad</a> de Buscarfly</span><br/>
                  </v-flex>                    
                  <v-flex xs12>
                    <v-alert 
                    outline 
                    class="ma-3 text-xs-center" 
                    color="error" 
                    icon="warning" 
                    value="true" 
                    v-if="error"
                    transition="scale-transition"
                    >
                      El correo electrónico debe existir
                    </v-alert>               
                  </v-flex>               
                  <v-flex  class="text-xs-left" xs12>
                    <v-btn 
                    block
                    large
                    class="btn-buscar white--text" 
                    @click="submit"
                    >
                      Crear cuenta
                    </v-btn>
                  </v-flex>                                                            
                </v-layout>
            </v-form>      
            </v-card>    
        </v-flex>
        <v-flex xs12 md4></v-flex>
      </v-layout>
    </v-container>  
  </v-content>     
</template>

<script>

  import axios from 'axios';
  import { HTTP } from '../../app.config';

  export default {
    data () {
      return {
        error:false,
        mascara_ci: '##########',
        email_existe: true,
        mascara_telefono: '############',
        e1: true,
        validacion_email: false,
        e2:true,
        valid: true,
        registro:{
          nombre: '',
          apellido: '',
          ci:'',
          email: '',
          telefono:'', 
          clave: '',
          clave_repetir: ''
        },  
        posts: [],
        error: null,
        errors: [],
        mensaje:'',                                     
        rules: {
          required: (value) => !!value || 'Requerido',
          email_existe: (value) => this.email_existe  || 'El correo tiene que existir',
          email: (value) => {
            const pattern = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
            return pattern.test(value.trim()) || 'Correo electrónico inválido'
          },
          nombre: (v) => v && v.length <= 64 || 'Tamaño máximo 64 caracteres',          
          ci: (v) => v && v.length === 10 || 'Tamaño 10 caracteres',  
          clave: (v) => v && v.length >= 8  && v.length <= 16 || 'Tamaño mínimo 8 y máximo 16 caracteres',
          clave_repetir: (v) => v && v == this.registro.clave  || 'Las contraseñas no son inguales',
          email_unico: (v) =>{ 
            if(v)this.consultarEmail();
            return v && this.validacion_email || 'El email ya existe'
          }
        }
      }
    },
    computed: {
        uppercase(){
          return this.registro.nombre.toUpperCase()
      }
    },
    methods: {
      submit(){     
         if (this.$refs.form.validate()) { 
          const formData = {
            email: this.registro.email.trim(),
            ci: this.registro.ci.trim(),
            password: this.registro.clave.trim(),
            nombre: this.registro.nombre.trim(),
            apellido: this.registro.apellido.trim(),
            telefono: this.registro.telefono.trim()
          }       
            this.error = false;
            this.$store.dispatch('signup', formData)
          }
      },
      clear () {
        this.$refs.form.reset();
        this.error = false;
      },
      consultarEmail(){
          HTTP.get('user/auth/'+this.registro.email)
            .then(response => {
              if (response.data.message === "ok") 
                this.validacion_email = true;
              else this.validacion_email = false;
            })
            .catch(e => {
              console.log(this.errors)
              this.validacion_email = false;
            }) 

      }        
    }    
  }
</script>

<style scoped>
  .header{
    /*background-image:linear-gradient(to bottom right,#7753eb,#4264fb) !important;*/
    /*background-color: #4264fb!important;*/
    background-repeat: no-repeat;
    background-size: cover;
    background-position: center;
    min-height: 680px;     
  } 
  a{
    text-decoration-line: none;
  }
  .btn-primary{
    color: #fff ! important;
    background-color: #28a745 ! important;
    background-image: linear-gradient(-180deg, #34d058 0%, #28a745 90%) ! important;
  }
  .btn-buscar{
    color: #fff ! important;
    background-color: #28a745 ! important;
    background-image: linear-gradient(-180deg, #ff595e 0%, #e64a4e 90%) ! important;
  }  
</style>