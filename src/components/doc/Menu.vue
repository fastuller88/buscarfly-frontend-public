<template>
  <div class="card-busqueda">
    <v-toolbar flat color="greygit gris--text " height=44 class="pl-0">
      <v-toolbar-title  class="pl-0 ml-0">
          <span class="body-1 font-weight-bold">
            Administración
          </span>        
      </v-toolbar-title>

    </v-toolbar>
    <v-divider></v-divider>
        <v-list dense>
          <template v-for="(item, index) in items">
            <v-list-tile

              ripple
              @click="toggle(index)"
            >
              <v-list-tile-content>
                 <v-list-tile-title :class="index == active ?  classActive : classList">{{ item.title }}</v-list-tile-title>
              </v-list-tile-content>
            </v-list-tile>
            <v-divider
              v-if="index + 1 < items.length"
              :key="index"
            ></v-divider>
          </template>          
        </v-list>
    <v-toolbar flat color="greygit gris--text " height=44 class="pl-0">
      <v-toolbar-title  class="pl-0 ml-0">
          <span class="body-1 font-weight-bold">
            Configuración
          </span>        
      </v-toolbar-title>
    </v-toolbar>   
    <v-divider></v-divider>
        <v-list dense>
          <template v-for="(item, index) in items_settings">
            <v-list-tile

              ripple
              @click="toggle(index)"
            >
              <v-list-tile-content>
                 <v-list-tile-title :class="index == active ?  classActive : classList">{{ item.title }}</v-list-tile-title>
              </v-list-tile-content>
            </v-list-tile>
            <v-divider
              v-if="index + 1 < items.length"
              :key="index"
            ></v-divider>
          </template>          
        </v-list>               
</div>
</template>
<script>
  require('../../../static/css/style.css');
  export default {
    props:['active'],
    data () {
      return {
        selected: [2],
        classActive: 'negro--text body-1 font-weight-regular',
        classList: 'azul2--text body-1 font-weight-thin',
        items: [
          { title: 'Lugares', icon: 'question_answer', url: 'places' },
          { title: 'Rutas', icon: 'question_answer', url: 'routes' },
          { title: 'Precios', icon: 'question_answer', url: 'prices' },
          { title: 'Unidades', icon: 'question_answer',  url: 'unitys'  },
          { title: 'Plantillas', icon: 'question_answer',  url: 'templates'  },
          { title: 'PLanificación', icon: 'question_answer',  url: 'timetables'  },
          { title: 'Usuarios', icon: 'question_answer',  url: 'users'  },
          { title: 'Boletería', icon: 'question_answer',  url: 'tickets'  },
          { title: 'Consulta de Boletos', icon: 'question_answer',  url: 'list-tickets'  },
          { title: 'Dashboard', icon: 'question_answer',  url: 'dashboard'  },
          // { title: 'Apariencia', icon: 'question_answer' },
          // { title: 'Servicios externos', icon: 'question_answer' },
        ],
        items_settings: [
          { title: 'General', icon: 'question_answer', url: 'profile' },
          { title: 'Empresa', icon: 'question_answer', url: 'company' },
          { title: 'Método de Pago', icon: 'question_answer', url: 'payout' },
          { title: 'Términos del Servicio', icon: 'question_answer', url: 'terms' },
        ],        
        right: null
      }
    },
   methods: {
      toggle (index) {
        this.$router.push(this.items[index].url)
      }
    }
  };
</script>
<style scoped>

</style>
