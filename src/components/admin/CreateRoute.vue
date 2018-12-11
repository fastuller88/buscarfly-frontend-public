<template>
	<div id="serachSchedule">
		<Menu></Menu>		
		<div class="container-lg">
		<v-container grid-list-md>
			<v-layout row wrap>	
			<v-flex xs12 mb-3>
<!-- 				<div class="subhead">
					<span class="headline">Crear nueva ruta</span><br/>
					<span class="gris--text subheading">Una ruta contiene todas las paradas y frecuencias de tu trayecto</span><br/>		
				</div> -->
			 <v-progress-linear
			      color="primary"
			      height="12"
			      :value="100/totalPasos * (paso-1)"
			    ></v-progress-linear>						
			</v-flex>				
			<v-flex>
				
				<v-slide-y-transition>
					<v-card  v-show="paso==1" class="transparent" flat>
				        <v-layout row wrap>
			        		<v-flex xs12 mb-4>	
			        		 	<span class="headline">1. Ruta</span><br/>
			        		 	<span class="gris--text">Ingresa el lugar de partida, paradas intermedias y lugar de llegada</span>
											        		 	
			        		</v-flex>
	        		
				        	<v-flex xs12>
					      		<v-layout row wrap>				      			
						      		<v-flex xs12 sm12 md6 lg6>

								    	<v-card flat class="pa-4 caja-rutas">
									    	<v-layout row wrap>
												<SortableList lockAxis="y" @input="updateRoutes($event)" v-model="stopsList" class="transparent white--text">
													<v-layout row wrap v-for="(item, index) in stopsList">
														<SortableItem :index="index" :key="index" :item="item"></SortableItem>
														<v-flex xs1 text-xs-center>
															<v-btn icon class="mx-0" @click="removeStop(item)">
														    	<v-icon small color="grey">close</v-icon>
														  	</v-btn>
														</v-flex>
													</v-layout>
											    </SortableList>
												   <!--  seccion del buscador -->
										      	<v-layout row wrap>
										      		<v-flex xs12>
														<section class="stops-list-header transparent">
															<footer class="header">
																<v-layout wrap row>
																			<v-flex xs12 mt-2>
																				<v-layout row wrap justify-center justify-space-between>
		 																			<v-autocomplete
		 																			outline
																					@input="handleChangePlace"
																          :items="depFilter"
																          item-text="label"
																          v-model="lugarParada"
																          :label="stopsList.length ==0 ? 'Terminal, dirección o ciudad de partida':' Terminal, dirección o ciudad de destino'"
																		      hide-details
																		      hide-selected																          
																          prepend-inner-icon="trip_origin"
																          clearable
																          :search-input.sync="searchDeparture"
																          ref="selectplace"
																	        >
																		      <template slot="no-data">
																		        <v-list-tile>
																		          <v-list-tile-title>
																		            Sin resultados
																		          </v-list-tile-title>
																		        </v-list-tile>
																		      </template>																	        
																			      <template
																			        slot="item"
																			        slot-scope="{ item, tile }"
																			      >
																			        <v-list-tile-avatar
																			          color="indigo"
																			          class="headline font-weight-light white--text"
																			        >
																			          {{ item.county ?  item.county.charAt(0)  : ''}}
																			        </v-list-tile-avatar>
																			        <v-list-tile-content>
																			          <v-list-tile-title v-text="item.county"></v-list-tile-title>
																			          <v-list-tile-sub-title v-text="item.name +', '+ item.country"></v-list-tile-sub-title>
																			        </v-list-tile-content>
																			        <v-list-tile-action>
																			          <v-icon>mdi-coin</v-icon>
																			        </v-list-tile-action>
																			      </template>

																	        </v-autocomplete> 

																	        </v-select> 


																				  <v-tooltip bottom class="mt-2 pl-3">
																			     <v-icon
																			     		color="primary"
																			     		slot="activator"
																			        large
																			        @click="dialogPlaces = !dialogPlaces"
																			      >
																			        add_location
																			      </v-icon>		
																		      	<span>Agregar nuevo lugar</span>
																		      </v-tooltip>
																		    </v-tooltip>																			      																	  	
																			  </v-layout>																
																			</v-flex>	
<!-- 															      <v-flex xs12 mt-4>
															      	<span class="caption verde--text negrita">Importante: </span>
															      	<span class="caption gris--text">Empieza cada búsqueda con la palabra terminal, estación o aeropuerto <code class="primary--text">(Ej. Terminal Cuenca)</code>. En caso que no exista la ubicación, indica la dirección del lugar de partida o llegada <code class="primary--text">(Ej. Avenida España)</code>. Por último, si no encuentras lo buscado, solo escribe la ciudad <code class="primary--text">(Ej. Cuenca)</code>.</span><br/>
															      </v-flex> -->
												      		</v-layout>
															</footer>
														</section>
													</v-flex>
												</v-layout>
											</v-layout>
										</v-card>
									</v-flex>
									<v-flex xs12 sm12 md6 lg6 px-2>
										<div id="map" class="map" v-show="!dialogPlaces"></div>
						      	<v-card v-if="dialogPlaces">
							        <v-toolbar dark color="primary">
							          <v-btn icon dark @click="dialogPlaces = false">
							            <v-icon>close</v-icon>
							          </v-btn>
							          <v-toolbar-title>Agregar nueva parada</v-toolbar-title>
							          <v-spacer></v-spacer>
							        </v-toolbar>      		
						        	<v-card-text>				
												<NewPlace @newPlaceAdded="updatePlace($event)"></NewPlace>		
											</v-card-text>
										</v-card>										
									</v-flex>	
									
									<!-- El siguiente bloque no se mostrara nunca, solo para ejemplo  -->
									<v-flex xs12 sm12 md12 lg12  mb-3 v-show="stopsList.length > 1"> 
																
			      			<v-flex mt-3 v-show="stopsList.length > 10000">
			      				<span class="caption gris--text">Es muy importante que tus pasajeros sepan a donde ir para estar a tiempo en el lugar de partida.</span>
										<span class="caption gris--text negrita">La dirección que indiques será las que tus pasajeros verán.</span>
		      				<span class="caption gris--text">No obvies ningún detalle como andén u otros aspectos que facilitaran la ubicación de la estación.</span>										
			      			</v-flex >												
											
												<v-card flat class="forest pl-2 pr-4"  v-show="stopsList.length > 10000">
										      <v-timeline
										        align-top
										        dense
										      >																
										        <v-timeline-item
										          color="green"
										          medium
										          v-for="(item, index) in stopsList"

										          icon="directions_bus"
										          
										        >
										          <v-layout pt-3>
										            <v-flex xs5>
										              <strong class="white--text">{{item.value}}</strong>
										            </v-flex>
																<v-flex>
												          <v-text-field
												           :rules="[rules.required]"
												            placeholder="Dirección completa del lugar de la salida o parada"
												            solo
												          ></v-text-field>														
																</v-flex>	
										          </v-layout>
								        	</v-timeline-item>
		
											</v-timeline>
												</v-card>				

										<v-flex px-2 mt-3>
											<span class="title gris--text">Duraciones</span>									
										</v-flex>

											<v-form v-model="validHoras" ref="formHoras" lazy-validation>			
											<v-card flat class="citrus pl-2 pr-4 py-3 px-4">
												<v-layout row wrap
													class="mb-1"
												>
															<v-flex md2>
															</v-flex>
															<v-flex md4 class="text-md-center">
																<span class="white--text subheading ">Duración</span>
															</v-flex>
															<v-flex md2>
															</v-flex>		
															<v-flex md2 class="text-md-center">
																<span class="white--text subheading" v-show="stopsList.length > 2">Tiempo de espera</span>
															</v-flex>			
															<v-flex md2 class="text-md-center">
																<span class="white--text subheading">Reservable
														   </span>		
														    <v-tooltip bottom
														    >
														      <v-icon
														      class="ml-3 "
														        slot="activator"
														        color="white"
														        dark
														      >info</v-icon>
														      <span>Marca las casillas donde se puedan comprar con anticipación</span>
														    </v-tooltip>															   													
															</v-flex>			
													</v-layout>												
												<v-layout row wrap
													v-for="(route, index) in routesList"
													:key="route._id"
													v-show="route.tramo_secuencial == true"
													class="mb-1"
												>
													<v-flex x12 sm12 md12>
														<v-layout row wrap
														>
															<v-flex xs12 sm12 md2>
																<span class="subheading negrita white--text">{{route.lugar_origen.type == 'city' ? route.lugar_origen.name : route.lugar_origen.city}}</span><br/>
																<span class="caption white--text">Lugar: {{route.lugar_origen.name}}</span>
															</v-flex>	

												    <v-flex xs12 sm12 md2>
														<v-text-field
																	class="mt-1"
																	solo
																	@change="handeChangeTime"
																  label="Horas"
																  suffix="hrs"
												          prepend-inner-icon="timer"
												          @blur="route.duracion_horas = minutesFormat(route.duracion_horas)"
												          mask="###"
												          value="000"
												          v-model="route.duracion_horas"
												          :rules="[rules.required]"
												        ></v-text-field>
												    </v-flex>
												    <v-flex xs12 sm12 md2>
														<v-text-field
																	class="mt-1"
																	solo
																  label="Minutos"
																  @change="handeChangeTime"
												          prepend-inner-icon="timer"
												          mask="##"
												          suffix="min"
												          value="00"
												          @blur="route.duracion_minutos = minutesFormat(route.duracion_minutos)"
												          v-model="route.duracion_minutos"
												          :rules="[rules.required, rules.minutes]"
												        ></v-text-field>
												    </v-flex>			
															<v-flex xs2 pl-4>
																<span class="subheading negrita white--text">{{route.lugar_destino.type == 'city' ? route.lugar_destino.name : route.lugar_destino.city}}</span><br/>
																<span class="caption white--text">Lugar: {{route.lugar_destino.name}}</span>
															</v-flex>

												    <v-flex xs12 sm12 md2>
														<v-text-field
																	v-if="stopsList.length > 2 && route.lugar_destino.value != stopsList[stopsList.length-1].value"
																	class ="mt-1"
																	solo
												          label="Espera"
												          @change="handeChangeTime"
												          suffix="min"
												          @blur="route.tiempo_espera = minutesFormat(route.tiempo_espera)"
												           prepend-inner-icon="timelapse"
												          v-model="route.tiempo_espera"
												          :rules="[rules.required]"
												        ></v-text-field>
												    </v-flex>			
												    <v-flex xs12 sm12 md2>
												    	<v-switch  v-model="route.isreservable" color="fly" dark label="" class="ml-5"></v-switch>
