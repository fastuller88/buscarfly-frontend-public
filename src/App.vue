<template>
  <v-app class="white">
    <router-view style="min-height:950px" />
    <vue-progress-bar></vue-progress-bar>
    <app_footer v-if="isVisible"></app_footer>
  </v-app>
</template>
<script>
import app_menu from './components/Menu';
import app_footer from './components/FooterBCF';
export default {
  components: { app_footer, app_menu },
  name: 'app',
  metaInfo: {
    // if no subcomponents specify a metaInfo.title, this title will be used
    title: 'Pasajes de bus, precios y horarios',
    // all titles will be injected into this template
    titleTemplate: '%s | Buscarfly'
  },
  data() {
    return {
      isVisible: true,

    }
  },
  watch: {
    "$route": function(val) {
      this.isVisible = val.name == 'booking' || val.name == 'search' || val.name == 'ticket' ? false : true;
    }

  },
  methods: {

  },
  created() {



  },
  mounted() {
    //setTimeout(function(){this.stopWait = true }, 500);
  }
};

</script>
<style>
/*[v-cloak] { display: none; }*/
/*@import url("https://fonts.googleapis.com/css?family=Questrial:400,400i,500,500i,700,700i,900,900i");*/
/*@import url("https://fonts.googleapis.com/css?family=Hind|Poppins:400,500,600,700,800,900");*/
/*@import url("https://fonts.googleapis.com/css?family=Rubik:400,400i,500,500i,700,700i,900,900i");*/



.application {
  /*font-family: "Questrial";*/
  /*font-family: 'Hind', sans-serif;*/
  /*font-family: 'Rubik', sans-serif ! important;*/
  /*esta chevere para la parte informativa*/
  /*color: blue ! important;*/
}

</style>
