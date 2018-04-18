<template>
    <v-content>
      <v-container fluid fill-height>
        <v-layout align-center justify-center>
          <v-flex xs12 sm8 md4 class="text-xs-center">
            <v-card class="elevation-24 pa-4" style="margin-top:-95px">
			        <v-layout align-center justify-center>
			        	<v-flex xs2  class="text-xs-left">
			        		<v-icon color="gray" size="90px">access_time</v-icon>
			        	</v-flex>
			        	<v-flex xs10 ml-2 class="text-xs-center px-5">
			        			<span class="headline grey--text">El tiempo de espera a terminado</span><br/>
			        			<v-btn  large @click="$router.replace('/')"  block color="buscar white--text mt-3">Volver a buscar</v-btn>
			        	</v-flex>			        	
			        </v-layout>              	
            </v-card>
          </v-flex>
        </v-layout>
      </v-container>
    </v-content>
</template>