<!-- 													    <v-checkbox
													    	class="ml-3 withe--text"
													    	color="white"
													      v-model="route.isreservable"
													      label="Reservable"
													    ></v-checkbox> -->
												    </v-flex>

														</v-layout>
													</v-flex>
									   													    									    
												</v-layout>

											</v-card>			
										</v-form>

											<v-card flat class="sand py-3 mt-3 px-4" v-show="stopsList.length > 2">
													<v-flex xs12 mb-3 class="text-xs-center">
														<span v-show="stopsList.length > 3" class="subheading white--text">Rutas entre los distintos tramos</span>
													</v-flex>												
												<v-layout row wrap
													v-for="(route, index) in routesList"
													:key="route._id"
													v-show="route.tramo_secuencial == false"
													class="mb-1"
												>

													<v-flex x12 sm12 md12>
														<v-layout row wrap
														>
															<v-flex xs12 sm12 md2>
																<span class="subheading negrita white--text">{{route.lugar_origen.type == 'city' ? route.lugar_origen.name : route.lugar_origen.city}}</span><br/>
																<span class="caption white--text">Lugar: {{route.lugar_origen.name}}</span>
															</v-flex>	

												    <v-flex xs12 sm12 md2>
														<v-text-field
																	class="mt-1"
																	solo
																  label="Horas"
																  :disabled="route.tramo_secuencial == false"
																  suffix="hrs"
												          prepend-inner-icon="timer"
												          mask="###"
												          value="000"
												          v-model="route.duracion_horas"
												          :rules="[rules.required]"
												        ></v-text-field>
												    </v-flex>
												    <v-flex xs12 sm12 md2>
														<v-text-field
																	class="mt-1"
																	solo
																  label="Minutos"
												          prepend-inner-icon="timer"
												          :disabled="route.tramo_secuencial == false"
												          mask="##"
												          
												          suffix="min"
												          value="00"
												          v-model="route.duracion_minutos"
												          :rules="[rules.required, rules.minutes]"
												        ></v-text-field>
												    </v-flex>			
															<v-flex xs2 pl-4>
																<span class="subheading negrita white--text">{{route.lugar_destino.type == 'city' ? route.lugar_destino.name : route.lugar_destino.city}}</span><br/>
																<span class="caption white--text">Lugar: {{route.lugar_destino.name}}</span>
															</v-flex>

												    <v-flex xs12 sm12 md2>
														<v-text-field

												    </v-flex>			
												    <v-flex xs12 sm12 md2>
													    <v-switch


													    	class="ml-5 width--text"
													    	color="fly"
													      v-model="route.isreservable"
												        v-show="route.lugar_destino.value !== stopsList[stopsList.length-1].value || 
												          					 route.lugar_origen.value !== stopsList[0].value"													      
												        :readonly="route.lugar_destino.value == stopsList[stopsList.length-1].value && 
												          					 route.lugar_origen.value == stopsList[0].value"
													      label=""
													    ></v-switch>
														    <v-tooltip bottom
														    	
																	v-show="route.lugar_destino.value == stopsList[stopsList.length-1].value && 
												          					 route.lugar_origen.value == stopsList[0].value"
														    >
														      <v-icon
														      class="ml-5 pt-3"
														        slot="activator"
														        color="white"
														        dark
														      >info</v-icon>
														      <span>Ruta principal</span>
														    </v-tooltip>													    
												    </v-flex>

														</v-layout>
													</v-flex>
									   													    									    
												</v-layout>
											</v-card>														
										<v-flex xs12 sm12 md6 lg5 text-xs-left mt-3>
											<v-btn large block color="buscar white--text" @click="beforeStep2" :disabled="!validHoras">Continuar</v-btn>			
										</v-flex>
				
									</v-flex>

								</v-layout> 			
				        	</v-flex>        	
						</v-layout>
					</v-card>		
				</v-slide-y-transition>					
			</v-flex>

			<!-- 			Resumen paso 1 -->			
				<v-flex xs6>
					
				</v-flex>
	  		<v-flex  v-show="paso==2" xs6>	

	  		 	<v-btn flat color="transparent" style="padding:0px; margin:0"  @click.stop="paso--">
	  		 		<span class="blue--text headline">1. Ruta</span> <v-icon large class="px-2" color="turquoise">check_circle</v-icon>
	  		 	</v-btn>	  			
    		 	<!-- <span class="headline">1. Ruta<v-icon large class="px-2" color="turquoise">check_circle</v-icon></span> -->
    		 	<!-- <h3 style="margin-left: 30px">Ruta {{routeTextDescription}}</h3> -->
	  		</v-flex>

	  		<v-flex  v-show="paso==2" xs2>	
	  		 	<v-btn block flat color="transparent" style="padding:0px; margin:0"  @click.stop="paso--">
	  		 		<!-- <span style="text-transform: lowercase;" class="blue--text body-1">Editar</span> -->
	  		 	</v-btn>
	  		</v-flex>

	  		<v-flex xs8></v-flex>

	  		<v-flex xs12 mb-4 v-show="paso==2" v-if="journey.length > 0">
	  			<Ruta :journey="journey"></Ruta>
	  			<hr/>
	  		</v-flex>


			<!-- 			Paso dos (Definicion de precios) -->
			<v-flex xs12>
				<v-slide-y-transition>
					<v-card  v-show="paso==2" class="transparent" flat>

				   
			        		<v-flex xs12 mb-4>	
			        		 <span class="headline">2. Precios</span><br/>
			        		 	<span class="gris--text">Defina los precios de cada tramo de su ruta</span>			        		 	
			        		</v-flex>	
										
											<v-card flat class="turquoise px-5 py-3">
												<v-form v-model="validMoney" ref="formMoney" lazy-validation>	
													<v-layout row wrap
														v-for="(route, index) in routesList"
														:key="route._id"
													
														align-center justify-center
													>
															<v-flex xs2>
																<span class="subheading negrita white--text">{{route.lugar_origen.type == 'city' ? route.lugar_origen.name : route.lugar_origen.city}}</span><br/>
																<span class="caption white--text">Lugar: {{route.lugar_origen.name}}</span>
															</v-flex>	
															<v-flex xs1>
																<v-icon color="white">keyboard_arrow_right</v-icon>
															</v-flex>	
															<v-flex xs3>
																<span class="white--text subheading negrita">{{route.lugar_destino.type == 'city' ? route.lugar_destino.name : route.lugar_destino.city}}</span><br/>
																<span class="caption white--text">Lugar: {{route.lugar_destino.name}}</span>
															</v-flex>
									    
													    <v-flex xs12 sm12 md2>
															<v-text-field
																		@keypress="stripTheGarbage($event)" 
																		@blur="route.precio=formatDollars(route.precio)"
																		class ="mt-3"
																		solo
													          label="Precio"
													           prepend-inner-icon="attach_money"
													          v-model="route.precio"
													          :rules="[rules.required]"
													        ></v-text-field>
													    </v-flex>			
													    <v-flex xs12 sm12 md2>

													    </v-flex>													    									    
													</v-layout>
												</v-form>
											</v-card>	
				

			        	<v-flex xs12 sm12 md6 lg5 text-xs-left mt-3>
								<v-btn block large color="buscar white--text" @click.native="beforeStep3" :disabled="!validMoney">Continuar</v-btn>			
						</v-flex>
		      		</v-card>
		      		
			    </v-slide-y-transition>
			  </v-flex>
			</v-flex>

      		<!-- 			Paso 3 (Resumen) -->

      		<!-- 			Paso tres (Resumen) -->
