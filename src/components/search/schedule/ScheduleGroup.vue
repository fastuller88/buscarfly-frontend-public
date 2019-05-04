<template>
	<div id="horarios" >
		  <v-layout column>
		    <v-flex v-for="horario in horarios" xs12 mt-0 pt-0>
		    	<ScheduleCard :adultos="adultos" :horario="horario" :fechaSalida="fechaSalida" :company="company" :isOneCompany="isOneCompany"></ScheduleCard>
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
    props: ['adultos', 'horarios', 'fechaSalida', 'company', 'isOneCompany'],
    data () {
      return {
      }
    }
  };
</script>
