<template>
	<div>
		<v-card flat class="font-weight-thin">
			<v-layout row wrap px-2>
				<v-flex xs1>
					<span >{{data.status == 'paid' ? 'Imprimir' : ''}}</span>
				</v-flex>
				<v-flex xs3 text-xs-center>
					<span>{{convertDate(data.date_created)}}</span>
				</v-flex>
				<v-flex xs1 text-xs-center>
					<span>{{data.number}}</span>
				</v-flex>
				<v-flex xs2>
					<span>{{data.name}}</span>
				</v-flex>
				<v-flex xs1>
					<span :class="getColorStatus(data.status)">{{getStatus(data.status)}}</span>
				</v-flex>
				<v-flex xs2>
					<span>{{getName()}}</span>
				</v-flex>
				<v-flex xs2>
					<span>{{}}</span>
				</v-flex>
<!-- 				<v-flex xs1>
					<span>{{getType()}}</span>
				</v-flex> -->
<!-- 				<v-flex xs1>
					<span>{{getValue()}}</span>
				</v-flex> -->
				<v-flex xs12>
					<v-divider></v-divider>
				</v-flex>
			</v-layout>
		</v-card>
	</div>
</template>
<script>
	import moment from 'moment';
  export default {
		props: ['data'],
		data () {
			return {}
		},
		methods: {
			getType(){
				let result = ''
				if(this.data.passanger){
					let type = this.data.passanger.type_passanger;
					result = type == 'adult' ? 'adulto' : type=='children'
					? 'niño' : type =='senior'
					? 'tercera edad' : type=='special' ? 'discapacitado' : ''
				}
				return result;

			},
			getValue(){
				return this.data.passanger ? this.data.passanger.value : '';
			},
			getName(){
				return this.data.passanger ? (this.data.passanger.name + ' ' + this.data.passanger.last_name) : '';
			},
			getColorStatus(status){
				let color = status == 'paid' ? 'green' : status=='red' ? 'cancelado' : status =='blue' ? 'observado' : 'gris';
				return color+'--text';
			},
			getStatus(status){
				return status == 'paid' ? 'pagado' : status=='cancelled' ? 'cancelado' : status =='checking' ? 'observado' : 'nosep';
			},
      convertDate(date){
      	return moment().format("DD-MM-YYYY");
      }
    }
	};
</script>
<style>

</style>