<!-- 			<v-flex xs12 v-show="paso==3">
				<v-slide-y-transition>
					<v-card class="transparent" flat>
				        <v-layout row wrap>
				        	<v-flex xs12 mb-4 text-xs-center>	
			        		 	<span class="headline gris--text" v-if="stopsList.length > 0">Resumen ruta {{stopsList[0].lugar}} - {{stopsList[stopsList.length-1].lugar}}</span><br/>
			        		 
			        		</v-flex>	
				        </v-layout>
				    </v-card>
				</v-slide-y-transition>
			</v-flex> -->


	  		<v-flex xs6 v-show="paso==3">
	    		<!-- <span class="headline">1. Ruta<v-icon large class="px-2" color="turquoise">check_circle</v-icon></span><br/> -->
	  		 	<v-btn flat color="transparent" style="padding:0px; margin:0"  @click.stop="paso=paso-2">
	  		 		<span class="blue--text headline">1. Ruta</span> <v-icon large class="px-2" color="turquoise">check_circle</v-icon>
	  		 	</v-btn>	 	    		
		 		<!-- <h3 style="margin-left: 30px">Ruta {{routeTextDescription}}</h3> -->
	  		</v-flex>		

      		<v-flex xs2 mb-4 v-show="paso==3">	
	  		 	<v-btn block flat color="transparent" style="padding:0px; margin:0"  @click.stop="paso=paso-2">
	  		 		<!-- <span style="text-transform: lowercase;" class="blue--text body-1">Editar</span> -->
	  		 	</v-btn>
	  		</v-flex>
	  		<v-flex xs8 v-show="paso==3">
	  		</v-flex>

	  		<v-flex xs12 mb-4 v-show="paso==3" v-if="journey.length > 0">
	  			<Ruta :journey="journey"></Ruta>
	  		</v-flex>

	  		<v-flex xs6 mb-2 v-show="paso==3">
	    		 	<!-- <span class="headline">2. Precios<v-icon large class="px-2" color="turquoise">check_circle</v-icon></span><br/> -->
	  		 	<v-btn flat color="transparent" style="padding:0px; margin:0"  @click.stop="paso--">
	  		 		<span class="blue--text headline">2. Precios</span> <v-icon large class="px-2" color="turquoise">check_circle</v-icon>
	  		 	</v-btn>		    		 	
	  		</v-flex>		

      		<v-flex xs2 mb-2 v-show="paso==3">	
	  		 	<v-btn block flat color="transparent" style="padding:0px; margin:0"  @click.stop="paso--">
	  		 		<!-- <span style="text-transform: lowercase;" class="blue--text body-1">Editar</span> -->
	  		 	</v-btn>
	  		</v-flex>
	  		<v-flex xs8 v-show="paso==3">
	  		</v-flex>

  			<v-flex xs12 v-show="paso==3" xs5 mb-4>
				        	<v-flex xs12>

						  		 	<template>
									  	<v-data-table
										    :items="routesList"
										    item-key="_id"
										    class="elevation-1"
										    hide-actions
									  	>
										    <template slot="headers" slot-scope="props">
										      <tr>
										        <th>
										        	<strong>Ruta</strong>
										        	<v-icon small>directions_bus</v-icon>
										        </th>
										        <th><strong>Precio</strong><v-icon small>attach_money</v-icon></th>
										        <th><strong>Reservable</strong></th>
										<!--         <th><strong>Tipo</strong></th> -->
										      </tr>
										    </template>
										    <template slot="items" slot-scope="props">
										      <tr>
										        <td class="text-xs-center">{{ props.item.lugar_origen.city }} - {{props.item.lugar_destino.city}}</td>
										        <td class="text-xs-center">{{ props.item.precio }}</td>
										        <td class="text-xs-center">{{ props.item.isreservable == true ? 'Sí' : 'No'}}</td>
					<!-- 					        <td class="text-xs-center">{{ props.item.tipo }}</td> -->
										      </tr>
										    </template>
									  	</v-data-table>
									</template>

				        	</v-flex>
			        		<v-flex xs12 mb-4 mt-3>	
			        		 <span class="headline">3. Horarios</span><br/>
			        		 	<span class="gris--text">Defina los horarios de salida de sus unidades de transporte desde </span><span class="negrita">{{stopsList.length > 0 ? stopsList[0].name : ''}}</span><span></span>		        		 	
			        		</v-flex>

			
								<v-card color="sea" dark class="px-2 pt-5">
								<v-form v-model="validHorarios" ref="formHorarios" lazy-validation>		
								
										<v-layout row wrap ml-1
											v-for="(sched, index) in schedules"
											:key="sched._id"
										>
											<v-flex xs12 sm12 md3 lg3 class="px-3">
												<v-layout>
<!-- 													<v-checkbox
											            color="white"
											            hide-details
											            class="shrink mr-4"
											            :input-value="sched.selected"
											            @click="addSelection(sched)"
											        ></v-checkbox> -->
													<v-text-field
											          label="Hora Salida"
											          append-icon="timer"
											          type="time"
											          suffix="24h"
											          v-model="sched.hora_salida"
											           :rules="[rules.required]"
											        ></v-text-field>
											    </v-layout>
										    </v-flex>
											<v-flex xs12 sm12 md8 lg8 class="px-3">
												<v-layout>
													<v-select
														append-icon="date_range"
								          	label="Días disponibles"
								          	multiple
								          	@focus="updateListDays(sched)"
								          	v-model="sched.dias"
								          	:items="daysOfWeek"
								          	:rules="[rules.required_list]"
											     >
											     	
												    <v-list-tile
												      slot="prepend-item"
												      ripple
												      @click="toggleDays(sched)"
												    >
												      <v-list-tile-action>
												        <v-icon :color="sched.dias.length > 0 ? 'primary' : ''">{{ iconDays }}</v-icon>
												      </v-list-tile-action>
												      <v-list-tile-title>Todos los días</v-list-tile-title>
												    </v-list-tile>
												    <v-divider
												      slot="prepend-item"
												      class="mt-2"
												    ></v-divider>
												    <v-divider
												      slot="append-item"
												      class="mb-2"
												    ></v-divider>



											     </v-select>													
										    	</v-layout>
										  </v-flex>
<!-- 									    <v-flex xs12 sm12 md2 lg2 class="px-3">
									    	<v-layout>
												<v-select
							          	label="Tipo"
							          	persistent-hint
							          	v-model="sched.tipo"
							          	:items="transportTypes"
													autocomplete
													dense
													:search-input.sync="getVehicleTypes"
													 :rules="[rules.required_list]"
										     ></v-select>
										    </v-layout>
									    </v-flex> -->
									    <v-flex xs12 sm12 md1 lg1 style="padding: 10px 10px" text-xs-right>
									    	<v-btn icon class="mx-0" @click="deleteSchedule(sched)">
										    	<v-icon color="pink">delete</v-icon>
										  	</v-btn>
									    </v-flex>
								   </v-layout>


					    	<v-toolbar flat color="transparent" dense class="mt-4 pb-2">
<!-- 				    			<v-checkbox
								    color="white"
								    hide-details
								    class="shrink mr-4"
								    @click.native="toggleAllSchedules"
								    v-model="selectAllSched"
								></v-checkbox> -->
				    			<v-btn

				    				fab medium dark
					    		  @click.native="createNewSchedule"
							      color="white"
							      small
							      class="white--text"
							    >
							      <v-icon color="sea">add</v-icon>
							    </v-btn>
