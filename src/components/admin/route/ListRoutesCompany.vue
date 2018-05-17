<template>
	<div id="listRoutesCompany">
		<Menu class="mb-4"></Menu>	
		<v-container grid-list-md class="container-lg">
			<v-layout row wrap>	
				<v-flex xs12 mb-4>
					<div class="subhead">
						<span class="headline">Rutas</span><br/>
						<span class="gris--text subheading">Listado de rutas que has ingresado</span><br/>
					</div>
				</v-flex>		
			</v-layout>
		</v-container>
	</div>
</template>

<script>
  require('../../../../static/css/style.css')
	import Menu from '../Menu'
	export default {
		name: 'list-routes-company',
		components: {
	    Menu	
		},
		data () {
	    	return {}
	  },
	  mounted(){

	  }	
	}
</script>

<style scoped>
	
</style>