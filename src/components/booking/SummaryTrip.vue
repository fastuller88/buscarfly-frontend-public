<template>	      
		      <v-card class="elevation-0 card-resumen">
		        <v-card-title primary-title>
		          <div>
		          	<div class="subheading negrita">Detalles del Viaje</div>
		            <span class="caption mr-2">{{horario.ciudad_origen}}</span><v-icon color="grey">trending_flat</v-icon><span class="ml-2 caption">{{horario.ciudad_destino}}</span>
		            <span class="caption">, {{horario.numero_personas}} </span><v-icon small color="secondary">person</v-icon>
		          </div>
		        </v-card-title>
		        <div class="card-resumen-inside">
		        	<v-layout row wrap >
		        		<v-flex d-felx xs6 text-xs-left>
			        		<img v-show="horario.logo" height="35px" :src="url+horario.logo"></img><br/>
			        	</v-flex>
		        		<v-flex d-felx xs6 text-xs-right>
			        		<span class="subheading">{{horario.nombre_cooperativa}}</span>
			        	</v-flex>			        	
			        	<v-flex xs12 mt-2>
			        		<span class="subheading">{{fechaSalidaConvert}}</span>
			        	</v-flex>
			        	<v-flex xs12 mt-3>
			        		<span class="title">{{horario.hora_salida}} - </span><span class="title">{{horario.hora_llegada}}</span>
			        	</v-flex>
			      </v-layout>
		        </div>			
		        <div class="card-resumen-inside">
		        	<v-layout row wrap>
		        		<v-flex xs9 class="caja-valores">
		        			<span class="caption">Pasajes ({{horario.numero_personas}})</span><br /><br />
		        		</v-flex>
		        		<v-flex xs3 class="text-xs-right caja-valores">
		        			<span class="caption">{{$n(valorTotal, 'currency') }}</span><br /><br />
		        		</v-flex>
		        		<v-flex xs9 class="caja-valores">
		        			<span class="caption">Servicio</span><br /><br />
		        		</v-flex>
		        		<v-flex xs3 class="text-xs-right caja-valores">
		        			<span class="caption">{{$n(horario.valor_servicio, 'currency') }}</span><br /><br />
		        		</v-flex>		        		

		        		<v-flex xs9 class="caja-valores">
		        			<span class="subheading negrita">Total <span class="caption">(inclido impuestos)</span></span>
		        		</v-flex>
		        		<v-flex xs3 class="text-xs-right caja-valores">
		        			<span class="subheading negrita">{{$n (valorPagar, 'currency') }}</span>
		        		</v-flex>		        		
		        	</v-layout>
		        </div>		        
		      </v-card>	    
</template>			    

<script>
	import moment from 'moment'
	import { URLWEB } from '../../app.config';

  export default {
    components: {
    
    },  
    props: ['horario'],    	
    data () {  	
      return {
      	lenguaje:'es', 
      	url: URLWEB + 'static/img/logo_companies/',
      }
    },
	  computed: {
	    valorTotal: function () {
	      // `this` points to the vm instance
	      return this.horario.numero_personas * this.horario.precio
	    },
	    valorPagar: function () {
	      // `this` points to the vm instance
	      return this.valorTotal + this.horario.valor_servicio
	    },
	    fechaSalidaConvert: function(){
	    	//console.log("fecha  "+this.horario.fecha_salida)
	    	// const fecha = moment(this.horario.fecha_salida).format('DD-MM-YYYY');
	    	// 
	    	//console.log("fecha  "+this.horario.fecha_salida)
	
	    	return moment(this.horario.fecha_salida, 'YYYY-MM-DD').format('ddd D MMM');
	    }	    
	  },
	  mounted:function () {
	  		moment.locale(this.lenguaje);
	  }    
  }	
</script>

<style scoped>
	.card-resumen{
		background-color: #f2f2f2;
		border-radius: 6px;
		padding-bottom: 10px
	}
	.card-resumen-inside{
		background-color: #fff;
		border-radius: 6px;
		margin-left: 20px;
		margin-right: 20px;
		padding: 10px;
		margin-bottom: 20px
	}	
	 .negrita{
	 	font-weight: bold;
	 }	
	.caja-valores{
		height:25px;
	}	 
</style>