<!-- 					    		<v-btn
					    			small
					    		  :disabled="!selectedSchedules.length > 0"
					    		  @click.native="copyScheduleRows"
							      color="forest"
							      class="white--text"
							    >
							      Copiar Fila(s)
							      <v-icon right dark>content_copy</v-icon>
							    </v-btn> -->
							</v-toolbar>


							</v-form>
								</v-card>	
			        	<v-flex xs12 sm12 md6 lg5 text-xs-left mt-3>
									<v-btn block large color="buscar white--text" @click.native="beforeStep4" :disabled="!validHorarios">Continuar</v-btn>			
								</v-flex>


						</v-flex>



  			</v-flex>
  			<v-flex xs12>
  			
  			</v-flex>


	  		<v-flex xs6 v-show="paso==4">
	    		
	  		 	<v-btn flat color="transparent" style="padding:0px; margin:0"  @click.stop="paso=paso-3">
	  		 		<span class="blue--text headline">1. Ruta</span> <v-icon large class="px-2" color="turquoise">check_circle</v-icon>
	  		 	</v-btn>	    		
		 		<!-- <h3 style="margin-left: 30px">Ruta {{routeTextDescription}}</h3> -->
	  		</v-flex>		

      		<v-flex xs2 mb-4 v-show="paso==4">	
<!-- 	  		 	<v-btn block flat color="transparent" style="padding:0px; margin:0"  @click.stop="paso=paso-3">
	  		 		<span style="text-transform: lowercase;" class="blue--text body-1">Editar</span>
	  		 	</v-btn> -->
	  		</v-flex>
	  		<v-flex xs8 v-show="paso==4">
	  		</v-flex>

	  		<v-flex xs12 mb-4 v-show="paso==4" v-if="journey.length > 0">
	  			<Ruta :journey="journey"></Ruta>
	  		</v-flex>

	  		<v-flex xs6 mb-2 v-show="paso==4">
	    		
	  		 	<v-btn flat color="transparent" style="padding:0px; margin:0"  @click.stop="paso=paso-2">
	  		 		<span class="blue--text headline">1. Precio</span> <v-icon large class="px-2" color="turquoise">check_circle</v-icon>
	  		 	</v-btn>		    		 	
	  		</v-flex>		

      		<v-flex xs2 mb-2 v-show="paso==4">	
<!-- 	  		 	<v-btn block flat color="transparent" style="padding:0px; margin:0"  @click.stop="paso=paso-2">
	  		 		<span style="text-transform: lowercase;" class="blue--text body-1">Editar</span>
	  		 	</v-btn> -->
	  		</v-flex>
	  		<v-flex xs8 v-show="paso==4">
	  		</v-flex>

  			<v-flex xs12 v-show="paso==4" xs5 mb-4>
				        <v-layout row wrap>
				        	<v-flex xs12>

						  		 	<template>
									  	<v-data-table
										    :items="routesList"
										    item-key="_id"
										    class="elevation-1"
										    hide-actions
									  	>
										    <template slot="headers" slot-scope="props">
										      <tr>
										        <th>
										        	<strong>Ruta</strong>
										        	<v-icon small>directions_bus</v-icon>
										        </th>
										        <th><strong>Precio</strong><v-icon small>attach_money</v-icon></th>
										        <th><strong>Reservable</strong></th>
										<!--         <th><strong>Tipo</strong></th> -->
										      </tr>
										    </template>
										    <template slot="items" slot-scope="props">
										      <tr>
										        <td class="text-xs-center">{{ props.item.lugar_origen.city }} - {{props.item.lugar_destino.city}}</td>
										        <td class="text-xs-center">{{ props.item.precio }}</td>
										        <td class="text-xs-center">{{ props.item.isreservable == true ? 'Sí' : 'No'}}</td>
					<!-- 					        <td class="text-xs-center">{{ props.item.tipo }}</td> -->
										      </tr>
										    </template>
									  	</v-data-table>
									</template>

				        	</v-flex>
				        </v-layout>
				       </v-flex>	  		

	  		<v-flex xs6 v-show="paso==4">
	    	<!-- 	<span class="headline">3. Horarios<v-icon large class="px-2" color="turquoise">check_circle</v-icon></span><br/> -->
		 		<!-- <h3 style="margin-left: 30px">Ruta {{routeTextDescription}}</h3> -->
	  		 	<v-btn flat color="transparent" style="padding:0px; margin:0"  @click.stop="paso--">
	  		 		<span class="blue--text headline">3. Horarios</span> <v-icon large class="px-2" color="turquoise">check_circle</v-icon>
	  		 	</v-btn>	  			
	  		</v-flex>		
      		<v-flex xs2 mb-4 v-show="paso==4">	

	  		</v-flex>	  		

					<v-flex xs12 v-show="paso==4" xs5 mb-4>

						  		 	<template>
									  	<v-data-table
										    :items="schedules"
										    item-key="_id"
										    class="elevation-1"
										    hide-actions
									  	>
										    <template slot="headers" slot-scope="props">
										      <tr>
										        <th>
										        	<strong>Días Disponible</strong>
										        	<v-icon small>date_range</v-icon>
										        </th>
										        <th><strong>Hora Salida desde {{stopsList.length > 0 ? stopsList[0].city : ''}}</strong></th>
										        <th><strong>Hora Llegada a {{stopsList.length > 0 ? stopsList[stopsList.length-1].city : ''}}</strong></th>
										<!--         <th><strong>Tipo</strong></th> -->
										      </tr>
										    </template>
										    <template slot="items" slot-scope="props">
										      <tr>
										        <td class="text-xs-center">{{ daysToStr(props.item.dias) }}</td>
										        <td class="text-xs-center">{{ props.item.hora_salida }}</td>
										        <td class="text-xs-center">{{ calculateArriveTime(props.item.hora_salida)}}</td>
					<!-- 					        <td class="text-xs-center">{{ props.item.tipo }}</td> -->
										      </tr>
										    </template>
									  	</v-data-table>
									</template>

					</v-flex>

				</v-flex>
				<v-flex v-if="paso==4" xs12 sm12 md6 lg5 text-xs-left mt-3>
  				<v-btn large block color="buscar white--text" @click.native="saveNewRecord()">Guardar ruta {{stopsList[0].city}} - {{stopsList[stopsList.length-1].city}}</v-btn>
			</v-flex>

 			</v-layout>
		</v-container> 
	</div>
    <v-dialog v-model="dialog" max-width="290">
      <v-card>
        <v-card-title class="headline">Info</v-card-title>
        <v-card-text>Su nueva ruta ha sido guardada.</v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="fly" flat="flat" @click.native="dialog = false; $router.push('/admin/routes/list-routes')">Aceptar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>	
	</div>
</template>

<script>
require('../../../static/css/style.css')
import Menu from './Menu'
import { HTTP, MBOX_ACC_TOKEN } from '../../app.config';
import store from '../../store'
import { ContainerMixin, ElementMixin } from 'vue-slicksort';
import Ruta from './schedule/Path'
import NewPlace from './route/NewPlace'
import VueGoogleAutocomplete from 'vue-google-autocomplete'

import { _ } from 'underscore';
//import Places from 'vue-places'
var G = require('generatorics');
const math = require('mathjs')


const SortableList = {
  mixins: [ContainerMixin],
  template: `
  	<v-flex xs12 class="list">
      <slot />
    </v-flex>
  `,
};

const SortableItem = {
  mixins: [ElementMixin],
  props: ['item'],
  template: `
  	<v-layout row wrap class="list-item">
  		<v-flex xs1 pt-4>
		  	<a><v-icon @click="$emit('removeStop', item)">more_vert</v-icon></a>
	    </v-flex>
	  	<v-flex xs11>
	  	<span class="caption grey--text">{{index == 0 ? 'Lugar de Partida':'Parada'}}</span><br/>
	  	<span class="body-1 grey--text">{{item.type == 'city' ? item.name : item.city}}</span><br/>
	  	<small class="grey--text">{{index == 0 ? 'Lugar de salida: ':'Lugar de llegada: '}}</small><small class="grey--text">{{item.name}}</small>
	  	<hr style=" height: 0px; border: 0;  border-top: 1px solid rgba(0, 0, 0, 0.1); border-bottom: 1px solid rgba(255, 255, 255, 0.3);" class="ma-0 pa-0"></hr>
		</v-flex>
    </v-layout>
  `,
};

