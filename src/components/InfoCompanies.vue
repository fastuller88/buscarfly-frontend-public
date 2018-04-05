<template>
	<div id="infocom">
	 	<section>
	    	<div class="header">
	    	<v-container fill-height>
				   <v-layout
			        column
			        full-width
			        justify-center
			        style="padding-top:75px"
			       >
			       		<v-flex xs12 lg5 ma-5 pa-5>
			       			<span class="display-2">Capta nuevos mercados con Buscarfly</span>
			       		</v-flex>       		
			       </v-layout>
			      </v-container>
	    	</div>
	   	</section>
	 	<section>
	    	<div class="steps-box">
			   <v-layout
		        row
		        wrap
		        full-width
		        justify-center
		        class="text-xs-left pt-5"
		       >
		       		<v-flex xs12 sm12 md4 lg4 xl4 pa-4>
		       			<span class="title-why">Por qué ser parte de Buscarfly?</span>
		       			<br/><br/>
		       			<span class="text-why">No importa cuales sean tus destinos, Buscarfly te ayuda a buscar nuevos clientes y acercarte a viajeros del mundo entero que desean viajar contigo.</span>
		       		</v-flex>
		       		<v-flex xs12 sm12 md4 lg4 xl4 pa-4>
		       			<span class="title-why">Es flexible</span>
		       			<br/><br/>
		       			<span class="text-why">Con Buscarfly, estás libre de decidir la disponibilidad de los asientos, los precios, de cambiar, suprimir o añadir rutas como lo requieras.</span>		       			
		       		</v-flex>
		       		<v-flex xs12 sm12 md4 lg4 xl4 pa-4>
		       			<span class="title-why">Te ayudamos</span>
		       			<br/><br/>
		       			<span class="text-why">Buscarfly te puede ayudar durante todo el proceso de inscripción, y si te viene cualquier duda puedes contactarnos a traves del email <code>smtp-user@example.invalid</code>. Estaremos encantados de ayudarte en todo lo que necesites.</span>		       			       			
		       		</v-flex>		       				       		
	       		
		       </v-layout>
	    	</div>
	   	</section>	 	   	
	 	<section>
	    	<div class="steps-box">
			   <v-layout
		        column
		        full-width
		        justify-center
		        style="padding-top:75px"

		       >
		       		<v-flex xs12 lg5 ma-5 pa-5>
		       			<span class="display-2">Cómo vender boletos en Buscarfly?</span>
		       		</v-flex>
		       		<v-flex xs12 lg5 ma-5 pa-5>
		       			<span class="display-2">Crea una cuenta</span>
		       		</v-flex>		       		
		       </v-layout>
	    	</div>
	   	</section>	   	
	 </div>
</template>

<script>

  export default {  
    data () {},
   }


</script>


<style scoped>
	.header{
	  color: #484848 !important;
	  background:radial-gradient(farthest-corner at 30% 20%, #B4E5E6 20%, #BFECE4 60%, #B5F0E9) !important;
	  background-repeat: no-repeat;
	  height: 700px; 
	  background-size: cover;
	  background-position: center;
	  margin-top: -75px;
	  font-weight: bold;
	  line-height: 56px !important;
	  letter-spacing: -0.8px !important;
	} 
	 /*color: #484848 !important;*/
	.steps-box{
		background-color: #fff;
		max-width:80%;
		text-align: center;
		margin:auto;
	}
	.text-why{
		font-size: 19px;
		line-height: 24px;
		color: #484848;
		font-weight: 300 !important;
		font-family: Circular,-apple-system,BlinkMacSystemFont,Roboto,Helvetica Neue,sans-serif !important;
		text-align: left;
	}
  .title-why {
		font-size: 30px;

		line-height: 24px;
		font-weight: ;
		color: #484848;
		font-weight: 600 !important;
		font-family: Circular,-apple-system,BlinkMacSystemFont,Roboto,Helvetica Neue,sans-serif !important;
		text-align: left;

  }	
</style>

