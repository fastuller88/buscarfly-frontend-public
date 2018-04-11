<template>
	<v-container grid-list-xs style='max-width:75%;'>
	    <v-layout row wrap>
	      <v-flex d-flex xs12 sm12 md9 lg9 xl9 mt-4>
			    	<v-layout row wrap >
	      			<v-flex d-flex xs6>
				        <v-card flat>
				        	<v-layout row wrap >
				        		 <v-flex xs12>	<span class="body-2">1. ASIENTOS Y PASAJEROS</span></v-flex><br/>	<br/>

				            <v-flex xs12>	<span class="body-2"> <v-icon small color="fly">person</v-icon> Pasajero 1</span></v-flex><br /><br />
										<v-flex xs12>	
											<span class="body-1">Nombre completo</span>
											<el-input
												size="small"
											  placeholder="Nombre completo"
											  v-model="input10"
											  clearable
											  >
											</el-input>
										</v-flex>

									<v-flex xs12 mt-3><span class="body-1">Identificación</span></v-flex>
									<v-flex xs5>			
										  <el-select v-model="value" placeholder="Select" size="small">
										    <el-option
										      v-for="item in options"
										      :key="item.value"
										      :label="item.label"
										      :value="item.value">
										    </el-option>
										  </el-select>			
									</v-flex>		
									<v-flex xs7>	
											<el-input
												size="small"
											  placeholder="Nombre completo"
											  v-model="input10"
											  clearable
											  >
											</el-input>											
									</v-flex>	
									<v-flex xs12 mt-3><span class="body-1">Email</span></v-flex>
									<v-flex xs12>			
											<el-input
												size="small"
											  placeholder="Nombre completo"
											  v-model="input10"
											  clearable
											  >
											</el-input>	
									</v-flex>											

									<v-flex xs8 mt-5>			
										<v-btn color="fly white--text" block @click.native="e6 = 2">Continuar</v-btn>			
									</v-flex>			
				    		</v-layout>
				        </v-card>
							</v-flex>			    		
	      			<v-flex d-flex xs6>
								<BusType1></BusType1>
							</v-flex>
						</v-layout>
	      </v-flex>


	      <v-flex xs12 sm12 md3 lg3 xl3 class="mt-4 pt-0">
		      <v-card class="elevation-0 card-resumen">
		        <v-card-title primary-title>
		          <div>
		          	<div class="subheading negrita">Detalles del Viaje</div>
		            <span class="caption mr-2">Cuenca</span><v-icon color="grey">trending_flat</v-icon><span class="ml-2 caption">Quito</span>
		          </div>
		        </v-card-title>
		        <div class="card-resumen-inside">
		        	ssdfdsf
		        </div>
		        <v-card-actions>
		          <v-btn flat>Share</v-btn>
		          <v-btn flat color="purple">Explore</v-btn>
		          <v-spacer></v-spacer>
		          <v-btn icon @click.native="show = !show">
		            <v-icon>{{ show ? 'keyboard_arrow_down' : 'keyboard_arrow_up' }}</v-icon>
		          </v-btn>
		        </v-card-actions>
		        <v-slide-y-transition>
		          <v-card-text v-show="show">
		            I'm a thing. But, like most politicians, he promised more than he could deliver. You won't have time for sleeping, soldier, not with all the bed making you'll be doing. Then we'll go with that data file! Hey, you add a one and two zeros to that or we walk! You're going to do his laundry? I've got to find a way to escape.
		          </v-card-text>
		        </v-slide-y-transition>
		      </v-card>	      	
			</v-flex>  	      
	    </v-layout>    
	</v-container>
</template>

<script>

	import BusType1 from './bus_types/BusType1'

  export default {
		components: {
			BusType1,
		},    
		data () {
			return {
			  e6: 1,
			  show: false
			}
		}
  }
</script>

<style scoped>
	.stepper__content{
		border-left: none ! important;
	}
	.stepper, .stepper__header{
		box-shadow: none ! important;
	}
	.card-resumen{
		background-color: #f2f2f2;
		border-radius: 6px;
	}
	.card-resumen-inside{
		background-color: #fff;
		border-radius: 6px;
		margin-left: 20px;
		margin-right: 20px;
		padding: 10px
	}	
 .negrita{
 	font-weight: bold;
 }	
  .demo-input-label {
    display: inline-block;
    width: 130px;
  }
.stepper__step__step{
	background-color: red ! important
}  

</style>
