<template>
  <v-app class="white">
      <app_menu></app_menu>
      <router-view style="min-height:750px"/>
      <vue-progress-bar></vue-progress-bar>
      <app_footer></app_footer>
  </v-app>

</template>
<script>
import app_menu from './components/Menu';
import app_footer from './components/FooterBCF';
export default {
  components: {app_footer, app_menu},
  name: 'app',
  data() {
    return {

    }
  },
  watch: {

  },
  methods: {

  },
  created() {


  },
  mounted(){
    //setTimeout(function(){this.stopWait = true }, 500);
  }
};
</script>
<style>
[v-cloak] { display: none; }
/*@import url("https://fonts.googleapis.com/css?family=Questrial");
@import url("https://fonts.googleapis.com/css?family=Hind|Poppins:400,500,600,700,800,900");
@import url("https://fonts.googleapis.com/css?family=Rubik:400,400i,500,500i,700,700i,900,900i");*/



.application {
  /*font-family: "Questrial";*/
  /*font-family: 'Hind', sans-serif;*/
  /*font-family: 'Rubik', sans-serif; esta chevere para la parte informativa*/
}


</style>
