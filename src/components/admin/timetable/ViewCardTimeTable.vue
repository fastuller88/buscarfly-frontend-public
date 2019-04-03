<template>
	<div id="viewCardTemplate">
			<v-layout
        justify-center
        align-center
        row
        wrap
        mt-1
			 >
				<v-flex xs10 mb-1 @click="edit(link)">
					<router-link v-if="data.active" :to="link" class="headline link">
					 {{data.name}}
					</router-link>
					<span v-else class="headline">{{data.name}}</span>
<!--

					<span class="headline negro--text">{{data.name}}</span> -->
					<!-- <code class="ml-3">{{data.active == true ? 'activo' : 'desactivo'}}</code><br/> -->
				</v-flex>
				<v-flex text-xs-right v-if="data.active">
	       	<v-btn  class='pa-0 ma-0' small icon @click.native="isVisibleDetalles = !isVisibleDetalles">
	         		<v-icon color="negro">{{ isVisibleDetalles ?  'keyboard_arrow_up' : 'keyboard_arrow_down'  }}</v-icon>
	       	</v-btn>
				</v-flex>
				<v-flex text-xs-right  v-else>
		       	<v-btn v-if="$can('update', 'timetables')" class="button-secondary" @click.native="archive">
		         		<v-icon small color="negro" class="mr-1">unarchive</v-icon><span class="negro--text">Desarchivar</span>
		       	</v-btn>				
				</v-flex>				
				<v-flex xs12 mt-0  @click="edit(link)">
			      <span  class="counter-tramos">{{data.total}}</span>
 						<span class="mr-3 highlighted gris--text">Horarios en total</span>
				</v-flex>
				<v-layout
        justify-center
        align-center
        row
        wrap
        pa-0
        ma-0
				v-if="isVisibleDetalles">
				<v-flex xs12 mt-4 >
						<v-card flat class="pa-5 card-resultado" color="greygit">
										<v-flex xs12 text-xs-left>
											<span class="subheading gris--text">Horarios de hoy</span>
										</v-flex>
									  <v-data-table
									    :headers="headersSub"
									    :items="data.tours"
									    hide-actions
									    class="card-resultado"
									    item-key="name"
									  >
								    <template slot="no-data">
								      <v-layout
								        my-3
								        justify-center
								        align-center
								        row wrap
								        class="box-no-result"

								      >
													<v-flex xs6 text-xs-center>
														<span class="title gris--text">Ningún recorrido para el día de hoy</span>
													</v-flex>
								      </v-layout>
								    </template>
									    <template slot="items" slot-scope="props">
									      <tr @click="props.expanded = !props.expanded">
									      	<td>{{props.item.shortdate}}</td>
									      	<td>{{props.item.departure}}</td>
									        <td>
									        	<span text-color="white">{{props.item.route.name}}</span>
									        </td>
									        <td>{{props.item.prices.name}}</td>
													<td>{{props.item.lead}} min</td>
									        <td class="text-xs-left">{{ props.item.overbooking == false ? 'No' : 'Sí'}}</td>
									      </tr>
									    </template>
									  </v-data-table>
				      </v-card>

				</v-flex>
			<v-flex xs12 text-xs-right  v-if="data.active">
	       	<v-btn v-if="$can('update', 'timetables')" class="button-secondary"  @click.native="edit(link)">
	         		<v-icon small color="negro" class="mr-1">edit</v-icon ><span class="negro--text">Editar</span>
	       	</v-btn>
	       	<v-btn v-if="$can('update', 'timetables') && data.total>0" class="button-secondary"@click.native="archive">
	         		<v-icon small color="negro" class="mr-1">archive</v-icon><span class="negro--text">Archivar</span>
	       	</v-btn>
	       	<v-btn v-if="$can('delete', 'timetables') && data.total==0" class="button-destruction"  @click.native="eliminar">
	         		<v-icon small class="mr-1">delete</v-icon><span>ELiminar</span>
	       	</v-btn>
			</v-flex>
			</v-layout>

				<v-flex xs12 mt-2 pa-0 >
					<v-divider></v-divider>
				</v-flex>
			</v-layout>
</div>
</template>

<script>
  require('../../../../static/css/style.css');
	import { HTTP, MBOX_ACC_TOKEN } from '../../../app.config';
	import store from '../../../store'

  var _ = require('lodash');
	export default {
		name: 'view-card-template',
		components: {

		},
		props: ['data'],
		data () {
	    	return {
	    		COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
	    		dialog:false,
	    		isVisibleDetalles: false,
	        headersSub: [
	          {
	            text: 'Fecha salida',
	            align: 'left',
	            sortable: true,
	            value: 'shortdate'
	          },
	          {
	            text: 'Hora salida',
	            align: 'left',
	            sortable: true,
	            value: 'departure'
	          },
	          { text: 'Ruta', value: 'name', align: 'left', sortable: true },
	          { text: 'Precio', value: 'prices.name', align: 'left', sortable: true },
	          { text: 'Anticipación', value: 'lead', align: 'left',  sortable: false  },
	          { text: 'Overbooking', value: 'overbooking', align: 'left',  sortable: false  }
	        ],
	    	}
	  },
	  computed: {
	  	link: function () {
	  		return this.COMPANY_DOMAIN+'/admin/timetable/' + this.data._id+'/edit'
	  	}
	  },
    methods: {
    	archive(){
				this.$emit("archive", this.data);    		
    	},
    	eliminar(){
				this.$emit("delete", this.data);
    	},
    	edit(link){
    		this.$router.push(link);
    	}

    },


	  created(){

	  }
	};
</script>

<style scoped>
.box-day-week-active{
	width: 14px;
	height: 14px;
  margin-right:2px;
  background: #239a3b;
  /*background: #79589F;*/
}
.box-day-week-inactive{
	width: 14px;
	height: 14px;
  margin-right:2px;
  background: #ebedf0
}
.very-small{
	font-size:10px;
	fill: #767676;
	margin-right: 13px
}
</style>