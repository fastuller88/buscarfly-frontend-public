<template>
	<div id="viewCardRoute">
			<v-layout 
        justify-center
        align-center
        row
        wrap
        mt-1
			 >	
				<v-flex xs11 mb-1>
					<span class="headline negro--text">{{trayecto[0].trayecto}}</span><br/>					
					<span class="caption gris--text" v-if="trayecto[0].trayecto != trayecto[0].trayecto_corto">{{trayecto[0].trayecto_corto}}</span>			
					<span class="caption gris--text" v-else>Sin terminales</span>										
				</v-flex>			
				<v-flex xs1 text-xs-right>
	       	<v-btn class='pa-0 ma-0' small icon @click.native="isVisibleDetalles = !isVisibleDetalles">
	         		<v-icon color="negro">{{ isVisibleDetalles ?  'keyboard_arrow_up' : 'keyboard_arrow_down'  }}</v-icon>
	       	</v-btn>
				</v-flex>
				<v-flex xs12 mt-0>
			      <span  class="counter-paradas">{{trayecto[0].trayecto.split('-').length -2}}</span>
						<span class="mr-3 highlighted gris--text">{{trayecto[0].trayecto.split('-').length -2 === 1 ? 'Parada': 'Paradas'}}</span>

		    							
			      <span  class="counter-tramos">{{trayecto[0].horarios.length}}</span>
						<span class="mr-3 highlighted gris--text">{{trayecto[0].horarios.length === 1 ? 'Tramo' : 'Tramos'}}</span>


			      <span  class="counter-horarios">{{trayecto.length}}</span>
						<span class="mr-3 highlighted gris--text">{{trayecto.length === 1 ? 'Horario' : 'Horarios'}}</span>
	    
				</v-flex>
				<v-layout
        justify-center
        align-center
        row
        wrap
        pa-0
        ma-0
				v-if="isVisibleDetalles">				
				<v-flex xs12 mt-4>			
					<v-layout row wrap>
						<v-flex xs3 class="body-2">
							<h3 class="gris--text">Tramos</h3>
						</v-flex>
						<v-flex xs2>
							<h3 class="gris--text">Tiempo (hrs)</h3>
						</v-flex>			
						<v-flex xs2>
							<h3 class="gris--text">Precio</h3>
						</v-flex>		
						<v-flex xs2>
							<h3 class="gris--text">Tramo reservable</h3>
						</v-flex>																								
					</v-layout>						
				</v-flex>				
				<v-flex xs12>			
					<v-layout row wrap v-for="horario in trayecto[0].horarios" :key="trayecto._id">
						<v-flex xs3 class="body-2 gris--text">
							<span>{{horario.tramo}}</span><br/>
							<small v-if="horario.tramo != horario.tramo_corto">{{horario.tramo_corto}}</small>
						</v-flex>
						<v-flex xs2 class="body-2 gris--text">
							{{horario.duracion}}
						</v-flex>			
						<v-flex xs2 class="body-2 gris--text">
							{{horario.precio}}
						</v-flex>				
						<v-flex xs2 class="body-2 gris--text">
							{{horario.isreservable  === true ? 'Es posible reservar' : 'No es posible reservar'}} 
						</v-flex>																						
					</v-layout>	
				</v-flex>		
				<v-flex xs12 mt-4>			
					<v-layout row wrap>
						<v-flex xs1 class="body-2">
							<h3 class="gris--text">Hora</h3>
						</v-flex>	
						<v-flex xs5>
							<h3 class="gris--text">Días de la semana</h3>
							<span class="very-small">Lun</span>
							<span class="very-small">Mie</span>
							<span class="very-small">Vie</span>
							<span class="very-small">Dom</span>
						</v-flex>																										
					</v-layout>						
				</v-flex>							 
				<v-flex xs12>			
					<v-layout row wrap v-for="hor in trayecto" :key="trayecto._id">				
						<v-flex xs1 class="body-2 gris--text">
							{{hor.hora_salida}} 
						</v-flex>			
	
						<v-flex style="margin:auto" pl-2>
							<v-layout>

								<div v-for="dayOfWeek in daysOfWeek" :key="dayOfWeek">
									
									<div :class="verificarSiExiste(dayOfWeek, hor.horarios[0].dias) ? 'box-day-week-active' : 'box-day-week-inactive'">
											
									</div>
								</div>

												
							</v-layout>
						</v-flex>																											
					</v-layout>
				</v-flex>
			<v-flex xs12 text-xs-right>
	       	<v-btn small  @click.native="isVisibleDetalles = !isVisibleDetalles">
	         		<v-icon small color="negro" class="mr-1">edit</v-icon ><span class="negro--text">Editar</span>
	       	</v-btn>						
	       	<v-btn small  @click.native="eliminar">
	         		<v-icon small color="negro" class="mr-1">delete</v-icon><span class="negro--text">ELiminar</span>
	       	</v-btn>				
			</v-flex>					
			</v-layout>	

				<v-flex xs12 mt-3 pa-0 >
					<v-divider></v-divider>
				</v-flex>
			</v-layout>
</div>
</template>

<script>
  require('../../../../static/css/style.css');
	import { HTTP, MBOX_ACC_TOKEN } from '../../../app.config';	 
	import store from '../../../store'

  var _ = require('lodash');
	export default {
		name: 'view-card-route',
		components: {

		},
		props: ['trayecto'],   
		data () {
	    	return {
	    		dialog:false,
	    		isVisibleDetalles: false,
	    		daysOfWeek: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo']
	    	}
	  },
    methods: {
    	verificarSiExiste(dayOfWeek, ArrayDaysOfWek){

				let respuesta = false
				_.forEach(ArrayDaysOfWek, function(value) {
				  if(value == dayOfWeek)
				  	respuesta = true
				});    		
	      return respuesta
    	},
    	eliminar(){
				this.$emit("delete", this.trayecto[0].trayecto);  		
    	}

    },


	  created(){
   	  	
	  }	
	}
</script>

<style scoped>
.box-day-week-active{
	width: 14px;
	height: 14px;
  margin-right:2px;
  background: #239a3b;
  /*background: #79589F;*/
}
.box-day-week-inactive{
	width: 14px;
	height: 14px;
  margin-right:2px;
  background: #ebedf0
}
.very-small{
	font-size:10px;
	fill: #767676;
	margin-right: 13px
}
</style>