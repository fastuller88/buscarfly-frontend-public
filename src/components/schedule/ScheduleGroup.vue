<template>
	<div id="horarios" style="margin-top:-10px;">
	  <v-container class="mt-0" fluid>       
		  <v-layout column>
		    <v-flex v-for="horario in horarios" xs12>
		    	<ScheduleCard :adultos="adultos" :horario="horario" :fechaSalida="fechaSalida"></ScheduleCard>
			</v-flex>	    	    	    	       	
		  </v-layout>	  
		</v-container>		

<!-- 		<v-container v-show="isEmpty" mt-3 fluid>       
  		<v-layout column>	  	  	
          <div class="text-ico-head title text-xs-center">
            <v-icon large>sentiment_very_dissatisfied</v-icon>
          </div>		  			
          <br/>
  	  	<p class="text--secondary text-xs-center">
			Lo sentimos no se han econtrado Micro Buses para esta ruta
		</p>
		</v-layout>
	</v-container> -->

	</div>



</template>

<script>
  import ScheduleCard from './ScheduleCard'

  export default {
    components: {
    	ScheduleCard    
    },  
    props: ['adultos', 'horarios', 'fechaSalida'],    	
    data () {  	
      return {
      }
    }
  }
</script>
