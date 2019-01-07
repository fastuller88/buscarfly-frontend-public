<template>
   	<v-app class="white">
   		<!-- <app_menu></app_menu> -->
   		<router-view/>
      <!-- set progressbar -->
      <vue-progress-bar></vue-progress-bar>      
   		<!-- <app_footer></app_footer> -->
	</v-app>
</template>

requiere('materialize-css')

<script>
import app_menu from './components/Menu'
import app_footer from './components/Footer'

export default {
  name: 'app',
  components: { app_menu, app_footer },
  created () {
    this.$store.dispatch('tryAutoLogin')
  }
}
</script>

<style>

</style>
