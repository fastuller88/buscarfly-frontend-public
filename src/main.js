// The Vue build version to load with the `import` command
// (runtime-only or standalone) has been set in webpack.base.conf with an alias.
import Vue from 'vue'
import VueResource from 'vue-resource'
import App from './App'
import router from './router'
import store from './store'
import '@fortawesome/fontawesome-free/css/all.css'

import VueMeta from 'vue-meta'

Vue.use(VueMeta);

//////vuetify////////////
// import Vuetify from 'vuetify'


import Vuetify, {
  VApp, // required
  VNavigationDrawer,
  VFooter,
  VToolbar,
  VFadeTransition,
  VLayout,
  VFlex,
  VHover,
  VSpacer,
  VIcon,
  VCard,
  VCardText,
  VCardTitle,
  VCardMedia,
  VListTile,
  VListTileContent,
  VListTileTitle,
  VToolbarTitle,
  VForm,
  VContainer,
  VSelect,
  VMenu,
  VTextField,
  VBtn,
  VImg,
  VListTileAction,
  VListTileAvatar,
  VExpandTransition,
  VDialog,
  VList,
  VDatePicker,
  VDivider,
  VSlideYTransition,
  VCheckbox,
  VExpansionPanelContent,
  VExpansionPanel,
  VCardActions,
  VTab,
  VTabs,  


} from 'vuetify/lib'
import { Ripple } from 'vuetify/lib/directives'

Vue.use(Vuetify, {
  iconfont: 'fa',
  theme: {
    primaryold: '#431195',
    primary: '#304dc6',
    //primary: '#5151c9', probado
    // primary: '#007eff',
    //primary: '#5151c9',
    secondary: '#565db6',
    accent: '#304dc6',
    // accent: '#e36209',
    // error: '#ff595e',
    error: '#e04f69',
    // error: '#ff595e',
    info: '#dbedff',

    success: '#50514F',
    warning: '#307eb5',
    gris: '#666666',
    gris3: '#eaeaea',
    buscar: '#ff595e',
    verde: '#007D83',
    fly: '#fd9426',
    azul: '#007eff',
    negro: '#24292e',
    azul2: '#0366d6',
    gris2: '#586069',
    amarillo: '#f1e05a',
    applecore: '#77c9d4',
    marine: '#57bc90',
    forest: '#14351a',
    sleekgrey: '#a5a5af',
    applecore2: '#dcc7aa',
    citrus: '#f7c331',
    blueberry: '#6b7a8f',
    sand: '#eab364',
    carbon: '#a9a9a9',
    turquoise: '#acbd78',
    sea: '#92aac7',
    greygit: '#f6f8fa',
    bluego: '#132968',
    info2: '#586069',
    btndialog: '#666666',
    header: '#fafbfc',
    greengit: '#28a745',
    gris4: '#bdbdbd',
    gris5: '#f1f2f6',
    textalgolia: '#132968',
    textpres: '#3e396b',
    textpres2: '#3a416f',
    textpres3: '#5d6494',
    greealg: '#3ab2bd',
    violetalg: '#ae3e88',
    yellowalg: '#ec8b63',
    orangealg: '#ed5a6a',
    colorlogo: '#5468ff',
    greencompletion: '#4fab5e',


  },
  components: {
    VApp, //requerido
    VNavigationDrawer,
    VFooter,
    VToolbar,
    VFadeTransition,
    VLayout,
    VFlex,
    VHover,
    VSpacer,
    VIcon,
    VCard,
    VCardTitle,
    VCardText,
    VCardMedia,
    VListTile,
    VListTileContent,
    VListTileTitle,
    VToolbarTitle,
    VForm,
    VContainer,
    VSelect,
    VMenu,
    VTextField,
    VBtn,
    VImg,
    VListTileAction,
    VListTileAvatar,
    VExpandTransition,
    VDialog,
    VList,
    VDatePicker,
    VDivider,
    VSlideYTransition,
    VCheckbox,
    VExpansionPanelContent,
    VExpansionPanel,
    VCardActions,
    VTab,
    VTabs


  },
  directives: {
    Ripple
  }
})




///element////////
// import ElementUI from 'element-ui'
// Vue.use(ElementUI, { locale })

import locale from 'element-ui/lib/locale/lang/es'
import {
  Button,
  Select,
  Input,
  InputNumber,
  Checkbox,
  Loading,
  CheckboxButton,
  CheckboxGroup,
  Alert,
  Notification,
  // MessageBox,
  Dropdown,
  DropdownMenu,
  DropdownItem,
  Slider,
  Form,
  FormItem,
  Option,
  OptionGroup,
} from 'element-ui';

