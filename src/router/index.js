import Vue from 'vue'
import Router from 'vue-router'
import store from '../store'

Vue.use(Router)

const routerOptions = [
  {
    path: '/',
    // meta: {scoped: 'public', title: 'Boletos de bus y buseta online', build: false},
    meta: {scoped: 'public', title: 'Pasajes en bus, precios y horarios online', build: false},
    component: 'Home'

  },
  {
    path: '/bus/:departure/:arrival',
    meta: {scoped: 'public', title: 'Bus de', build: true, type: 'trip'},
    component: 'SearchTrips',

  },  
  {
    path: '/:domain',
    // meta: {scoped: 'public', title: 'Boletos de bus online', build: true, type: 'domain'},
    meta: {scoped: 'public', title: 'Pasajes en bus, precios y horarios online', build: true, type: 'domain'},
    component: 'search/schedule/SearchSchedule',
    name: 'search'

  }, 
  {
    path: '/:company/booking/tour/:idTour/track/:idTrack',
    component: 'booking/Booking',
    name: 'booking'
  },
  {
    path: '/company/faq',
    meta: 'both',
    component: 'Faq'
  },
  {
    path: '/company/about-us',
    meta: {scoped: 'both', title: 'Acerca de nosotros', build: false},
    component: 'we/AboutUs2'
  },
  {
    path: '/company/terms',
    meta: {scoped: 'both', title: 'Términos y condiciones', build: false},
    component: 'we/Terms'
  }, {
    path: '/company/privacy',
    meta: {scoped: 'both', title: 'Polítcas de privacidad', build: false},
    component: 'we/Politics'
  },
  // {
  //   path: '/search/origen/:lugar_desde/destino/:lugar_destino/fsalida/:fecha_salida/' +
  //     'isvuelta/:isvuelta/fvuelta/:fecha_vuelta/adultos/:adultos/manana/:ismanana/tarde/:istarde/noche/:isnoche',
  //   component: 'search/schedule/SearchSchedule',
  //   meta: {scoped: 'public', title: 'Viajes', build: false},
  // },
  {
    path: '/booking/find',
    component: 'ticket/Tickets',
    name: 'ticket'
  },

  {
    path: '*',
    meta: 'both',
    name: '404',
    component: 'NotFound'
  },



]

const routes = routerOptions.map(route => {
  return {
    ...route,
    component: () => import(`@/components/${route.component}.vue`)
  }
})

// let domain = localStorage.getItem('domain') !=null ? ('/' + localStorage.getItem('domain')): 'nada';

export default new Router({
  routes,
  base: '/',
  mode: 'history'
})
