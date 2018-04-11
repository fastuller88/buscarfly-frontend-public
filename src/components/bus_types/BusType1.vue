<template>
	<v-container grid-list-lg style="max-width:300px">
		<v-layout row wrap class="bus">
			<!-- fila -->
			<v-flex xs1></v-flex>	
			<v-flex xs2></v-flex>	
			<v-flex xs2></v-flex>	
			 <v-flex xs2></v-flex>	
			 <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
			 	<Seat :isOcupado="this.seat[10].isOcupado" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)"></Seat>
			 </v-flex>
			 <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
			 	<Seat :isOcupado="this.seat[9].isOcupado" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)"></Seat>
			 </v-flex>	
			 <v-flex xs1></v-flex>	
			<!-- fila -->
						 <v-flex xs1></v-flex>	
			 <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
			 	<Seat :isOcupado="this.seat[8].isOcupado" :isCompleto="isCompleto"  @updateCounterSeat="sumarSeat($event)"></Seat>
			 </v-flex>
			 <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
			 	<Seat :isOcupado="this.seat[7].isOcupado" :isCompleto="isCompleto"  @updateCounterSeat="sumarSeat($event)"></Seat>
			 </v-flex>
			 <v-flex xs2></v-flex>	
			 <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
			 	<Seat :isOcupado="this.seat[6].isOcupado" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)"></Seat>
			 </v-flex>
			 <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
			 	<Seat :isOcupado="this.seat[5].isOcupado" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)"></Seat>
			 </v-flex>
			 <v-flex xs1></v-flex>		

			<!-- fila -->
						 <v-flex xs1></v-flex>	
			 <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
			 	<Seat :isOcupado="this.seat[4].isOcupado" :isCompleto="isCompleto"  @updateCounterSeat="sumarSeat($event)"></Seat>
			 </v-flex>
			 <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
			 	<Seat :isOcupado="this.seat[3].isOcupado" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)"></Seat>
			 </v-flex>
			 <v-flex xs2></v-flex>	
			 <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
			 	<Seat :isOcupado="this.seat[2].isOcupado" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)"></Seat>
			 </v-flex>
			 <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
			 	<Seat :isOcupado="this.seat[1].isOcupado" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)"></Seat>
			 </v-flex>
			 <v-flex xs1></v-flex>		

			<!-- fila -->
						 <v-flex xs1></v-flex>	
			 <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
			 	<Seat :isOcupado="this.seat[4].isOcupado" :isCompleto="isCompleto"  @updateCounterSeat="sumarSeat($event)"></Seat>
			 </v-flex>
			 <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
			 	<Seat :isOcupado="this.seat[3].isOcupado" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)"></Seat>
			 </v-flex>
			 <v-flex xs2></v-flex>	
			 <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
			 	<Seat :isOcupado="this.seat[2].isOcupado" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)"></Seat>
			 </v-flex>
			 <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
			 	<Seat :isOcupado="this.seat[1].isOcupado" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)"></Seat>
			 </v-flex>
			 <v-flex xs1></v-flex>	

			<!-- fila -->
						 <v-flex xs1></v-flex>	
			 <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
			 	<Seat :isOcupado="this.seat[4].isOcupado" :isCompleto="isCompleto"  @updateCounterSeat="sumarSeat($event)"></Seat>
			 </v-flex>
			 <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
			 	<Seat :isOcupado="this.seat[3].isOcupado" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)"></Seat>
			 </v-flex>
			 <v-flex xs2></v-flex>	
			 <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
			 	<Seat :isOcupado="this.seat[2].isOcupado" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)"></Seat>
			 </v-flex>
			 <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
			 	<Seat :isOcupado="this.seat[1].isOcupado" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)"></Seat>
			 </v-flex>
			 <v-flex xs1></v-flex>	

			<!-- fila -->
						 <v-flex xs1></v-flex>	
			 <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
			 	<Seat :isOcupado="this.seat[4].isOcupado" :isCompleto="isCompleto"  @updateCounterSeat="sumarSeat($event)"></Seat>
			 </v-flex>
			 <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
			 	<Seat :isOcupado="this.seat[3].isOcupado" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)"></Seat>
			 </v-flex>
			 <v-flex xs2></v-flex>	
			 <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
			 	<Seat :isOcupado="this.seat[2].isOcupado" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)"></Seat>
			 </v-flex>
			 <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
			 	<Seat :isOcupado="this.seat[1].isOcupado" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)"></Seat>
			 </v-flex>
			 <v-flex xs1></v-flex>	

			<!-- fila -->
						 <v-flex xs1></v-flex>	
			 <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
			 	<Seat :isOcupado="this.seat[4].isOcupado" :isCompleto="isCompleto"  @updateCounterSeat="sumarSeat($event)"></Seat>
			 </v-flex>
			 <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
			 	<Seat :isOcupado="this.seat[3].isOcupado" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)"></Seat>
			 </v-flex>
			 <v-flex xs2></v-flex>	
			 <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
			 	<Seat :isOcupado="this.seat[2].isOcupado" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)"></Seat>
			 </v-flex>
			 <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
			 	<Seat :isOcupado="this.seat[1].isOcupado" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)"></Seat>
			 </v-flex>
			 <v-flex xs1></v-flex>	

			<!-- fila -->
			<v-flex xs1></v-flex>	
			 <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
			 	<Seat :isOcupado="this.seat[4].isOcupado" :isCompleto="isCompleto"  @updateCounterSeat="sumarSeat($event)"></Seat>
			 </v-flex>
			 <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
			 	<Seat :isOcupado="this.seat[3].isOcupado" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)"></Seat>
			 </v-flex>
			 <v-flex xs2></v-flex>	
			 <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
			 	<Seat :isOcupado="this.seat[2].isOcupado" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)"></Seat>
			 </v-flex>
			 <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
			 	<Seat :isOcupado="this.seat[1].isOcupado" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)"></Seat>
			 </v-flex>
			 <v-flex xs1></v-flex>	

			<!-- fila -->
				<v-flex xs1></v-flex>	
			 <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
			 	<Seat :isOcupado="this.seat[4].isOcupado" :isCompleto="isCompleto"  @updateCounterSeat="sumarSeat($event)"></Seat>
			 </v-flex>
			 <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
			 	<Seat :isOcupado="this.seat[3].isOcupado" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)"></Seat>
			 </v-flex>
			 <v-flex xs2></v-flex>	
			 <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
			 	<Seat :isOcupado="this.seat[2].isOcupado" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)"></Seat>
			 </v-flex>
			 <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
			 	<Seat :isOcupado="this.seat[1].isOcupado" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)"></Seat>
			 </v-flex>
			 <v-flex xs1></v-flex>	

			<!-- fila -->
				<v-flex xs1></v-flex>	
			 <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
			 	<Seat :isOcupado="this.seat[4].isOcupado" :isCompleto="isCompleto"  @updateCounterSeat="sumarSeat($event)"></Seat>
			 </v-flex>
			  <v-flex xs2 ma-0 pa-0></v-flex>
			 <v-flex xs2></v-flex>	
			 <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
			 	<Seat :isOcupado="this.seat[2].isOcupado" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)"></Seat>
			 </v-flex>
			 <v-flex d-flex xs2 text-xs-center ma-0 pa-0>
			 	<Seat :isOcupado="this.seat[1].isOcupado" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)"></Seat>
			 </v-flex>
			 <v-flex xs1></v-flex>			
			
			<!-- fila -->
						 <v-flex xs1></v-flex>	
 			<v-flex xs2 mt-4><span class="body-2 grey--text">Entrada</span></v-flex>			 	 			 			 			 			 			 			 		 		 		 
		</v-layout>
	</v-container>
