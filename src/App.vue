<template>
  <v-app class="white">
<!--     <div v-cloak> -->
      <router-view style="min-height:750px"/>
      <!-- set progressbar -->
      <vue-progress-bar></vue-progress-bar>
      <app_footer v-if="token"></app_footer>
<!--    </div> -->
  </v-app>

</template>
<script>
import app_footer from './components/admin/Footer';
export default {
  components: {app_footer},
  name: 'app',
  data() {
    return {
      token: localStorage.getItem("token") ? true : false,
      stopWait: false,
    }
  },
  watch: {
    stopWait: function(val){
      console.log(val);

    }
  },
  methods: {

  },
  created() {
      this.$store.dispatch('tryAutoLogin')
    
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
