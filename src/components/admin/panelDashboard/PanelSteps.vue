<template>
  <div id="panelTours">
    <v-card flat class="transparent">
      <v-card-title>
        <v-layout row wrap>
          <v-flex xs12 my-3>
            <span class="display-1 font-weight-medium textpres2--text">Bienvenido, {{data.name}}!</span><br />
          </v-flex>
          <v-flex xs12>
            <span class="subheading textpres3--text">{{messageTitle}}</span>
          </v-flex>
          <v-flex xs12 my-3>
            <el-progress :show-text="false" :percentage="porcentage" :stroke-width="10" color="primary"></el-progress>
          </v-flex>
          <v-flex xs12>
            <v-layout  v-for="step, idx in messages">
              <v-flex xs12 :class="messages[idx-1] ? messages[idx-1].value ? '' : 'disabled' : ''">
               <v-checkbox
                  hide-details
                  readonly
                  v-model="step.value"
                  :label="step.title"
                >
                  <div slot="label" v-if="!step.value">
                    <router-link :to="COMPANY_DOMAIN+step.link" class="link-blue">
                      <strong >{{step.title}}</strong>
                    </router-link>
                    <v-chip small  v-if="step.data.length < step.constraint && step.data.length>0"
                      color="fly" text-color="white">{{step.constraintMssg}}
                    </v-chip>
                    <v-chip small  v-if="step.postLink && step.data.length < step.constraint"
                      color="fly" text-color="white">{{step.postLink}}
                    </v-chip>                    

                  </div>
                </v-checkbox>
                <span class="gris--text font-weight-thin">{{step.detail}}</span><br/>
                <div>
                  <span class="body-2 textpres3--text text-capitalize" v-for="stepdata, index in step.data">
                    {{stepdata.value}}<span v-if="index+1 < step.data.length && step.data.length != index + 1"> - </span>
                  </span>
                </div>
              </v-flex>
            </v-layout>
          </v-flex>

        </v-layout>
      </v-card-title>
      <v-card-text class="py-0">

      </v-card-text>
    </v-card>
  </div>
</template>
<script>
require('../../../../static/css/style.css');
import { HTTP, MBOX_ACC_TOKEN, APP_NAME } from '../../../app.config';
import store from '../../../store'
import moment from 'moment'

