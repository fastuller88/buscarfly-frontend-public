import Vue from 'vue'
import Router from 'vue-router'
import store from '../store'


const routerOptions = [
  { 
  	path: '/', 
	component:'Home'
	
  },
  { 
  	path: '/about', 
  	component: 'we/About' 
  },
  { 
    path: '/infocom', 
    component: 'InfoCompanies' 
  },   
  { 
    path: '/companies', 
    component: 'Companies' 
  },
  { 
    path: '/booking/:id', 
    component: 'booking/Booking' 
  },      
  { 
    path: '/about-us', 
    component: 'we/AboutUs' 
  },    
  { 
    path: '/terms', 
    component: 'we/Terms' 
  },    
  { 
    path: '/search/origen/:lugar_desde/destino/:lugar_destino/fsalida/:fecha_salida/'+
    'isvuelta/:isvuelta/fvuelta/:fecha_vuelta/adultos/:adultos/manana/:ismanana/tarde/:istarde/noche/:isnoche', 
    component: 'ResultadoBusqueda'
  },  
  {
    path: '/admin',
    component: 'admin/Dashboard',
    // beforeEnter (to, from, next) {
    //   console.log(store.state.idToken)
    //   if (store.state.idToken) {
    //     next()
    //   } else {
    //     next('/account/login')
    //   }
    // }    
  },
  {
    path: '/admin/routes/new',
    component: 'admin/CreateRoute',
    // beforeEnter (to, from, next) {
    //   if (store.state.idToken) {
    //     next()
    //   } else {
    //     next('/account/login')
    //   }
    // }     
  },
  { 
    path: '/timeout', 
    component: 'Timeout' 
  },
  {
    path: '/account/signup',
    component: 'account/Signup'

  },  
  {
    path: '/account/login',
    component: 'account/Login'
  },   
  {
    path: '/account/reset-password',
    component: 'account/ResetPassword'
  },       
  { 
  	path: '*', 
  	component: 'NotFound' 
  },  
]

const routes = routerOptions.map(route => {
  return {
    ...route,
    component: () => import(`@/components/${route.component}.vue`),    
  }
})


Vue.use(Router)


export default new Router({
  routes,
  mode: 'history'
})

