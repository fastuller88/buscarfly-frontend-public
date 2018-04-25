<template>
	<div id="horarios" style="margin-top:-10px;">
		  <v-layout column>
		    <v-flex v-for="horario in horarios" xs12>
		    	<ScheduleCard :adultos="adultos" :horario="horario" :fechaSalida="fechaSalida"></ScheduleCard>
			</v-flex>	    	    	    	       	
		  </v-layout>	  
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
