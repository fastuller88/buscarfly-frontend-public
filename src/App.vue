<template>
  <v-app class="white">
    <router-view />
    <!-- set progressbar -->
    <vue-progress-bar></vue-progress-bar>
  </v-app>
</template>
requiere('materialize-css')
<script>


export default {
  name: 'app',
  created() {
    this.$store.dispatch('tryAutoLogin')
  }
};
</script>
<style>
@import url("https://fonts.googleapis.com/css?family=Questrial");

.application {
  /*font-family: "Questrial";*/
}
</style>