// Vue.prototype.$ELEMENT = { size: 'small', zIndex: 3000 };

Vue.use(Button)
Vue.use(Select)
Vue.use(Checkbox)
Vue.use(CheckboxButton)
Vue.use(CheckboxGroup)
Vue.use(Alert)
Vue.use(Input)
Vue.use(InputNumber)
// Vue.use(MessageBox)
Vue.use(Dropdown);
Vue.use(DropdownMenu);
Vue.use(DropdownItem);
Vue.use(Slider);
Vue.use(Form);
Vue.use(FormItem);
Vue.use(Option);
Vue.use(OptionGroup);

// Vue.use(Loading.directive);
// Vue.prototype.$alert = MessageBox.alert;
Vue.prototype.$notify = Notification;


////////


import moment from 'moment'
// progress bar
import VueProgressBar from 'vue-progressbar'

import VueI18n from 'vue-i18n'

//imagenes
// import VueProgressiveImage from 'vue-progressive-image'
// Vue.use(VueProgressiveImage)


// import VueHtml2Canvas from 'vue-html2canvas'; 
// Vue.use(VueHtml2Canvas);


// import 'vuetify/dist/vuetify.min.css' // Ensure you are using css-loader
import './stylus/main.styl'

import '../static/theme-primary/index.css'
// import 'vue-material-design-icons/styles.css'

// -----------CASL-----------------------
// import ability from './security/ability'
// import { abilitiesPlugin } from '@casl/vue'
// TODO: the next line is added for debugging purposes and should be removed for production build
// window.ability = ability
// ----------------------------------------

// graficos estadísticos
// import 'chartist/dist/chartist.min.css'
// Vue.use(require('vue-chartist'))

//import VueTour from 'vue-tour'

import { APIENDPOINT } from './app.config'
import axios from 'axios'


import Inputmask from 'inputmask'

Vue.directive('mask', {
  bind: function(el, binding) {
    Inputmask(binding.value).mask(el.getElementsByTagName('INPUT')[0])
  }
})


//Vue.use(abilitiesPlugin, ability)


// require('vue-tour/dist/vue-tour.css')

//Vue.use(VueTour)
axios.create({
  baseURL: APIENDPOINT
})
Vue.prototype.$http = axios
Vue.prototype.$http.defaults.baseURL = APIENDPOINT


Vue.use(VueProgressBar, {
  color: '#007eff',
  failedColor: 'red',
  height: '2px'
})

const numberFormats = {
  'en-US': {
    currency: {
      style: 'currency',
      currency: 'USD'
    }
  },
  'ja-JP': {
    currency: {
      style: 'currency',
      currency: 'JPY',
      currencyDisplay: 'symbol'
    }
  }
}

Vue.config.productionTip = false
Vue.use(VueI18n)


const i18n = new VueI18n({
  locale: 'es', // set locale
  messages: {
    'es': require('./locales/es.json'),
    'en': require('./locales/en.json'),
    'fr': require('./locales/fr.json'),
  },
  numberFormats
})




router.beforeEach(function(to, from, next) {
  // let path = to.path
  // let params = to.params
  // let title = ''
  // const brand = ' - Pasajes en bus, precios y horarios | Buscarfly'


  // let resolved = router.resolve(path)
  // if (to.meta.build) {
  //   if (to.meta.type == 'trip') {
  //     const departure = params.departure
  //     const arrival = params.arrival
  //     title = to.meta.title + ' ' + departure + ' a ' + arrival
  //   } else {
  //     const domain = params.domain
  //     title = domain == 'results' ? 'Viajes' : to.meta.title
  //   }

  // } else {
  //   title = to.meta.title || path.slice(1, path.length)
  // }

  // document.title = title + brand

  window.scrollTo(0, 0)
  next()

})



/* eslint-disable no-new */
new Vue({
  el: '#app',
  i18n,
  router,
  store,
  components: { App },
  template: '<App/>'
})


// Vue.use(VueMeta, {
//   // optional pluginOptions
//   refreshOnceOnNavigation: true
// })


// Hot updates
if (module.hot) {
  module.hot.accept(['./locales/es.json', './locales/en.json', './locales/fr.json'], function() {
    i18n.setLocaleMessage('es', require('./locales/es.json'))
    i18n.setLocaleMessage('en', require('./locales/en.json'))
    i18n.setLocaleMessage('fr', require('./locales/fr.json'))

  })
}

function capitalizeFirstLetter(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}
