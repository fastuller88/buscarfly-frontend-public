<template>
	<div id="infocom">
	 	<section>
	    	<div class="header">
	    		<div class="steps-box">
			    	<v-container fill-height >
						   <v-layout
					        row
					        wrap
					        full-width
					        justify-center
					        style="padding-top:75px"
					       >
					       		<v-flex xs12 sm6 md6 lg6 xl6 pt-5 pr-2>
					       			<br/>

					       			<span class="display-3">Acercate a nuevos viajeros con <br/> Buscarfly</span>
											<br/>
											<br/>
						          <router-link to="/infocom">
						            <v-btn large dark style="height:50px; width:300px" color="buscar">Comenzar</v-btn>   
						          </router-link>

					       		</v-flex>       
					       		<v-flex xs12 sm6 md6 lg6 xl6 mt-5>
					       			<img height="100%" width="100%" src="static/img/ilustraciones/undraw_floating.svg"></img>
					       		</v-flex> 			       				
					       </v-layout>
					      </v-container>
					  </div>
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
		       		<v-flex xs12 sm12 md4 lg4 xl4 pr-4 mb-5>
		       			<span class="title-why">¿Por qué ser parte de Buscarfly?</span>
		       			<br/><br/>
		       			<span class="text-why">No importa cuales sean tus destinos, Buscarfly te ayuda a buscar nuevos clientes y acercarte a viajeros del mundo entero que desean viajar contigo.</span>
		       		</v-flex>
		       		<v-flex xs12 sm12 md4 lg4 xl4 pr-4 mb-5>
		       			<span class="title-why">Es flexible</span>
		       			<br/><br/>
		       			<span class="text-why">Con Buscarfly, estás libre de decidir la disponibilidad de los asientos, los precios, de cambiar, suprimir o añadir rutas como lo requieras.</span>		       			
		       		</v-flex>
		       		<v-flex xs12 sm12 md4 lg4 xl4 mb-5>
		       			<span class="title-why">Te ayudamos</span>
		       			<br/><br/>
		       			<span class="text-why">Buscarfly te puede ayudar durante todo el proceso de inscripción, y si te viene cualquier duda puedes contactarnos a traves del email <a>smtp-user@example.invalid</a>. Estaremos encantados de ayudarte en todo lo que necesites.</span>		       			       			
		       		</v-flex>		       				       		
	       		
		       </v-layout>
	    	</div>
	   	</section>	 	   	
	 	<section>
	    	<div class="steps-box">
			   <v-layout
		        row
		        wrap
		        full-width
		        justify-center
		        class="text-xs-left"		        
		       >       
		       		<v-flex xs12 text-xs-left mt-5 mb-5>
		       			<span class="title-why-h2">Cómo vender boletos en Buscarfly?</span>
		       		</v-flex>

		       		<v-flex xs12 sm4 md4 lg4 xl4 text-xs-left mt-5>
		       			<img height="100%" width="100%" src="static/img/ilustraciones/undraw_hello.svg"></img>
		       		</v-flex>		
		       		<v-flex xs1 md1 pl-5 mt-5 text-xs-center>
		       			<span class="display-4 fly--text">1</span><br/><br/>
		       		</v-flex>				       				       		
		       		<v-flex xs12 md7 pl-5 mt-5>
		       			<span class="title-why">Crea una cuenta</span><br/><br/>
		       			<span class="text-why">Crear una cuenta en Buscarfly es gratis y fácil. Elige tu tipo de transporte, etc, etc.</span>
		       		</v-flex>		 

		       		<v-flex xs1 pl-5 mt-5 text-xs-center>
		       			<span class="display-4 fly--text">2</span><br/><br/>
		       		</v-flex>	
		       		<v-flex xs7 pl-5 mt-5 pr-5>
		       			<span class="title-why">Ingresa tus rutas</span><br/><br/>
		       			<span class="text-why">Para que los usuarios te conozcan indica cuale son los lugares y horarios que tu empresa cubre y estos automáticamente se publicaran y estarán visibles para tus nuevos viajeros.</span>
		       		</v-flex>		 
		       		<v-flex xs4 sm4 md4 lg4 xl4 text-xs-left mt-5>
		       			<img height="100%" width="100%" src="static/img/ilustraciones/undraw_map_light.svg"></img>
		       		</v-flex>		



		       		<v-flex xs4 sm4 md4 lg4 xl4text-xs-left mt-5>
		       			<img height="100%" width="100%" src="static/img/ilustraciones/undraw_startman.svg"></img>
		       		</v-flex>		
		       		<v-flex xs1 pl-5 mt-5 text-xs-center>
		       			<span class="display-4 fly--text">3</span><br/><br/>
		       		</v-flex>				       				       		
		       		<v-flex xs7 pl-5 mt-5>
		       			<span class="title-why">Empieza a vender por todos lados</span><br/><br/>
		       			<span class="text-why">Tu decides que horarios y rutas deseas vender. Tus usuarios estén donde estén podrán realizar la compra, así tu les ayudaras a organizar mejor su viaje, ellos recibirán su boleto de abordaje por correo electrónico.</span>
		       		</v-flex>		


		       		<v-flex xs1 pl-5 mt-5 text-xs-center>
		       			<span class="display-4 fly--text">4</span><br/><br/>
		       		</v-flex>	
		       		<v-flex xs7 pl-5 mt-5 pr-5>
		       			<span class="title-why">Recibe tu pago</span><br/><br/>
		       			<span class="text-why">Para que los usuarios te conozcan indica cuale son los lugares y horarios que tu empresa cubre y estos automáticamente se publicaran y estarán visibles para tus nuevos viajeros.</span>
		       		</v-flex>		 
		       		<v-flex xs4 sm4 md4 lg4 xl4 text-xs-left mt-5 pb-5>
		       			<img height="100%" width="100%" src="static/img/ilustraciones/undraw_cloud_sync.svg"></img>
		       		</v-flex>		



		       </v-layout>
	    	</div>
	   	</section>	 
		  <section class="color-caja-infocom mb-5 pa-5" >
		    <v-container  grid-list-gl style="max-height:700px" fluid fill-height>
		      <v-layout row wrap align-center justify-center>
		        <v-flex xs6 sm6 md6 text-xs-center >
		          <p class="mt-4 white--text display-2 highlighted">Empieza a crear tu cuenta</p>   
		          <br/>
		          <router-link to="/infocom">
		            <v-btn outline large dark style="height:50px; width:300px" color="white">Comenzar</v-btn>   
		          </router-link>		            
		        </v-flex>     
		        <v-flex xs6 sm6 md6 class="text-xs-center">

		          <img height="50%" width="50%" src="static/img/ilustraciones/undraw_mission_impossible_ye.svg"></img>
		        </v-flex>               
		      </v-layout>
		    </v-container>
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
	  height: 750px; 
	  background-size: cover;
	  background-position: center;
	  margin-top: -75px;
	  font-weight: bold;
	  line-height: 56px !important;
	  letter-spacing: -0.8px !important;
	} 
	 /*color: #484848 !important;*/
	.steps-box{
		max-width:75%;
		text-align: left;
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
  .title-why-h2 {
		font-size: 40px;
		line-height: 24px;
		font-weight: ;
		color: #484848;
		font-weight: 600 !important;
		font-family: Circular,-apple-system,BlinkMacSystemFont,Roboto,Helvetica Neue,sans-serif !important;
		text-align: left;
  }	
  a{
    text-decoration-line: none;
  }
  .color-caja-infocom{
    background-color: #4264fb!important
  }  
</style>

