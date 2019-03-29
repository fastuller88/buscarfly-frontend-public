<template>
  <div id="panelTours">
    <v-card flat class="transparent">
      <v-card-title>
        <v-layout row wrap>
          <v-flex xs12 my-3 >
            <div id="v-step-1" >
            <span class="display-1 font-weight-medium textpres2--text">Bienvenido, ¡{{data.name}}!</span><br />
          </div>
          </v-flex>
          <v-flex xs12>
            <span class="subheading textpres3--text">{{messageTitle}}</span>
          </v-flex>
          <v-flex xs12 my-3>
            <el-progress :show-text="false" :percentage="porcentage" :stroke-width="10" color="primary"></el-progress>
          </v-flex>
          <v-flex xs12 v-show="countCompleteSteps != messages.length">
            <v-layout v-for="step, idx in messages">
              <v-flex xs12 :class="messages[idx-1] ? messages[idx-1].value ? '' : 'disabled' : ''">
                <v-checkbox hide-details color="greencompletion" readonly v-model="step.value" :label="step.title">
                  <!-- <div slot="label" v-if="!step.value"> -->
                  <div slot="label">
                    <router-link :to="COMPANY_DOMAIN+step.link" class="link-blue">
                      <strong >{{step.title}}</strong>
                    </router-link>
                    <v-chip small v-if="step.data.length < step.constraint && step.data.length>0" color="fly" text-color="white">{{step.constraintMssg}}
                    </v-chip>
                    <!--
                    esto es para mostrar los postlink
                    <v-tooltip bottom max-width="200" color="fly" v-if="step.postLink">
                      <v-icon slot="activator" color="fly">notification_important</v-icon>
                      <span>{{step.postLink}}</span>
                    </v-tooltip> -->
                    <!--
                    <v-chip small  v-if="step.postLink"
                      color="fly" text-color="white">{{step.postLink}}
                    </v-chip>      -->
                  </div>
                </v-checkbox>
                <span class="gris--text font-weight-thin">{{step.detail}}</span>
                <!-- <v-icon small @click="help(step)">far fa-question-circle</v-icon>    -->
                <br />
                <div>
                  <span class="body-2 textpres3--text text-capitalize" v-for="stepdata, index in step.data">
                    {{stepdata.value}}<span v-if="index+1 < step.data.length && step.data.length != index + 1"> · </span>
                  </span>
                </div>
              </v-flex>
            </v-layout>
          </v-flex>
          <v-flex xs12 mt-1 v-if="countCompleteSteps == messages.length">
            <v-layout row wrap>
<!--             <v-flex xs12>
              <v-divider></v-divider>
            </v-flex>   -->
            <v-flex xs12>
              <span class="title textpres2--text">Mira estos enlances para familiarizarte</span>
            </v-flex>
              <v-flex xs12 mt-3>
                <router-link :to="COMPANY_DOMAIN+'/admin'" class="link-blue">
                  <span class="subheading">Administración</span>
                </router-link><v-icon small @click="startTour" color="primary">info</v-icon><br/>
                 <span class="gris--text font-weight-thin">Aquí encontrarás todas las funcionalidades que te ayudarán en el control total de tu flota de transporte</span>
              </v-flex>
              <v-flex xs12 mt-3>
                <router-link :to="COMPANY_DOMAIN+'/admin/schedule/search'" class="link-blue">
                  <span class="subheading">Boletería</span>
                </router-link><br/>
                <span class="gris--text font-weight-thin">Busca aquí el recorrido creado para hacer una venta.</span>
              </v-flex>
              <v-flex xs12 mt-3>
                <router-link :to="COMPANY_DOMAIN+'/admin/tickets'" class="link-blue">
                  <span class="subheading">Consulta de boletos</span>
                </router-link><br/>
                <span class="gris--text font-weight-thin">Revisa todos los movimientos de los boletos</span>
              </v-flex>

              <v-flex xs12 mt-3>
                <router-link :to="COMPANY_DOMAIN+'/admin/settings/profile'" class="link-blue">
                  <span class="subheading">Configuraciones</span>
                </router-link><v-icon small @click="startTour" color="primary">info</v-icon><br/>
                <span class="gris--text font-weight-thin">Configura los datos importantes sobre tu empresa</span>
              </v-flex>
              <v-flex xs12 mt-3>
                <router-link to="/doc/" class="link-blue">
                  <span class="subheading">Documentación</span>
                </router-link><br/>
                <span class="gris--text font-weight-thin">Para conocer la totalidad de las funcionalidades de {{APP_NAME}} hecha un vistazo a la documentación</span>
              </v-flex>
              <v-flex xs12 mt-3>
                <a class="link-blue" :href="'https://www.buscarfly.com'+COMPANY_DOMAIN"> <span class="subheading">Venta en línea</span></a>
                <br/>
                <span class="gris--text font-weight-thin">Tus clientes podrán comprar en línea a través de <a class="link-blue" :href="'https://www.buscarfly.com'+COMPANY_DOMAIN"> <span>buscarfly.com{{COMPANY_DOMAIN}}</span></a>. No olvides
                <router-link to="/contact" class="link-blue">
                comunicarte
                </router-link> con nosotros para activar tu cuenta.</span><br/>
                <small class="gris--text"><strong>buscarfly.com</strong> en un sitio de ventas de boletos de transporte de la familia <strong>{{APP_NAME}}</strong>.</small>
              </v-flex>
              <v-flex xs12 mt-3>
                <v-divider></v-divider>
              </v-flex>
