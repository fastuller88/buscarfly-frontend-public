<template>
  <v-card>
  <v-navigation-drawer permanent>
    <v-toolbar flat>
      <v-list>
        <v-list-tile>
          <v-list-tile-title class="body-1 font-weight-regular">
            Configuraciones
          </v-list-tile-title>
        </v-list-tile>
      </v-list>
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
  </v-navigation-drawer>
</v-card>
</template>
<script>
  require('../../../../static/css/style.css');
  export default {
    props:['active'],
    data () {
      return {
        selected: [2],
        classActive: 'negro--text body-1 font-weight-regular',
        classList: 'azul2--text body-1 font-weight-thin',
        items: [
          { title: 'General', icon: 'question_answer', url: '/admin/settings/profile' },
          { title: 'Empresa', icon: 'question_answer', url: '/admin/settings/company' },
          { title: 'Método de pago', icon: 'question_answer' },
          { title: 'Servicios externos', icon: 'question_answer' },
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
