<template>
	<div>
	 	<section class="header">
			<v-layout
	        row
	        wrap
	        full-width
	        justify-center
	        style="padding-top:95px"
	        class="pb-5 container-info"
	       >
	       		<v-flex xs12 sm12 md7 lg6 xl6 px-3 order-xs2 oreder-md1>
	       			<br/>
	       			<span class="title-head">Acercate a nuevos clientes vendiendo boletos de transporte con Buscarfly</span>
							<br/>
							<br/>
		          <a href="/account/signup">
		            <v-btn large dark style="height:50px; width:300px" color="buscar">Comenzar</v-btn>   
		          </a>

	       		</v-flex>       
	       		<v-flex xs12 sm12 md5 lg6 xl6 mt-5 order-xs1 order-md2 hidden-sm-and-down>
	       			<img height="100%" width="100%" src="static/img/ilustraciones/undraw_agreement_aajr.svg"></img>
	       		</v-flex> 	
	       		<v-flex xs12 order-md2 hidden-md-and-up mt-5 text-xs-center style="max-height:260px">
	       			<img height="100%" width="100%" src="static/img/ilustraciones/undraw_agreement_aajr.svg"></img>
	       		</v-flex> 							       				
	    	</v-layout>
	  	</section>
	 	<section>
	    	<div class="container-lg mx-auto">
			   <v-layout
		        row
		        wrap
		        full-width
		        justify-center
		        class="text-xs-left pt-5 mx-3"
		       >
		       		<v-flex xs12 sm12 md4 lg4 xl4 pr-4 mb-5>
		       			<span class="title-why">¿Por qué vender boletos con Buscarfly?</span>
		       			<br/><br/>
		       			<span class="text-why">Si tu empresa ofrece un servicio de transporte interurbano, Buscarfly te ayuda a encontrar nuevos clientes en el mundo y a mejorar tu servicio de ventas de forma simple y segura.</span>
		       		</v-flex>
		       		<v-flex xs12 sm12 md4 lg4 xl4 pr-4 mb-5>
		       			<span class="title-why">Es flexible</span>
		       			<br/><br/>
		       			<span class="text-why">Buscarfly se ajusta a tu negocio ofreciéndote un sistema muy fácil de usar para la administración de tu flota y ventas. Si ya tienes un sistema, te brindamos un servicios que facilita las ventas por internet usando la información de tu flota.</span>		       			
		       		</v-flex>
		       		<v-flex xs12 sm12 md4 lg4 xl4 mb-5>
		       			<span class="title-why">Cuenta con nosotros</span>
		       			<br/><br/>
		       			<span class="text-why">Cualquiera que sean tu requerimientos, Buscarfly te puede ayudar durante todo el proceso. Si te viene cualquier duda puedes contactarnos a través de <a>smtp-user@example.invalid</a> y estaremos encantados de ayudarte en todo lo que necesites.</span>		       			       			
		       		</v-flex>		       				       		
	       		
		       </v-layout>
	    	</div>
	   	</section>	 	   	
	 	<section>
	    	<div class="container-lg mx-auto">
			   <v-layout
		        row
		        wrap
		        full-width
		        justify-center
		        class="text-xs-left mx-3"		        
		       >       
		       		<v-flex xs12 text-xs-left mt-5 mb-5>
		       			<span class="title-why-h2">¿Cómo vender boletos en Buscarfly?</span>
		       		</v-flex>

		       		<v-flex xs12 sm4 md4 lg4 xl4 text-xs-left mt-5 hidden-xs-only>
		       			<img height="90%" width="90%" src="static/img/ilustraciones/undraw_hello.svg"></img>
		       		</v-flex>		
		       		<v-flex xs12 sm1 md1 mt-5 text-xs-center>
		       			<span class="display-4 fly--text">1</span><br/><br/>
		       		</v-flex>				       				       		
		       		<v-flex xs12 sm7 md7 mt-5>
		       			<span class="title-why">Crea una cuenta</span><br/><br/>
		       			<span class="text-why">Crear una cuenta en Buscarfly es gratis y fácil. Registra información básica como el nombre de tu empresa, tipo de transporte, dirección, logo, etc.<br/><br/>
		       			</span>
		       		</v-flex>		 

		       		<v-flex xs12 sm1 mt-5 text-xs-center>
		       			<span class="display-4 fly--text">2</span><br/><br/>
		       		</v-flex>	
		       		<v-flex xs12 sm7 mt-5>
		       			<span class="title-why">Ingresa tus rutas</span><br/><br/>
		       			<span class="text-why">Para que los usuarios te conozcan, indica cuales son los lugares y horarios que tu empresa cubre y estos automáticamente se publicarán y estarán visibles para tus nuevos usuarios.</span>
		       		</v-flex>		 
		       		<v-flex xs12 sm4 md4 lg4 xl4 text-xs-left mt-5 hidden-xs-only>
		       			<img height="90%" width="90%" src="static/img/ilustraciones/undraw_map_light.svg"></img>
		       		</v-flex>		



		       		<v-flex xs4 sm4 md4 lg4 xl4text-xs-left mt-5 hidden-xs-only>
		       			<img height="90%" width="90%" src="static/img/ilustraciones/undraw_startman.svg"></img>
		       		</v-flex>		
		       		<v-flex xs12 sm1 mt-5 text-xs-center>
		       			<span class="display-4 fly--text">3</span><br/><br/>
		       		</v-flex>				       				       		
		       		<v-flex xs12 sm7 mt-5>
		       			<span class="title-why">Empieza a vender por todos lados</span><br/><br/>
		       			<span class="text-why">Tú decides que horarios y rutas deseas vender. Tus usuarios, estén donde estén, podrán realizar la compra; así, tú les ayudarás a organizar mejor su viaje. Ellos recibirán su boleto de abordaje por correo electrónico.</span>
		       		</v-flex>		


		       		<v-flex xs12 sm1 mt-5 text-xs-center>
		       			<span class="display-4 fly--text">4</span><br/><br/>
		       		</v-flex>	
		       		<v-flex xs12 sm7 mt-5 >
		       			<span class="title-why">Recibe tu pago</span><br/><br/>
		       			<span class="text-why">Buscarfly transferirá el valor de las ventas a una cuenta bancaria de tu empresa que hayas registrado.</span>
		       		</v-flex>		 
		       		<v-flex xs12 sm4 md4 lg4 xl4 text-xs-left mt-5 pb-5 hidden-xs-only>
		       			<img height="90%" width="90%" src="static/img/ilustraciones/undraw_cloud_sync.svg"></img>
		       		</v-flex>		

		       </v-layout>
	    	</div>
	   	</section>	 


	 	<section>
	    	<div class="container-lg mx-auto">
			   <v-layout
		        row
		        wrap
		        full-width
		        justify-center
		        class="text-xs-left pt-5 pb-5 mx-3"
		       >
		       		<v-flex xs12 text-xs-center mt-5 mb-5>
		       			<span class="title-why-h2">Seguridad de Buscarfly</span>
		       		</v-flex>		       
		       		<v-flex xs12 sm12 md6 lg6 xl6 pr-4 mb-5 text-xs-center pt-3>
		       			<span class="title-why">Confianza</span><br/><br/>
								<img height="70%" width="70%" src="static/img/ilustraciones/undraw_security.svg"></img>

		       		</v-flex>
		       		<v-flex xs12 sm12 md6 lg6 xl6 mb-5>
		       			<br/><br/>
		       			<span class="text-why">Para seguridad de todos los usuarios de Buscarfly, las cuentas creadas de transportistas serán verificadas a través de contacto directo, vía teléfono o correo electrónico.</span>		       			
		       		</v-flex>       		
		       </v-layout>
	    	</div>
	   	</section>	 


		  <section class="color-caja-infocom" >
		    <v-container class="container-lg mx-auto">
		      <v-layout row wrap align-center justify-center>
		        <v-flex xs12 sm6 md6 text-xs-center order-xs2>
		          <span class="mt-4 white--text title-head">Empieza a crear tu cuenta</span>   
		          <br/><br/>
		          <a href="/account/signup">
		            <v-btn outline large dark style="height:50px; width:300px" color="white">Comenzar</v-btn>   
		          </a>		            
		        </v-flex>     
		        <v-flex xs12 sm6 md6 class="text-xs-center" order-xs1>
		          <img height="55%" width="55%" src="static/img/ilustraciones/undraw_mission_impossible_ye.svg" />
		        </v-flex>               
		      </v-layout>
		    </v-container>
		  </section>  	   	  	
	 </div>
</template>

<script>
  require('../../static/css/style.css')
	export default {  
	    data() {
			return {
				isVisibleDetalles: false,
			}
	    },
	    created() {
	        // Scrolls to top when view is displayed
			window.scrollTo(0, 0);
	    }
	}
</script>


<style scoped>
	.header{
	  color: #484848 !important;
	  background:radial-gradient(farthest-corner at 30% 20%, #B4E5E6 20%, #BFECE4 60%, #B5F0E9) !important;
	  background-repeat: no-repeat;
	  min-height: 750px; 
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
		font-size: 18px;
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
  .title-head {
		font-size: 50px;
		line-height: 24px;
		color: #484848;
		font-weight: 500 !important;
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
  .container-info{
  	max-width: 1200px;
  	margin:auto;
  }
  .container{
    max-width: 1012px !important;
  }    
</style>

