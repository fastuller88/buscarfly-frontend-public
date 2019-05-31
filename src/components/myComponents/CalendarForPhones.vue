<template>
  <div>
    <div v-if="$vuetify.breakpoint.mdAndDown">
      <v-text-field @focus="openSelectPhone" :loading="loading" v-model="dateFormatted" :placeholder="placeholder" :prepend-inner-icon="prepend" outline single-line hide-details></v-text-field>
    </div>
    <div v-else>
      <v-menu lazy :close-on-content-click="true" v-model="menuDate" transition="scale-transition" offset-y full-width :nudge-right="40" max-width="290px" min-width="290px">
        <v-text-field outline single-line hide-details readonly slot="activator" class="elevation-0" v-model="dateFormatted" :prepend-inner-icon="prepend"></v-text-field>
        <v-date-picker color="primary" :min="minDate" v-model="date" locale="es" no-title scrollable actions>
        </v-date-picker>
      </v-menu>
    </div>
    <v-dialog v-model="dialog" v-if="$vuetify.breakpoint.mdAndDown" fullscreen hide-overlay transition="slide-x-reverse-transition">
      <v-card>
        <v-toolbar height="55px" class="elevation-1 textpres--text" color="white">
          <v-btn flat icon>
            <v-icon color="grey lighten-1" @click="closeDialog">arrow_back_ios</v-icon>
          </v-btn>
          <v-flex xs12 text-xs-center>
            <span class="font-weight-black subheading">Fecha de partida</span><br />
          </v-flex>
          <v-spacer></v-spacer>
        </v-toolbar>
        <v-layout row wrap>
          <v-date-picker full-width v-model="date" :min="minDate" locale="es" @input="closeDialog" color="primary" header-color="primary"></v-date-picker>
        </v-layout>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
import { _ } from 'underscore';
import moment from 'moment';
moment.locale("es");
export default {
  props: ['value', 'prepend', 'placeholder', 'loading'],
  data() {
    return {
      dialog: false,
      menuDate: false,
      dateFormatted: null,
      minDate: '2018-02-20',

    }
  },
  watch: {

  },
  computed: {
    date: {
      get() {
        return this.value
      },
      set(newValue) {
        console.log("setear " + newValue)
        this.dateFormatted = this.formatDate(newValue)
        //this.name = this.value ? this.value.name : '';
        //console.log("vamos a sert " + newValue)
        this.$emit('input', newValue)

      }
    },
  },
  methods: {
    closeDialog(){
      this.dialog = !this.dialog;      
      this.$router.go(-1)
    },
    openSelectPhone() {
      this.$router.push("?dialog=true");
      this.dialog = true;
    },
    formatDate(date) {
      return moment(date).format('ddd D MMM');
    },


  },
  created: function() {
    // console.log("iniciando con el valor" + this.value)
    this.date = this.value || moment().format('YYYY-MM-DD');
    this.minDate = moment().format('YYYY-MM-DD');
    // this.dateFormatted = this.formatDate(this.date);
  },
  mounted() {

  }
};

</script>
<style scoped>
.theme--light.v-text-field--outline>.v-input__control>.v-input__slot:hover {
  border: 1px solid #fff ! important;
}

/*.theme--light.v-icon {
  color: rgba(0, 0, 0, .34) ! important;
}
*/
.v-menu__content {
  z-index: 99999 ! important;
}

.theme--light.v-text-field--outline>.v-input__control>.v-input__slot {
  /*border: 1.2px solid rgba(0, 0, 0, .08) ! important;*/
  border: 1px solid #fff ! important;
  border-radius: 8px ! important;
  background-color: #f1f2f6 ! important;
}


.v-list--dense .v-list__tile:not(.v-list__tile--avatar) {
  height: 50px ! important;
  border-bottom: 1px solid rgba(0, 0, 0, .1) ! important
}

</style>
