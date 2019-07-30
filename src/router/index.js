import Vue from 'vue'
import Router from 'vue-router'
import store from '../store'

Vue.use(Router)

const routerOptions = [
  {
    path: '/',
    meta: 'public',
    component: 'Home'

  },
  {
    path: '/bus/:departure/:arrival',
    meta: 'public',
    component: 'SearchTrips'

  },  
  {
    path: '/company/features',
    meta: 'public',
    component: 'Features'

  },
  {
    path: '/company/infocom',
    meta: 'public',
    component: 'InfoCompanies'
  },
  {
    path: '/:domain',
    meta: 'public',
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
    meta: 'both',
    component: 'we/AboutUs2'
  },
  {
    path: '/company/terms',
    meta: 'both',
    component: 'we/Terms'
  }, {
    path: '/company/privacy',
    meta: 'both',
    component: 'we/Politics'
  },
  {
    path: '/search/origen/:lugar_desde/destino/:lugar_destino/fsalida/:fecha_salida/' +
      'isvuelta/:isvuelta/fvuelta/:fecha_vuelta/adultos/:adultos/manana/:ismanana/tarde/:istarde/noche/:isnoche',
    component: 'search/schedule/SearchSchedule'
  },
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
