import Vue from 'vue'
import Vuex from 'vuex'
import globalAxios from 'axios'
import router from './router'
import { HTTP } from './app.config'

Vue.use(Vuex)

export default new Vuex.Store({
  state: {
    idToken: null,
    userId: null,
    user: null
  },
  mutations: {
    authUser (state, userData) {
      state.idToken = userData.token
      state.userId = userData.userId
    },
    storeUser (state, user) {
      state.user = user
    },
    clearAuthData (state) {
      state.idToken = null
      state.userId = null
    }
  },
  actions: {
    setLogoutTimer ({commit}, expirationTime) {
      setTimeout(() => {
        commit('clearAuthData')
      }, expirationTime * 1000)
    },
    signup ({commit, dispatch}, authData) {
      HTTP.post('user', authData)
      .then(res => {
        //console.log(res)
        commit('authUser', {
          token: res.data.idToken,
          userId: res.data.localId     
        })         
        const now = new Date()
        const expirationDate = new Date(res.data.expiresIn * 1000)
        localStorage.setItem('token', res.data.idToken)
        localStorage.setItem('userId', res.data.localId)
        localStorage.setItem('expirationDate', expirationDate)
        localStorage.setItem('company', res.data.company)
        //dispatch('storeUser', authData)
        dispatch('setLogoutTimer', res.data.expiresIn)
        router.replace('/admin')
      })
      .catch(error => console.log(error))
    },
    login ({commit, dispatch}, authData) {
      return new Promise ((resolve, reject) => {
        HTTP.get('user/auth/'+authData.email+'/'+authData.password)
          .then(res => {
            //console.log(res)
            const now = new Date()
            const expirationDate = new Date(res.data.expiresIn * 1000)
            localStorage.setItem('token', res.data.idToken)
            localStorage.setItem('userId', res.data.localId)
            localStorage.setItem('expirationDate', expirationDate)
            localStorage.setItem('company', res.data.company)
            commit('authUser', {
              token: res.data.idToken,
              userId: res.data.localId
            })
            dispatch('setLogoutTimer', res.data.expiresIn)
            router.replace('/admin')      
          })
          .catch(error => console.log(error))
          setTimeout(function(){ resolve(); }, 5000);

      })

    },
    tryAutoLogin ({commit}) {
      const token = localStorage.getItem('token')
      if (!token) {
        return
      }
      const expirationDate = localStorage.getItem('expirationDate')
      const now = new Date()
      if (now >= expirationDate) {
        return
      }
      const userId = localStorage.getItem('userId')
      commit('authUser', {
        token: token,
        userId: userId
      })
      router.replace('/admin')
    },
    logout ({commit}) {
      console.log("Vamos a salir")
      commit('clearAuthData')
      localStorage.removeItem('expirationDate')
      localStorage.removeItem('token')
      localStorage.removeItem('userId')
      router.replace('/')
    },
    storeUser ({commit, state}, userData) {
      if (!state.idToken) {
        return
      }
      HTTP.post('/users.json' + '?auth=' + state.idToken, userData)
        .then(res => console.log(res))
        .catch(error => console.log(error))
    },
    fetchUser ({commit, state}) {
      if (!state.idToken) {
        return
      }
      HTTP.get('/users.json' + '?auth=' + state.idToken)
        .then(res => {
          console.log(res)
          const data = res.data
          const users = []
          for (let key in data) {
            const user = data[key]
            user.id = key
            users.push(user)
          }
          console.log(users)
          commit('storeUser', users[0])
        })
        .catch(error => console.log(error))
    }
  },
  getters: {
    user (state) {
      return state.user
    },
    isAuthenticated (state) {
      return state.idToken !== null
    }
  }
})