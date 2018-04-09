<template>
	<div>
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
					       		<v-flex xs12 pt-5>
					       			<br/>

					       			<span class="white--text display-3">Nosotros</span>

					       		</v-flex>       
					       		<v-flex xs12 sm6 md6 lg6 xl6 mt-5>
					       			<img height="100%" width="100%" src="static/img/ilustraciones/undraw_about_us.svg"></img>
					       		</v-flex> 			       				
					       </v-layout>
					      </v-container>
					  </div>
	    	</div>
	   	</section>   
	 	<section>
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

		       			<span class="display-3">Acercate a nuevos clientes vendiendo boletos de transporte con Buscarfly</span>
								<br/>
								<br/>
			          <router-link to="/infocom">
			            <v-btn large dark style="height:50px; width:300px" color="buscar">Comenzar</v-btn>   
			          </router-link>

		       		</v-flex>       
		       		<v-flex xs12 sm6 md6 lg6 xl6 mt-5>
		       			<img height="100%" width="100%" src="static/img/ilustraciones/undraw_about_us.svg"></img>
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
	  background-color: #24292e !important;
	  background-repeat: no-repeat;
	  height: 300px; 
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