export default {
	name: 'create-route',
	components: {
		SortableItem,
    SortableList,
    Ruta,
    NewPlace,
    Menu,
  	VueGoogleAutocomplete,
  	//Places    	
	},
	data () {
    	return {
		    money: {
		        decimal: ',',
		        thousands: '.',
		        prefix: 'R$ ',
		        suffix: ' #',
		        precision: 2,
		        masked: false /* doesn't work with directive */
		      },    		
		      form: {
		        country: {
		          label: null,
		          data: {},
		        },
		      },    	
		      validMoney: true,
		      porcentaje: 10,
		      validHoras: true,
		      dialog: false,
    			dialogPlaces: false,
    			isLoading: false,
    			placesCompany: [],
    			address: '',
        	paso: 1,
        	horario: [],
        	searchDeparture: null,
        	depFilter: [],
        	departure: '',
        	searchDestination: null,
        	destFilter: [],
        	destination: '',
        	rules: {
          		required: (value) => !!value || 'Requerido',
          		required_list: (value) => value.length > 0 || 'Requerido',
          		minutes: (value) => value < 60 || 'Valor debe ser menor a 60'            

        	},
        	transportTypes: ["Estándar"],
        	lugarParada: null,
        	newStop: null,
        	stopsList: [],
        	timesRoutes: [],
        	validHorarios: true,
	      	mboxMap: null,
	      	stopsLayer: null,
	      	totalPasos: 3,
	      	routeTextDescription: null,
	      	duracionGeneral: 0,
	      	routesList: [],

	      	journey: [],
	      	placesList: [],
	      	selectedSchedules: [],
			    schedules: [],
			    selectAllSched: false,
			    defaultItem: {
					"_id": null,
					"selected": false,
					"trayecto": null,
					"hora_salida": null,
					"isreserva": false,
					"dias": [0, 1, 2, 3, 4, 5, 6, 7],
					"tipo": "Normal"
				},
				daysOfWeek: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'],
				iconDays: 'check_box_outline_blank',
	    }
    }, 
		filters: {

		},       
    computed: {  	

    },
    watch: {   	
    	searchDeparture(val) {
        	val && this.filterDeparture(val);
      	},
      	searchDestination(val) {
        	val && this.filterDestination(val);
      	}   
    },
    created() {

			//var geocoder = new google.maps.Geocoder;

    	L.mapbox.accessToken = MBOX_ACC_TOKEN;
    	this.initialize();
    },
    mounted() {
    	console.log( store.state.companyId)
    	//this.$refs.lugares.focus();
    	this.mboxMap = L.mapbox.map('map', 'mapbox.streets').setView([0, 0], 1);
      HTTP.get('company/places/'+localStorage.getItem('companyId'))
      .then(response => {
      	//console.log(response)
				this.placesList = response.data;
      })
      .catch(e => {
        console.log(e)
      }) 

     	//this.mboxMap.scrollWheelZoom.disable();
    },
    methods: {
			  minutesFormat(value) {
			  	const num =  ('0' + value).slice(-2);
			  	return num
			  },    	
	    	formatDollars(price) {
		      if (price != '') {
		        var num = price;
		        
		        num = Number(num);
		                
		        var countDecimals = function (value) {
		          if(Math.floor(value) === value) return 0;
		          return value.toString().split(".")[1].length || 0; 
		        }
		        
		        var decimal = countDecimals(num);
		        
		        if (decimal < 2) {
		          num = num.toFixed(2)
		        }
		        
		        if (decimal > 2) {
		          num = num.toFixed(decimal)
		        }
		        
		        if (parseInt(num) < 1) {
		          num = "." + String(num).split(".")[1];
		        }

		         return num;
		      }
		    },	
		    stripTheGarbage(e) {
		      if (e.keyCode < 48 && e.keyCode !== 46 || e.keyCode > 59) {
		        e.preventDefault()
		      }
		    },    	
    		updateListDays(sched){
    			this.iconDays = this.icon(sched);
    		},
	      icon (sched) {
	      	if (this.likesAllDays(sched)) return 'check_box'
	        if (this.likesSomeDays(sched)) return 'indeterminate_check_box'
	        return 'check_box_outline_blank'
	      },    	
	     likesAllDays(sched) {
     			return this.schedules[sched._id].dias.length === this.daysOfWeek.length
	      },
	      likesSomeDays(sched) {
	      	console.log(this.schedules[sched._id].dias.length)
	      	return this.schedules[sched._id].dias.length > 0 && !this.likesAllDays(sched)
	      },      	
	      toggleDays (sched) {
	      	console.log(sched)
	      	//this.schedules[sched._id].dias = this.daysOfWeek;
	      //	this.$nextTick(() => {
	          if (this.likesAllDays(sched)) {
	            this.schedules[sched._id].dias = []
	          } else {
	            this.schedules[sched._id].dias = this.daysOfWeek.slice()
	          }
	          this.iconDays = this.icon(sched);
	       // });
	  
	      },    	
    		beforeStep2(){
    			if (this.$refs.formHoras.validate()) {
						this.paso++; 
						this.getJourney();
					}
    		},  
    		beforeStep3(){
    			if (this.$refs.formMoney.validate()) {
						this.paso++; 
					}
    		},    		  	
    		beforeStep4(){
    			if (this.$refs.formHorarios.validate()) {
						this.paso++; 
					}
    		},    	

    		updatePlace(place){
    			this.dialogPlaces = false;
    			//console.log(place);
    			this.afterPlaceAdded(place);

    		},
    	  calculateTimeDeparture(){
					let paradas =  this.stopsList;
					let rutas = this.routesList;
					let tiempo_acumulado_salida = 0
					this.routesList.forEach(function (route){		
						let origenRuta = route.lugar_origen.value
						let destinoRuta = route.lugar_destino.value
						//calcular solo si no es la para inicial
						if(origenRuta !== paradas[0].value){
								let tramoActual = _.find(rutas, function(ruta){ 
									//econtrar solo el que tiene el origen de toda la ruta y el destino del origen que estamos buscando
									return ruta.lugar_origen.value == paradas[0].value && ruta.lugar_destino.value == origenRuta 
								});		
								tiempo_acumulado_salida = Number(tramoActual.duracion_horas)*60 + 
							  													Number(tramoActual.duracion_minutos) +  Number(tramoActual.tiempo_espera);  
								let horas = math.fix(tiempo_acumulado_salida / 60)
								let minutos = math.round(((tiempo_acumulado_salida / 60) - horas) * 60)
								route.tiempo_acumulado_salida = horas +":" +minutos			
						}else{
							route.tiempo_acumulado_salida = "00:00";
						}
					
					});    	  	

    	  },
				handeChangeTime(route){
					//console.log(this.routesList)
					let paradas =  this.stopsList;
					let listRutaCompleta = [];
					let rutas = this.routesList;
					let actualPlaceIndex = 0
					//AC
					this.routesList.forEach(function (route){		
	
						let origenRuta = route.lugar_origen.value
						let destinoRuta = route.lugar_destino.value
						//solo rutas que no son tramos secuenciales de la principal 
						//console.log(route.tramo_secuencial)
						if(!route.tramo_secuencial){		
							actualPlaceIndex = 0;
							for (let i=0; i <= paradas.length -1; i++){
								if(paradas[i].value == origenRuta){
									actualPlaceIndex = i;
									break;
								} 
								
							}
							let sumTime = 0;
							//Se encuentran los tramos de la ruta y se suma los tiempo
							//-*****************TODO: NO SUMAR LA ESPERA CUANDO YA ES DESTINO**************************//
							while(paradas[actualPlaceIndex].value != destinoRuta){
								let tramoActual = _.find(rutas, function(ruta){ 
									return ruta.lugar_origen.value == paradas[actualPlaceIndex].value && ruta.lugar_destino.value == paradas[actualPlaceIndex + 1].value 
								});
							  actualPlaceIndex = actualPlaceIndex + 1
							  sumTime = sumTime + Number(tramoActual.duracion_horas)*60 + 
							  										Number(tramoActual.duracion_minutos); 
							  
							  if(tramoActual.lugar_destino.value != destinoRuta){
							  	sumTime = sumTime + Number(tramoActual.tiempo_espera);  
							  }
								//console.log(tramoActual)
								//console.log(sumTime)

							}

							route.duracion_horas = math.fix(sumTime / 60)
							let parte_decimal = math.round(((sumTime / 60) - route.duracion_horas) * 60)
							route.duracion_minutos = parte_decimal
							route.duracion = route.duracion_horas +":" + route.duracion_minutos
						}
					});

					this.calculateTimeDeparture();

				},     	
    		handleChangePlace(lugar){
    			//console.log(lugar)
    			if(lugar){
	    			let parada = _.find(this.depFilter, parada =>{
	    				return parada.value == lugar;
	    			});
						let val = parada; 
						if(val.value){			
	            let addressParse  = { 
							  administrative: val.administrative,
							  city: val.city ? val.city : val.county,
							  country: val.country,
							  countryCode: val.countryCode,
							  county: val.county,
							  latlng: val.latlng,
							  name:  val.name,
							  suburb: val.suburb,
							  type: val.type,
							  value: val.value
	            }						

							this.addStop(addressParse) 
							this.lugarParada = ""
							this.depFilter = []

							//this.$refs.lugares.placesAutocomplete.setVal("");
							//this.$refs.lugares.placesAutocomplete.destroy()

						}
					}
    		},
    		afterPlaceAdded(lugar){
    					let val = lugar;
	            let addressParse  = { 
							  administrative: val.administrative,
							  city: val.city ? val.city : val.county,
							  country: val.country,
							  countryCode: val.countryCode,
							  county: val.county,
							  latlng: val.latlng,
							  name:  val.name,
							  suburb: val.suburb,
							  type: val.type,
							  value: val.value
							 }
							this.addStop(addressParse) 
							this.lugarParada = ""
							this.depFilter = []
    		},    		
    		handleSuggestionsPlaces(e){
			   	//markers.forEach(removeMarker);
			    //markers = [];
					console.log(e)
			    if (e.suggestions.length === 0) {
			      //map.setView(new L.LatLng(0, 0), 1);
			      return;
			    }

			    //e.suggestions.forEach(addMarker);
			    //findBestZoom();    			
			    console.log(e)

    		},
			  clear: function () {
			    //this.$refs.address.clear()
			    console.log(clear)
			  },    	
			  //google
        getAddressData: function (addressData, placeResultData, id) {
            this.address = addressData;
            let addressParse  = { 
            	country: addressData.country,
            	coordenates: {latitud:addressData.latitude, longitud: addressData.longitude},
            	label: addressData.locality + ", " +  addressData.administrative_area_level_1,
            	tipo_lugar: 'Ciudad',
            	lugar: addressData.locality
            }
            this.addStop(addressParse)
		    		//this.$refs.address.focus();
						//this.$refs.address.blur();
		    		this.$refs.address.clear();     
		    		//this.$refs.address.update("loja");  
		    		//this.address = ''     


        },    	
        //antigua busqueda
      	filterDeparture(place) {
						var lugares = this.placesList;
		        var results = place ? lugares.filter(this.createFilter(place)) : lugares;		
		        this.depFilter = results;

      	},   
      	queryPlaces(place) {
      		//const country = 'Ecuador';
      		//return HTTP.get('places/filter/' + place + '/' + country);
      		//return HTTP.get('/lomodeboa/company/places/'+localStorage.getItem('companyId'));


      	},
				createFilter(queryString) {
					return (lugar) => {
				  		return (lugar.value.toLowerCase().indexOf(queryString.toLowerCase()) > -1);
					};
				},	      	
      	addStop(stop) {
      		let value = stop;// && this.newStop.trim();
					if (!value) return;
					this.stopsList.push(stop);
		    	let stp = this.updateRoutes();
		    	//console.log(this.stopsList)

      	},
      	updateLocationToMap() {
      		
      		if(this.stopsLayer) this.stopsLayer.clearLayers();

      		let geojson = [];
      		let lastPoint = null;

      		if(this.stopsList.length > 0){
      			_.each(this.stopsList, (stop) => {
      				let point = {
					    type: 'Feature',
					    geometry: {
					      type: 'Point',
					      coordinates: [stop.latlng.lng, stop.latlng.lat]
					    },
					    properties: {
					      'marker-color': '#fd9426',
					      'marker-size': 'small',
					      'marker-symbol': 'bus'
				    	}
				    };
				    geojson.push(point);
				    if(lastPoint && this.stopsList.length > 1) {
				    	let route = {
						    type: 'Feature',
						    geometry: {
						    	type: 'LineString',
						      	coordinates: [
						      		[lastPoint.latlng.lng, lastPoint.latlng.lat],
				      				[stop.latlng.lng, stop.latlng.lat]
						      	]
						    },
						    properties: {
						        "stroke": "#fd9426",
						        "stroke-opacity": 1,
						        "stroke-width": 3
						    }             
						}
						geojson.push(route);

				    }
				    lastPoint = stop;

      			});

      			this.stopsLayer = L.mapbox.featureLayer().setGeoJSON(geojson).addTo(this.mboxMap);

      			let coords = [
      				[this.stopsList[0].latlng.lng, this.stopsList[0].latlng.lat],
      				[lastPoint.latlng.lng, lastPoint.latlng.lat]
  				]

	      		let bounds = coords.reduce(function(bounds, coord) {
	      			return bounds.extend(coord);
		        }, new mapboxgl.LngLatBounds(coords[0], coords[1]));

			   	this.mboxMap.fitBounds([
			   		[ bounds._ne ], [ bounds._sw ]
			   	]);
	            this.mboxMap.setZoom(this.mboxMap.getZoom());

      			
				// this.stopsLayer = L.mapbox.featureLayer().setGeoJSON(geojson).addTo(this.mboxMap);
				// const bounds = L.latLngBounds([geojson[0].geometry.coordinates]);
				// this.mboxMap.fitBounds(bounds);
				// console.log(bounds);
				// this.mboxMap.flyTo({center: geojson[0].geometry.coordinates});

					}else{
						this.mboxMap = this.mboxMap.setView([0, 0], 1);
					}
      	},
      	removeStop(stop) {
      		this.stopsList.splice(this.stopsList.indexOf(stop), 1);
      		this.updateRoutes();
      		
      	},
      	generateRoutesCrash() {
      		console.log(this.stopsList)
      		if(this.stopsList.length > 1) {

      			console.log(this.stopsList)

      		

      			this.routesList = [];
      			console.log("generating route")
      			
      			for(let i = 0; i < this.stopsList.length -1; i++) {
      				console.log("dsdadsa"+i)
      				const origin = this.stopsList[i]
      				const dest = this.stopsList[i+1]
      				let tramo_secuencial = true
      				let route = {
      					_id: i,
      					lugar_origen: origin,
      					lugar_destino: dest,
      					tramo: origin.city + ' - ' + dest.city,
      					tramo_corto: origin.name + ' - ' + dest.name,
      					tramo_extendido: origin.value + ' - ' + dest.value,
      					hora_salida: "00:00",
      					duracion_horas: 0,
      					duracion_minutos: 0,
      					tiempo_espera: "00:00",
      					duracion: null,
      					tiempo_acumulado_salida: 0,
      					precio: 0,
      					dias: null,
      					tipo: null,
      					isreservable: true,
      					tramo_secuencial: tramo_secuencial,
      				}
      				this.routesList.push(route);

      			}

      		}

      	},
      	generateRoutes() {
      		if(this.stopsList.length != 0) {
      			const indexes = _.map(this.stopsList, (place, i) => {return i});

      			this.routesList = [];

      			const cmb = G.combination(indexes, 2);
      			let i = 0;
      			let j = 0;
      			let valdestino = null;
      			let valorigen = null;
      			let tramo_secuencial = false
      			let master_path = false
      			console.log("generating route")
      			for(let pair of cmb) {
      				console.log("j is" + j)
      				const origin = this.stopsList[pair[0]]
      				const dest = this.stopsList[pair[1]]
      				tramo_secuencial = true
      				//console.log(this.routesList)
      				if(this.routesList.length > 0){
      					valdestino = this.routesList[j].lugar_destino.value;
      					valorigen = origin.value;      					
      					if(valdestino == valorigen){
      						tramo_secuencial = true;
      						j = j+1;
      					}
      					else {
      						tramo_secuencial = false;
      					}
	      			}
	      			//TODO: DETERMINANDO EL PAHT MASTER
	      			//console.log("origen" + origin.value);
	      			//console.log("stoporigen" + this.stopsList[0].value);   

	      			if(origin.value == this.stopsList[0].value &&  dest.value == this.stopsList[this.stopsList.length-1].value)
	      				master_path = true
	      			else master_path = false	      				
    					   				

      				//console.log("Es master path" + master_path)
      				let route = {
      					_id: i++,
      					lugar_origen: origin,
      					lugar_destino: dest,
      					tramo: origin.city + ' - ' + dest.city,
      					tramo_corto: origin.name + ' - ' + dest.name,
      					tramo_extendido: origin.value + ' - ' + dest.value,
      					hora_salida: null,
      					duracion_horas: null,
      					duracion_minutos: null,
      					duracion: null,
      					precio: null,
      					dias: null,
      					tipo: null,
      					isreservable: true,
      					tiempo_espera: "0",
      					tramo_secuencial: tramo_secuencial,
      					master_path: master_path
      				}
      				this.routesList.push(route);
      			}
      			console.log(this.routesList)

      		}

      	},      	
      	updateRoutes(event) {
      		this.routeTextDescription = _.reduce(_.map(this.stopsList, (stop) => {return stop.type == 'city' ? stop.name : stop.city}), 
		    	(memory, stop, index) => {
		    	return memory + (index < this.stopsList.length ? ' -> ':'') + stop ;
		    });

      		this.updateLocationToMap();
      		this.generateRoutes();
      	},
      	getJourney() {
      		const stopPairs = _.zip(this.stopsList, _.rest(this.stopsList));
      		let durationMemo = "00:00";
  			this.journey = _.map(stopPairs, (pair) => {
  				//console.log(pair)
  				if(pair[1]) { // si existe una par al menos
	  				const route = _.find(this.routesList, (route) => {
	  					return route.lugar_origen.value == pair[0].value && route.lugar_destino.value == pair[1].value; // retorna la ruta que coicide con los pares
	  				});

	  				
						route.duracion = route.duracion_horas + ':' + route.duracion_minutos;
	  				durationMemo = this.sumOfTimes(durationMemo, route.duracion); 
	  				//console.log("durationMemo:" + durationMemo );
	  				
	  				console.log("ruta")
	  				console.log(route)
	  				//console.log(pair)
	  				return {
	  					pair: pair,
	  					duracion: route.duracion_horas + ':' + route.duracion_minutos,
	  					precio: route.precio,
	  					cumTime: durationMemo,
	  					tiempo_espera: route.tiempo_espera
	  				};
	  			} else {
	  				return {
	  					pair: pair,
	  					duracion: null,
	  					precio: null
	  				}

	  			}

  			});
      	},
      	// table
      	initialize() {
      		this.createNewSchedule();
      		// this.schedules.push(this.defaultItem);
      	},
      	addSelection(sched) {
      		console.log(sched)
      		sched.selected = !sched.selected;
      		if(sched.selected) {
      			this.selectedSchedules.push(_.clone(sched));	
      		} else {
      			this.selectedSchedules = _.filter(this.selectedSchedules, (item) => { return item._id != sched._id});
      		}
      		
      		
      	},
      	toggleAllSchedules() {
      		if (this.selectedSchedules.length) {
      			_.each(this.schedules, (item) =>{ item.selected = false; });
      			this.selectedSchedules = [];
        	} else {
        		_.each(this.schedules, (item) =>{ item.selected = true; });
        		this.selectedSchedules = _.map(this.schedules.slice(), (item) => { return _.clone(item) });
        	}

      	},
      	createNewSchedule() {
      		this.schedules.push({
				"_id": this.schedules.length,
				"selected": false,
				"trayecto": null,
				"trayecto_corto": null,
				"trayecto_extendido": null,
				"hora_salida": null,
				"isreserva": false,
				"dias": [],
				"tipo": "Normal",
				"horarios": []
			});
      	},
      	copyScheduleRows() {
      		this.selectAllSched = false;
      		_.each(this.selectedSchedules, (item) => {
      			item._id = this.schedules.length;
      			this.schedules.push(item);	
      		});
      		this.cleanSelection();
      		
      	},
      	cleanSelection() {
      		this.selectedSchedules = [];
      		_.each(this.schedules, (item) =>{ item.selected = false; });
      	},
      	deleteSchedule(schedule) {
      		let schedList = _.filter(this.schedules, (item) => {return item._id != schedule._id});
      		this.schedules = _.map(schedList, (item, index) => {
      			item._id = index;
      			return item;
      		});
      		this.cleanSelection();
      	},
      	getVehicleTypes() {
      		const types = HTTP.get('config/vehicle/types');
      		// console.log(types);
      		return types;
      	},
      	daysToStr(days) {
      		return _.reduce(days, (memo, item) => {
      			return memo + ', ' + item;
      		});

      	},
      	sumOfTimes(t1, t2) {
	      		let times = [0, 0];
	      		let time_split1 = (t1 || '').split(':');
		  			let time_split2 = (t2 || '').split(':');
		  			time_split1[0] = isNaN(parseInt(time_split1[0])) ? 0:parseInt(time_split1[0]);
		  			time_split1[1] = isNaN(parseInt(time_split1[1])) ? 0:parseInt(time_split1[1]);

		  			time_split2[0] = isNaN(parseInt(time_split2[0])) ? 0:parseInt(time_split2[0]);
		  			time_split2[1] = isNaN(parseInt(time_split2[1])) ? 0:parseInt(time_split2[1]);

		  			times[0] = time_split1[0] + time_split2[0];
		  			times[1] = time_split1[1] + time_split2[1];

		  			if (times[1] >= 60) {
							const hours = (times[1] / 60) << 0;
							console.log("hours"+hours);
							times[0] += hours;
							times[1] -= 60 * hours;
						}
						if(times[0] >= 24){
							let tmp = this.simplificarDays(times[0]);
							console.log("tmp" + tmp)
							times[0] =  tmp;
							//times[1] -= 60 * hours;
						}
						console.log(times)
						return ('0' + times[0]).slice(-2) + ':' + ('0' + times[1]).slice(-2);		      	

      	},
      	simplificarDays(t){
					let dias = math.fix(t / 24)
					return t - dias * 24;

      	},
				calculateArriveTime(t1){
					//console.log("tiempo 1 "+t1)
					//console.log(this.routesList);
					if(this.routesList.length > 0 && t1){
						const ruta = _.find(this.routesList, (route) => { return route.master_path});
						console.log("duraion ruta" +ruta.duracion)
						const t2 = ruta.duracion;
						return this.sumOfTimes(t1, t2)					
					}

				},     	
      	updateTimeDeparture(departureTime){
      		const listaRutas = this.routesList;
      		const addTimes = this.sumOfTimes;
      		return new Promise(function(resolve, reject) {
	      		const routesUpdated = [];
	      		let nums = []
	      		for(let i=0; i < listaRutas.length; i++){
	      			let hora = addTimes(departureTime, listaRutas[i].tiempo_acumulado_salida);
	      			let actualRoute = {	
	      													dias: listaRutas[i].dias,
	      													duracion: listaRutas[i].duration,
	      													hora_salida: hora,
	      													isreservable: listaRutas[i].isreservable,
	      													lugar_destino: listaRutas[i].lugar_destino,
	      													lugar_origen: listaRutas[i].lugar_origen,
	      													precio: listaRutas[i].precio,
	      												};
	      			routesUpdated.push(actualRoute);
	      		 	//nums.push(actualRoute.hora_salida);
	      		  if(i==listaRutas.length-1){	      		  	
	      				resolve(routesUpdated)  
	      		  }
	      		}    
		
	      	});
      	},
      	createSchedule(){
      		const listaRutas = this.routesList;
	      	var horarios = [];
	      	for(let i=0; i< this.schedules.length; i++){
	      		console.log(i)
	      		this.updateTimeDeparture(this.schedules[i].hora_salida).then(function(routesUpdated){
		   				console.log(routesUpdated)
	      			this.schedules[i].horarios.push(routesUpdated);
	      		});
	      		//break;
	      	}
	      	console.log(this.schedules)

      	},
      	saveNewRecord() {
      		const journeyStr = _.reduce(this.stopsList, (memo, item, idx) => {return memo +  (idx > 0 ?' - ':'') + item.value}, '');
      		const journeyCitiesStr = _.reduce(this.stopsList, (memo, item, idx) => {return memo +  (idx > 0 ?' - ':'') + item.city}, '');
      		const journeyShortStr = _.reduce(this.stopsList, (memo, item, idx) => {return memo +  (idx > 0 ?' - ':'') + item.name}, '');
      		const newRecord = _.map(this.schedules, (sched, idx) => {
      			sched.trayecto = journeyCitiesStr;
      			sched.trayecto_extendido = journeyStr;
      			sched.trayecto_corto = journeyShortStr;
      			let scheduleRoutes = _.map(this.routesList, (route, idx) => {
      					//i = i+1;
      					//console.log("-------------"+i)
		    				//const destId = route.lugar_destino._id;
		    				/*
		    				let stop = undefined;
		  					let stops = this.journey;
		  						while(stops.length > 0) {
		  						// console.log(stops);
		  						if(stops[0].pair[0]._id == route.lugar_origen._id) {
		  							break;
		  						} else {
		  							stop = stops[0];
		  							stops = _.rest(stops);
		  						}
		  					}*/

		    				if((_.contains(sched.dias, "Todos los días"))){
		    					route.dias = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo']
		    				}else{
		    					route.dias = sched.dias;
		    				}
		    				
		    				let duration = route.tiempo_acumulado_salida;
		    				route.tipo = sched.tipo;
		    				route.id = idx;
		    				let hrs = this.sumOfTimes(sched.hora_salida, duration)

			    			let actualRoute = {	
			    													id: route.id,
			    													dias: route.dias,
			    													duracion: route.duration,
			    													duracion_horas: route.duracion_horas,
			    													duracion_minutos: route.duracion_minutos,
			    													hora_salida: hrs,
			    													isreservable: route.isreservable,
			    													lugar_destino: route.lugar_destino,
			    													lugar_origen: route.lugar_origen,
			    													precio: route.precio,
			    													tiempo_acumulado_salida: route.tiempo_acumulado_salida,
			    													tiempo_espera: route.tiempo_espera,
			    													tipo: route.tipo,
			    													tramo: route.tramo,
			    													tramo_corto: route.tramo_corto,
			    													tramo_extendido: route.tramo_extendido,
			    													tramo_secuencial: route.tramo_secuencial,
			    													master_path: route.master_path
			    												};
		    				return actualRoute;     
		
      			});
      			sched.horarios = scheduleRoutes;
      			sched.trayecto = journeyCitiesStr;
      			sched.trayecto_corto = journeyShortStr;
      			sched.trayecto_extendido = journeyStr;
      			sched.isreserva = false;
      			return _.omit(sched, 'selected', 'dias');

      		});

      		HTTP.post('routes/new', {
      			userId: store.state.userId, 
      			companyId: store.state.companyId,
      			data: newRecord
      		}).then((res) => {
      				console.log(res);
      				if(res.status==200){
      					this.dialog = true	
      				}
      			})
      			.catch((err) => {
      				console.log(err);
      			});
      	}
    }
};

