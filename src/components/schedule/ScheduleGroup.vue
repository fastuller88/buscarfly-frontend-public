<template>
	<div id="horarios" style="margin-top:-10px;">
		  <v-layout column>
		    <v-flex v-for="horario in horarios" xs12>
		    	<ScheduleCard :adultos="adultos" :horario="horario" :fechaSalida="fechaSalida"></ScheduleCard>
			</v-flex>	    	    	    	       	
		  </v-layout>	  
      <v-layout v-if="horarios.length==0" 
        my-5
        justify-center
        align-center
        row wrap
      > 
          <v-flex xs12 text-xs-center>
            <img src="../../../static/img/ilustraciones/undraw_outer_space_3v6n.svg" height="150px"></img>
          </v-flex>     
          <v-flex xs6 text-xs-center>
            <span class="headline">Lo sentimos, no se han encontrado rutas para los datos ingresados</span>   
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
    },
    
  }
</script>
