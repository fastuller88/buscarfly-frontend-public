<template>
	<div class="seat">
		<a><v-icon :color="data.isOcupado ? colorBussy : color" x-large  @click.stop="change">event_seat</v-icon></a>
	</div>
</template>

<style>
	.seat{
		background-color: transparent;
	}	
	.el-notification__title{
		font-family: 'Roboto', sans-serif !important;
		font-size: 16px !important;
		font-weight: 700 ! important;		
	}

	.el-notification__content	{
		font-family: 'Roboto', sans-serif !important;
		font-size: 14px;
		line-height: 21px;
		margin: 6px 0 0;
		color: #606266;
		text-align: justify;
	}
</style>

<script>

  import { HTTP } from '../../app.config';

  export default { 
  		props: {
  			// isOcupado: {default: false, type: Boolean},
  			isCompleto: {default: false, type: Boolean},
  			data: {type: Object},
  			fechaSalida: {type: String}
  			},    	
		data () {
			return {
			  e6: 1,
			  show: false,
			  colorsTransition:["grey lighten-1","fly"],
			  color: "grey lighten-1",
			  colorBussy: "buscar",
			  positionColor: 0,
			  idBooking: ''
			}
		},
		methods: {	
			// Funcion para cambiar el estado del asiento
		   change (){

	   		const formData = {
				  id_horario : this.data.horario,
				  fecha_salida : this.fechaSalida, 
				  numero_asiento  : this.data.numero,  
				  tramo: this.data.tramo,
				  id_booking: this.idBooking 			   			
	   		}		   	
		   	//ver si uncheck
		   	if(this.positionColor==0 && !this.data.isOcupado){
		   		if(!this.isCompleto){
			   		this.positionColor+=1;
			   		this.color = this.colorsTransition[this.positionColor]	
			   		this.$emit("updateCounterSeat", true);
	          
			   		// Marcar tramo en la base de datos
	          HTTP.post('virtualtransport/booking', formData)
	          .then(response => {
	            //console.log(response)

	          })
	          .catch(e => {
	           	console.log(e)
	          })  

		   		}else {

          // this.$message.error('La fotografía tiene que estar en formato JPG o PNG, por favor elimine y agregue una nueva, de otra forma esta no será registrada');
			        this.$notify({
			          title: 'Oops',
			          message: 'Parece que has superado el límite de asientos',
			          type: 'warning',
 						 offset: 50,
 						 position: 'top-left'
			        });

		   		}

		   	} else if(this.positionColor > 0 && !this.isOcupado){
			   		this.positionColor=0;
			   		this.color = this.colorsTransition[this.positionColor]	
			   		this.$emit("updateCounterSeat", false);
	          HTTP.post('virtualtransport/unbooking', formData)
	          .then(response => {
	            console.log(response)

	          })
	          .catch(e => {
	           	console.log(e)
	          }) 			   		
		   	}		   	

			}		   
		},
    mounted(){
    			 this.idBooking = this.$route.params.id	
    	}			
  }
</script>