<template>
	<div>
		<app_menu></app_menu>
	 	<section>
	  	<v-container fill-height >
			   <v-layout
		        row
		        wrap
		        full-width
		        justify-center
		       >
		       		<v-flex xs12 mt-5 mb-4 class="text-xs-center">
		       			<span class="blockquote display-1">Aviso de privacidad</span>
		       		</v-flex>
		       		<v-flex xs12>
		       			<blockquote class="blockquote mb-5 pr-4">
									El sitio web de  {{APP_NAME}} es gestionado por la sociedad {{APP_NAME}} S.A. actuamos como responsable en lo que se refiere a la política de protección de datos y tiene su sede operativa en Cuenca, Ecuador.
									La protección de sus datos personales es de esencial importancia para nosotros. A continuación, detallaremos las disposiciones que cumplimos en aras de la protección de los datos personales de nuestros usuarios. Usando nuestros sitios web y/u ofertas, estará aceptando dichas disposiciones. <br/><br/>



		       			</blockquote>

		       		</v-flex>
		       </v-layout>
		      </v-container>
	   	</section>
	   	<app_footer></app_footer>
	 </div>
</template>

<script>
import app_menu from '../Menu'
import app_footer from '../Footer'
	import { HTTP, APP_NAME } from '../../app.config';
  export default {
   components: { app_menu, app_footer },
	  data() {
	    return {
	      APP_NAME:APP_NAME,
	    }
	  },
   };


</script>


<style scoped>

  .color-caja-infocom{
    background-color: #4264fb!important
  }
  .blockquote{
  	text-align: justify;
  }
</style>