</template>

<script>

	import Seat from './Seat'

  export default {
		components: {
			Seat,
		},    
  		props: {
  			maxSeatSelected: {default: 2, type: Number}
  		},  		
		data () {
			return {
			  seat:[
			   {nombre: "seat0", isOcupado: false, numero:"0"},
			  	{nombre: "seat1", isOcupado: true, numero:"1"},
			  	{nombre: "seat2", isOcupado: false, numero:"2"},	
			  	{nombre: "seat3", isOcupado: false, numero:"3"},
			  	{nombre: "seat4", isOcupado: false, numero:"4"},
			  	{nombre: "seat5", isOcupado: false, numero:"5"},
			  	{nombre: "seat6", isOcupado: false, numero:"6"},
			  	{nombre: "seat7", isOcupado: false, numero:"7"},
			  	{nombre: "seat8", isOcupado: false, numero:"8"},
			  	{nombre: "seat9", isOcupado: false, numero:"9"},
			  	{nombre: "seat10", isOcupado: false, numero:"10"},
			  	{nombre: "seat11", isOcupado: false, numero:"11"},
			  	{nombre: "seat12", isOcupado: false, numero:"12"},
			  	{nombre: "seat13", isOcupado: false, numero:"13"},
			  	{nombre: "seat14", isOcupado: false, numero:"14"},
			  	{nombre: "seat15", isOcupado: false, numero:"15"},
			  	{nombre: "seat16", isOcupado: false, numero:"16"},
			  	{nombre: "seat17", isOcupado: false, numero:"17"},
			  	{nombre: "seat18", isOcupado: false, numero:"18"},
			  	{nombre: "seat19", isOcupado: false, numero:"19"},
			  	{nombre: "seat20", isOcupado: false, numero:"20"},
			  	{nombre: "seat21", isOcupado: false, numero:"21"},
			  	{nombre: "seat22", isOcupado: false, numero:"22"},
			  	{nombre: "seat23", isOcupado: false, numero:"23"},
			  	{nombre: "seat24", isOcupado: false, numero:"24"},
			  	{nombre: "seat25", isOcupado: false, numero:"25"},
			  	{nombre: "seat26", isOcupado: false, numero:"26"},
			  	{nombre: "seat27", isOcupado: false, numero:"27"},
			  	{nombre: "seat28", isOcupado: false, numero:"28"},	
			  	{nombre: "seat29", isOcupado: false, numero:"29"},
			  	{nombre: "seat30", isOcupado: false, numero:"30"},
			  	{nombre: "seat31", isOcupado: false, numero:"31"},
			  	{nombre: "seat32", isOcupado: false, numero:"32"},
			  	{nombre: "seat33", isOcupado: false, numero:"33"},
			  	{nombre: "seat34", isOcupado: false, numero:"34"},
			  	{nombre: "seat35", isOcupado: false, numero:"35"},
			  	{nombre: "seat36", isOcupado: false, numero:"36"},
			  	{nombre: "seat37", isOcupado: false, numero:"37"},	
			  	{nombre: "seat38", isOcupado: false, numero:"38"},
			  	{nombre: "seat39", isOcupado: false, numero:"39"},
			  ],
			  countSeatSelected: 0,
			  isCompleto: false
			}
		},
    	methods: {
    		sumarSeat(isSumar){
    			if(isSumar)
    				this.countSeatSelected++;
    			else 
    				this.countSeatSelected--;

				if(this.countSeatSelected < this.maxSeatSelected)
					this.isCompleto = false
				else
					this.isCompleto = true				
    			console.log(this.isCompleto)
    		}
    	}   
  }
</script>

<style scoped>
	.asiento{
		background-color: blue;

	}		
	.bus{
		padding-top: 15px; 
		padding-bottom: 15px;
	 	border-style: solid;
	 	border-width: 1px;
	 	border-color: rgba(0,0,0,.2) ! important;
	 	border-radius: 35px;

	}	
</style>