var _ = require('lodash');
export default {
  isCompleted: true,
  name: 'panel-tours',
  components: {

  },
  data() {
    return {
      COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
      APP_NAME: APP_NAME,
      data: {},
      tours: '',
      dialog: false,
      searchInput: "",
      tourOriginal: '',
      isCompletedSales: true,
      totalSteps: 8,
      porcentage: 0,
      messageTitle: '',
      messages:[
       {
        value: true,
        text:'Aquí empieza nuestro viaje juntos! 🚀. Empecemos a configurar tu cuenta',
        title: 'Registrar cuenta',
        detail:'Configuración de los datos básicos de tu empresa',
        link: '#',
        constraint: 1,
        constraintMssg: '',
        data:[{value:''}],
        updateTitle: false
      },
       {
        value: false,
        text:'Genial! Empecemos a configurar tu cuenta',
        title: 'Ingresa tus primeros lugares',
        detail: 'Terminales, aeropuertos, estaciones o paradas de subida y bajada de pasajeros',
        link: '/admin/places/new',
        constraint: 2,
        constraintMssg: 'Ya casi has terminado con los lugares. Agrega uno más',
        data:{},
        updateTitle: false
      },
       {
        value: false,
        text:'Lo haces muy bien 👍!!! continuemos configurando tu cuenta',
        title: 'Crea una ruta',
        detail: 'Conexión entre los lugares que has registrado',
        link: '/admin/routes/new',
        constraint: 1,
        constraintMssg: '',
        data:{},
        updateTitle: false
      },
       {
        value: false,
        text:'Ha sido muy fácil!!! 😎 casi tienes lista tu cuenta',
        title: 'Cúato cuestan estos tramos??? Establece los precios para la ruta',
        detail: 'Precios diferenciales por tramos de tu ruta',
        link: '/admin/routes/new',
        constraint: 1,
        constraintMssg: '',
        data:{},
        updateTitle: true
      },
       {
        value: false,
        text:'Ya casi tienes lista tu cuenta 🎉',
        title: 'Dile al calendario cuando sale tu recorrido',
        detail: 'Vamos a suponer que tu transporte sale hoy. No te preocupes, podrás cambiar el día selecionando en el calendario',
        link: '/admin/timetable/list-timetable',
        constraint: 1,
        constraintMssg: '',
        data:{},
        updateTitle: true
      },
       {
        value: false,
        text:'Felicitaciones has cereado tu primer recorrido 🎉 en',
        title: 'Vende tickets en ventanilla',
        detail: 'Dale un vistazo al sección ventas de boleto para que veas como funciona',
        link: '/admin/timetable/list-timetable',
        constraint: 1,
        constraintMssg: '',
        postLink: 'Dale un vistazo a la boletería',
        data:{},
        updateTitle: true
      }           
      ]
    }
  },
  watch: {

  },
  computed: {

  },
  methods: {
    updateVluesSteps(){
      let countCompleteSteps = 0;
      this.messages = _.map(this.messages, messg=>{
        messg.value = messg.data.length >= messg.constraint;
        if(messg.value)
          countCompleteSteps++;
        return messg;
      });
      console.log(countCompleteSteps);
      this.getMessage(countCompleteSteps);

    },
    getMessage(step){
        this.porcentage = ((step) * 100) / this.totalSteps ;
        let messagesPostFix =  this.APP_NAME + '. Ya llevas el ' + this.porcentage + '% del camino!';
        this.messageTitle = this.messages[step-1].text + ' ' + messagesPostFix;
    },
    getPlaces(){
      console.log("recueprar lugares")
      HTTP.get('company/places/' + localStorage.getItem('companyId'))
        .then(response => {
          this.placesList = response.data;
          this.placesList = _.map(this.placesList, place=>{
            let parsePlace = {value: place.value};
            return parsePlace;
          })
          this.messages[1].data = this.placesList;
          console.log(this.messages);
        })
        .catch(e => {
          console.log(e)
        })
    },

  },

  created() {
    this.getPlaces();
    this.totalSteps = this.messages.length;
    this.isCompleted = false;
    let companyId = localStorage.getItem('companyId');
    HTTP.get('admin/company/' + companyId)
      .then(response => {
        let infoCompany = response.data.company
        this.data = infoCompany;
        console.log(this.data);
        let parseRoutes = _.map(this.data.routes, route=>{
          let parRo = {value:route.name, id:route._id, tracks: route.tracks, timetables: this.data.timetables[0]}
          return parRo;
        });
        if(parseRoutes.length>0){
          this.messages[2].data = [parseRoutes[parseRoutes.length-1]];
          this.messages[2].data = parseRoutes;
          if(this.messages[2].data){
            this.messages[3].title = this.messages[3].title + ' ' + this.messages[2].data[0].value;
            this.messages[3].link = '/admin/route/' +this.messages[2].data[0].id +'/prices/new';
            this.messages[4].title = this.messages[4].title + ' ' + this.messages[2].data[0].value;
            this.messages[4].link = '/admin/timetable/' + this.messages[2].data[0].timetables._id + '/day/'+moment().format("DD-MM-YYYY");
            let allPrices = this.messages[2].data[0].tracks[0].prices ? this.messages[2].data[0].tracks[0].prices : [];
            let amoutPrices = allPrices.length;
            if(amoutPrices > 0){
              let price = allPrices[amoutPrices - 1];
              price = {value: price.name}
              this.messages[3].data = [price];
            }

          }
        }
        this.updateVluesSteps();
        this.$Progress.finish();
      }).catch(e => {
        console.log(e)
        this.$Progress.fail();
      });

  },
  mouted(){

  }
};

</script>
<style scoped>

.disabled
{
  pointer-events: none;
  /* for "disabled" effect */
  opacity: 0.5;
}

</style>