<!--               <v-flex xs12 mt-3>
                <span class="gris--text font-weight-regular">Cuando te sientas listo no olvides cambiar de modo pruebas a modo operacional para iniciar tus operaciones. Desde ese momento solo se mostrarán los recorridos y ventas que realices en modo operacional</span>
              </v-flex>  -->
              <v-flex xs12 mt-3>
                <span class="gris--text font-weight-regular">Para poder vender en línea tendrás que completar los siguientes pasos:</span>
                <ul>
                  <!-- <li class="gris--text font-weight-thin">Estar en modo operacional</li> -->
                  <li class="gris--text font-weight-thin">Tu cuenta debe haber sido validada.
                <router-link to="/contact" class="link-blue">
                Comunícate
                </router-link>
                   con nosotros y te ayudarémos activando tu cuenta {{APP_NAME}} y empezarás a vender en línea.</li>
                  <li class="gris--text font-weight-thin">Haber registrado una
               <router-link :to="COMPANY_DOMAIN+'/admin/settings/payout'" class="link-blue">
                 cuenta bancaria
                </router-link> en la cual recibirás el dinero de tus ventas de boletos por internet.
                  </li>
                  <li class="gris--text font-weight-thin">Activar la
                <router-link :to="COMPANY_DOMAIN+'/admin/settings/profile'" class="link-blue">
                visibilidad </router-link>en el área general de las configuraciones. Por temas de seguridad, solamente podrás activar la visibilidad después de que {{APP_NAME}} haya validado la veracidad de tu empresa.</li>
                </ul>
              </v-flex>
              <v-flex xs12 sm3 mt-3>
                <v-btn block @click="cahngeStatusCompany" large class="button-primary white--text text-uppercase">CONTINUAR</v-btn><br/>

              </v-flex>
            </v-layout>
          </v-flex>
        </v-layout>
      </v-card-title>
      <v-card-text class="py-0">
      </v-card-text>
    </v-card>
    <v-tour name="myTour" :options="myOptions" :steps="steps"></v-tour>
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
        myOptions: {
          useKeyboardNavigation: false,
          labels: {
            buttonSkip: 'Saltar',
            buttonPrevious: 'Anterior',
            buttonNext: 'Siguiente',
            buttonStop: 'Cerrar'
          }
        },
      steps: [
          {
            target: '#v-step-0',  // We're using document.querySelector() under the hood
            content: `Administación y configuraciones`
          },

        ],
      data: {},
      tours: '',
      dialog: false,
      searchInput: "",
      tourOriginal: '',
      isCompletedSales: true,
      countCompleteSteps: 0,
      totalSteps: 8,
      porcentage: 0,
      messageTitle: '',
      messages: [{
          value: true,
          text: '¡Aquí empieza nuestro viaje juntos! 🚀 Empecemos a configurar tu cuenta',
          title: 'Registrar cuenta',
          detail: 'Configuración básica de los datos de tu empresa',
          link: '/dashboard/',
          constraint: 1,
          constraintMssg: '',
          data: [{ value: '' }],
          updateTitle: false,
          disabled: true,
        },
        {
          value: false,
          text: '¡Aquí empieza nuestro viaje juntos! 🚀 Empecemos a configurar tu cuenta',
          title: 'Ingresa tus primeros lugares de una ruta',
          detail: 'Terminales, aeropuertos, estaciones o paradas de subida y bajada de pasajeros',
          link: '/admin/places/new?tour=true',
          constraint: 2,
          constraintMssg: 'Ya casi has terminado con los lugares. Agrega al menos uno más',
          data: {},
          updateTitle: false,
          disabled: false,
        },
        {
          value: false,
          text: 'Lo haces muy bien 👍 Continuemos configurando tu cuenta',
          title: 'Crea una ruta',
          detail: 'Conexión entre los lugares que has registrado',
          link: '/admin/routes/new?tour=true',
          constraint: 1,
          constraintMssg: '',
          data: {},
          updateTitle: false,

        },
        {
          value: false,
          text: '¡Ha sido muy fácil! 😎 Casi tienes lista tu cuenta',
          title: 'Establece los precios para la ruta',
          detail: 'Precios diferenciales por tramos de tu ruta',
          link: '/admin/routes/new',
          constraint: 1,
          constraintMssg: '',
          data: {},
          updateTitle: true,
          disabled: true,
        },
        {
          value: false,
          text: 'Estás en el último paso para tener lista tu cuenta 🚀',
                    //text: '¡Felicidades! 🎉🎉🎉 Tus recorridos están listos para ser reservados con',
          title: 'Registra las partidas  de tus recorridos',
          detail: 'Flexible planificación de recorridos.',
          link: '/admin/timetable/list-timetable',
          postLink: 'Tu cuenta esta configurado en modo pruebas, los recorridos y ventas que realices no serán tomados en cuenta en la operación real de tu empresa',
          constraint: 1,
          constraintMssg: '',
          data: {},
          updateTitle: true,
          disabled: true,
        },
        // {
        //   value: false,
        //   manual: true,
        //   text: '¡Felicitaciones! 🎉 Has realizado tu primer reserva en ',
        //   title: 'Vende tickets en ventanilla para la ruta',
        //   detail: 'Dale un vistazo al sección de reservas de boleto',
        //   link: '/admin/timetable/list-timetable',
        //   constraint: 1,
        //   constraintMssg: '',
        //   data: {},
        //   updateTitle: true,
        //   postLink: 'Tu cuenta esta configurado en modo pruebas, los recorridos y ventas que realices no serán tomados en cuenta en la operación real de tu empresa',
        //   disabled: true,
        // }
      ]
    }
  },
  watch: {

  },
  computed: {

  },
  methods: {
    cahngeStatusCompany(){
        let data = {
          id: this.data._id,
          data: {
            status: 'minimal',
          }
        }
        HTTP.post('admin/company', data)
          .then(response => {
            this.$router.go(this.COMPANY_DOMAIN+'/dashboard');
            //console.log("terminado tour")
          })
    },
    startTour(){
      this.$tours['myTour'].start();
    },
    help() {

    },
    updateVluesSteps() {
      this.countCompleteSteps = 0;
      this.messages = _.map(this.messages, messg => {
        // console.log(messg.data)
        messg.value = messg.data.length >= messg.constraint;
        if (messg.value)
          this.countCompleteSteps++;
        return messg;
      });
      // console.log(this.countCompleteSteps);
      this.getMessage(this.countCompleteSteps);

    },
    getMessage(step) {
      let messidx = step == this.messages.length ? step -1 : step;
      this.porcentage = Math.round(((step) * 100) / this.totalSteps);
      let messagesPostFix = '';
      if(this.porcentage!=100){
        messagesPostFix = this.APP_NAME + '. ¡Ya llevas el ' + this.porcentage + '% del camino!';
      }else{
        messagesPostFix = this.APP_NAME;
      }

      this.messageTitle = this.messages[messidx].text + ' ' + messagesPostFix;
      if(this.countCompleteSteps == this.messages.length){
        this.messageTitle = '¡Felicidades! 🎉🎉🎉 Tus recorridos están listos para ser reservados con ' + messagesPostFix;
      }
    },
    getPlaces() {
      // console.log("recueprar lugares")
      HTTP.get('company/places/' + localStorage.getItem('companyId'))
        .then(response => {
          this.placesList = response.data;
          this.placesList = _.map(this.placesList, place => {
            let parsePlace = { value: place.value };
            return parsePlace;
          })
          this.messages[1].data = this.placesList;
          this.updateVluesSteps();
          // console.log(this.messages);
        })
        .catch(e => {
          console.log(e)
        })
    },
    getTours(){
      HTTP.get(`/admin/timetable/find/${localStorage.getItem('companyId')}`)
        .then(response => {
          let data = response.data.data;
          let timetables = _.filter(data, timetable=>{
            return timetable.active == true;
          });
          let totalTours = _.reduce(timetables, function(memo, timetable){
            return memo + timetable.total;
          }, 0)

          // console.log(totalTours)
          if(totalTours > 0){
            let tours = {value: totalTours + ' Recorridos ingresados'}
            this.messages[4].data = [tours]
          }
          this.updateVluesSteps();
          // console.log(this.messages[4].data)
        })
        .catch(e => {
          console.log(e);

        });
  },
    // getTours() {
    //   let companyId = localStorage.getItem('companyId');
    //   let fechaEnviar = moment().format("DD-MM-YYYY")
    //   let data = {
    //     companyId: companyId,
    //     date_salida: fechaEnviar
    //   }
    //   HTTP.post('schedule/find/oneday', data)
    //     .then(response => {
    //       let tours = response.data
    //       if (tours.length > 0) {
    //         let tourParse = tours[tours.length - 1];

    //         let tourP = {
    //           _id: tourParse.idTour,
    //           track: tourParse.id,
    //           tramo: tourParse.tramo,
    //           value: tourParse.shortdate + " " + tourParse.departure + " " + tourParse.tramo,
    //           seats: tourParse.seats ? tourParse.seats : [],
    //         }


    //         this.messages[4].data = [tourP];
    //         this.messages[5].title = this.messages[5].title + ' ' + tourP.tramo;
    //         this.messages[5].link = '/admin/booking/tour/' + tourP._id + '/track/' + tourP.track;

    //         if (tourP.seats.length > 0) {
    //           console.log(tourParse.seats.length)
    //           this.messages[5].data = [{ value: tourParse.seats.length + ' Boletos seleccionados' }]
    //         }

    //         this.updateVluesSteps();
    //       }

    //     })
    //     .catch(e => {
    //       console.log(e)
    //     })

    // },
  },

  created() {
    this.getPlaces();
    this.totalSteps = this.messages.length;
    //console.log("toatl steps" + this.totalSteps);
    //console.log("longitud mensajes"+this.messages.length)
    this.isCompleted = false;
    let companyId = localStorage.getItem('companyId');
    HTTP.get('admin/company/' + companyId)
      .then(response => {
        this.getTours();
        let infoCompany = response.data.company
        this.data = infoCompany;
        // console.log(this.data);
        let parseRoutes = _.map(this.data.routes, route => {
          let parRo = { value: route.name, id: route._id, tracks: route.tracks, timetables: this.data.timetables[0] }
          return parRo;
        });
        if (parseRoutes.length > 0) {
          this.messages[2].data = [parseRoutes[parseRoutes.length - 1]];
          this.messages[2].data = parseRoutes;
          if (this.messages[2].data) {
            this.messages[3].title = this.messages[3].title + ' ' + this.messages[2].data[0].value;
            this.messages[3].link = '/admin/route/' + this.messages[2].data[0].id + '/prices/new?tour=true';
            // this.messages[4].title = this.messages[4].title + ' ' + this.messages[2].data[0].value;
            this.messages[4].link = '/admin/timetable/' +
              this.messages[2].data[0].timetables._id +'/edit'
              // + '/day/' + moment().format("DD-MM-YYYY") + '?tour=true';
            let allPrices = this.messages[2].data[0].tracks[0].prices ? this.messages[2].data[0].tracks[0].prices : [];
            let amoutPrices = allPrices.length;
            if (amoutPrices > 0) {
              let price = allPrices[amoutPrices - 1];
              price = { value: price.name }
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
  mounted() {
    // this.$tours['myTour'].start();

  }
};

</script>
<style scoped>
.disabled {
  pointer-events: none;
  /* for "disabled" effect */
  opacity: 0.5;
}

</style>