</script>

<style>
	.stops-list-header {
		background: #fff;
		/*margin: 30px 0 40px 0;*/
		position: relative;
		/*box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.2), 0 25px 50px 0 rgba(0, 0, 0, 0.1);*/
	}
	.stops-list-header input::-webkit-input-placeholder {
		font-style: italic;
		font-weight: 300;
		color: #e6e6e6;
	}

	.stops-list-header input::-moz-placeholder {
		font-style: italic;
		font-weight: 300;
		color: #e6e6e6;
	}

	.stops-list-header input::input-placeholder {
		font-style: italic;
		font-weight: 300;
		color: #e6e6e6;
	}

	.stops-list-header h1 {
		position: absolute;
		top: -155px;
		width: 100%;
		font-size: 100px;
		font-weight: 100;
		text-align: center;
		color: rgba(175, 47, 47, 0.15);
		-webkit-text-rendering: optimizeLegibility;
		-moz-text-rendering: optimizeLegibility;
		text-rendering: optimizeLegibility;
	}

	.new-stop {
		background-color: transparent;
		position: relative;
		margin: 0;
		width: 100%;
		font-size: 18px;
		font-family: inherit;
		font-weight: inherit;
		line-height: 1.4em;
		border: 0;
		color: inherit;
		padding: 6px;
/*		border: 1px solid #999;
		box-shadow: inset 0 -1px 5px 0 rgba(0, 0, 0, 0.2);
		box-sizing: border-box;*/
		-webkit-font-smoothing: antialiased;
		-moz-osx-font-smoothing: grayscale;
	}

	.new-stop {
		padding: 10px 16px 0px 16px;
		border: none;
/*		background: rgba(0, 0, 0, 0.003);
		box-shadow: inset 0 -2px 1px rgba(0,0,0,0.03);*/
	}

	.main {
		position: relative;
		z-index: 2;
		border-top: 1px solid #e6e6e6;
	}

	label[for='toggle-all'] {
		display: none;
	}

	.toggle-all {
		position: absolute;
		top: -55px;
		left: -12px;
		width: 60px;
		height: 34px;
		text-align: center;
		border: none; /* Mobile Safari */
	}

	.toggle-all:before {
		content: '❯';
		font-size: 22px;
		color: #e6e6e6;
		padding: 10px 27px 10px 27px;
	}

	.toggle-all:checked:before {
		color: #737373;
	}

	.stops-list {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.stops-list li {
		position: relative;
		font-size: 24px;
		border-bottom: 1px solid #ededed;
	}

	.stops-list li:last-child {
		border-bottom: none;
	}

/*
	.stops-list li.editing {
		border-bottom: none;
		padding: 0;
	}

	.stops-list li.editing .edit {
		display: block;
		width: 506px;
		padding: 12px 16px;
		margin: 0 0 0 43px;
	}*/

	.stops-list li.editing .view {
		display: none;
	}

	.stops-list li .toggle {
		text-align: center;
		width: 40px;
		/* auto, since non-WebKit browsers doesn't support input styling */
		height: auto;
		position: absolute;
		top: 0;
		bottom: 0;
		margin: auto 0;
		border: none; /* Mobile Safari */
		-webkit-appearance: none;
		appearance: none;
	}

	.stops-list li .toggle:after {
		content: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="-10 -18 100 135"><circle cx="50" cy="50" r="50" fill="none" stroke="#ededed" stroke-width="3"/></svg>');
	}

	.stops-list li .toggle:checked:after {
		content: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="-10 -18 100 135"><circle cx="50" cy="50" r="50" fill="none" stroke="#bddad5" stroke-width="3"/><path fill="#5dc2af" d="M72 25L42 71 27 56l-4 4 20 20 34-52z"/></svg>');
	}

	.stops-list li label {
		word-break: break-all;
		padding: 15px 60px 15px 15px;
		margin-left: 45px;
		display: block;
		line-height: 1.2;
		transition: color 0.4s;
	}

/*	.stops-list li.completed label {
		color: #d9d9d9;
		text-decoration: line-through;
	}*/

	.stops-list li .destroy {
		display: none;
		position: absolute;
		top: 0;
		right: 10px;
		bottom: 0;
		width: 40px;
		height: 40px;
		margin: auto 0;
		font-size: 30px;
		color: #cc9a9a;
		margin-bottom: 11px;
		transition: color 0.2s ease-out;
	}

	.stops-list li .destroy:hover {
		color: #af5b5e;
	}

	.stops-list li .destroy:after {
		content: '×';
	}

	.stops-list li:hover .destroy {
		display: block;
	}

	.stops-list li .edit {
		display: none;
	}

	.stops-list li.editing:last-child {
		margin-bottom: -1px;
	}

	/*
	Hack to remove background from Mobile Safari.
	Can't use it globally since it destroys checkboxes in Firefox
	*/
	@media screen and (-webkit-min-device-pixel-ratio:0) {
		.toggle-all,
		.stops-list li .toggle {
			background: none;
		}

		.stops-list li .toggle {
			height: 40px;
		}

		.toggle-all {
			-webkit-transform: rotate(90deg);
			transform: rotate(90deg);
			-webkit-appearance: none;
			appearance: none;
		}
	}


	[v-cloak] { display: none; }


	.section-gray-dark{
		background-color : #f8f8f8;
		background-image : linear-gradient(#fff, #f7f7f7);
		border : 1px solid #d3d3d3;
		box-shadow: 0 -85px 50px rgba(0,0,0,0.025);		
	}

	#map {
	  width: 100% !important;
	  /*height: 100vh;*/
	  height: 350px ! important;
	}
	 .negrita{
	 	font-weight: bold;
	 }	
	.caja-rutas{
	 	border-style: solid;
	 	border-width: 1px;
	 	border-color: rgba(0,0,0,.2) ! important;
	 	border-radius: 3px;
	 	box-shadow: inset 0 0 5px rgba(27,31,35,0.05);
	}		
	.subhead{
		padding-bottom: 16px;
		border-bottom: 1px #e1e4e8 solid;
	} 
	hr{
    display: block;
    height: 1px;
    border: 0;
    border-top: 1px solid #e1e4e8;
    margin: 1em 0;
    padding: 0;
    margin-top: 18px 
	}
	.tactile-searchbox-input{
		height: 24px !important;
		line-height: 24px;
		vertical-align:top;

	}
	.widget-directions-input-underline{
		position:absolute;
		z-index:2;
		bottom: -1px;
		height:5px;
		border:none;
		border-bottom: 2px solid #431195;
		left:30px;
		right: 30px;
	}
	/*
	.place::placeholder 
	    color: red;
	    opacity: 1;
	}	
	.ap-input{
		border-top: none;
		border-left: none;
		border-right: none;
		font-size: 16px ! important;
		border-width: 1.5px; 
		border-bottom-style: solid;
		border-color: #431195;
		padding: 0px;
		border-radius:0px !important;		
	}

	.ap-input::-webkit-input-placeholder {
		font-weight: 400 ! important;
		font-size: 16px ! important;
		font-style: normal ! important;
		color: grey ! important;
	}


	.ap-input-icon{
		right: 8px;
	}
*/
</style>