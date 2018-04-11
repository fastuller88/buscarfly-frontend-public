<template>
	<div class="seat">
		<a><v-icon :color="isOcupado ? colorBussy : color" x-large  @click.stop="change">event_seat</v-icon></a>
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

  export default { 
  		props: {
  			isOcupado: {default: false, type: Boolean},
  			isCompleto: {default: false, type: Boolean}
  			},    	
		data () {
			return {
			  e6: 1,
			  show: false,
			  colorsTransition:["grey lighten-1","fly"],
			  color: "grey lighten-1",
			  colorBussy: "buscar",
			  positionColor: 0
			}
		},
		methods: {	
		   change (){
		   	//ver si uncheck

		   	if(this.positionColor==0 && !this.isOcupado){
		   		if(!this.isCompleto){
			   		this.positionColor+=1;
			   		this.color = this.colorsTransition[this.positionColor]	
			   		this.$emit("updateCounterSeat", true);
		   		}else {

          // this.$message.error('La fotografía tiene que estar en formato JPG o PNG, por favor elimine y agregue una nueva, de otra forma esta no será registrada');
			        this.$notify({
			          title: 'Oops',
			          message: 'Parece que has superado el límite de asientos seleccionados',
			          type: 'warning',
 						 offset: 100,
 						 position: 'top-left'
			        });

		   		}

		   	} else if(this.positionColor > 0 && !this.isOcupado){
			   		this.positionColor=0;
			   		this.color = this.colorsTransition[this.positionColor]	
			   		this.$emit("updateCounterSeat", false);
		   	}		   	

			}	

		   
		}		
  }
</script>