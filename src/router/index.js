import Vue from 'vue'
import Router from 'vue-router'
import store from '../store'

Vue.use(Router)

const routerOptions = [
	{
  	path: '/',
		component: 'Home'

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
		path: '/admin/booking/tour/:idTour/track/:idTrack',
		component: 'admin/booking/Booking'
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
		path: '/search/origen/:lugar_desde/destino/:lugar_destino/fsalida/:fecha_salida/' +
    'isvuelta/:isvuelta/fvuelta/:fecha_vuelta/adultos/:adultos/manana/:ismanana/tarde/:istarde/noche/:isnoche',
		component: 'ResultadoBusqueda'
	},
	{
		path: '/admin',
		component: 'admin/Dashboard',
		beforeEnter (to, from, next) {
			if (localStorage.getItem('userId')) {
				next()
			} else {
				next('/account/login')
			}
		}
	},
	{
		path: '/admin/routes/new',
		component: 'admin/CreateRoute',
		beforeEnter (to, from, next) {
			if (localStorage.getItem('userId')) {
				// alert('dsadsa')
				next()
			} else {
				next('/account/login')
			}
		}
	},
	{
		path: '/admin/schedule/search',
		component: 'admin/schedule/SearchSchedule',
		beforeEnter (to, from, next) {
			if (localStorage.getItem('userId')) {
				next()
			} else {
				next('/account/login')
			}
		}
	},
	{
		path: '/admin/office/new',
		component: 'admin/office/NewOffice',
		beforeEnter (to, from, next) {
			if (localStorage.getItem('userId')) {
				next()
			} else {
				next('/account/login')
			}
		}
	},
	{
		path: '/admin/routes/list-routes',
		component: 'admin/route/ListRoutesCompany',
		beforeEnter (to, from, next) {
			if (localStorage.getItem('userId')) {
				// alert(localStorage.getItem('userId'))
				next()
			} else {
				next('/account/login')
			}
		}
	},
	{
		path: '/admin/units/list-unit',
		component: 'admin/units/ListUnits',
		beforeEnter (to, from, next) {
			if (localStorage.getItem('userId')) {
				// alert(localStorage.getItem('userId'))
				next()
			} else {
				next('/account/login')
			}
		}
	},
	{
		path: '/admin/template/list-templates',
		component: 'admin/template/ListTemplates',
		beforeEnter (to, from, next) {
			if (localStorage.getItem('userId')) {
				// alert(localStorage.getItem('userId'))
				next()
			} else {
				next('/account/login')
			}
		}
	},
	{
		path: '/admin/template/new-template',
		component: 'admin/template/NewTemplate',
		beforeEnter (to, from, next) {
			if (localStorage.getItem('userId')) {
				// alert(localStorage.getItem('userId'))
				next()
			} else {
				next('/account/login')
			}
		}
	},

	{
		path: '/admin/price/list-prices',
		component: 'admin/price/ListPrices',
		beforeEnter (to, from, next) {
			if (localStorage.getItem('userId')) {
				// alert(localStorage.getItem('userId'))
				next()
			} else {
				next('/account/login')
			}
		}
	},
	{
		path: '/admin/price/new-price',
		component: 'admin/price/NewPrice',
		beforeEnter (to, from, next) {
			if (localStorage.getItem('userId')) {
				// alert(localStorage.getItem('userId'))
				next()
			} else {
				next('/account/login')
			}
		}
	},
	{
		path: '/admin/route/:route',
		component: 'admin/route/tabs/RouteTab',
		beforeEnter (to, from, next) {
			if (localStorage.getItem('userId')) {
				// alert(localStorage.getItem('userId'))
				next()
			} else {
				next('/account/login')
			}
		}
	},
	{
		path: '/admin/route/:route/prices',
		component: 'admin/route/tabs/PriceTab',
		beforeEnter (to, from, next) {
			if (localStorage.getItem('userId')) {
				// alert(localStorage.getItem('userId'))
				next()
			} else {
				next('/account/login')
			}
		}
	},
	{
		path: '/admin/route/:route/price/:id',
		component: 'admin/route/tabs/ViewPriceTab',
		beforeEnter (to, from, next) {
			if (localStorage.getItem('userId')) {
				// alert(localStorage.getItem('userId'))
				next()
			} else {
				next('/account/login')
			}
		}
	},
	{
		path: '/admin/route/:route/prices/new',
		component: 'admin/route/tabs/NewPriceTab',
		beforeEnter (to, from, next) {
			if (localStorage.getItem('userId')) {
				// alert(localStorage.getItem('userId'))
				next()
			} else {
				next('/account/login')
			}
		}
	},
	{
		path: '/admin/timetable/list-timetable',
		component: 'admin/timetable/ListTimeTables',
		beforeEnter (to, from, next) {
			if (localStorage.getItem('userId')) {
				// alert(localStorage.getItem('userId'))
				next()
			} else {
				next('/account/login')
			}
		}
	},
	{
		path: '/admin/timetable/:id/edit',
		component: 'admin/timetable/TimeTable',
		beforeEnter (to, from, next) {
			if (localStorage.getItem('userId')) {
				// alert(localStorage.getItem('userId'))
				next()
			} else {
				next('/account/login')
			}
		}
	},
	{
		path: '/admin/timetable/:id/day/:date',
		component: 'admin/timetable/DayTimeTable',
		beforeEnter (to, from, next) {
			if (localStorage.getItem('userId')) {
				// alert(localStorage.getItem('userId'))
				next()
			} else {
				next('/account/login')
			}
		}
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
		path: '/account/reset',
		component: 'account/ConfirmReset',
		beforeEnter (to, from, next) {
			// to.params.token para tomar el token de la url
			if (to.query.token) {
				next()
			} else {
				next('/account/login')
			}
		}
	},
	{
  	path: '*',
  	component: 'NotFound'
	}
]

const routes = routerOptions.map(route => {
	return {
		...route,
		component: () => import(`@/components/${route.component}.vue`)
	}
})

export default new Router({
	routes,
	base: '/',
	mode: 'history'
})
