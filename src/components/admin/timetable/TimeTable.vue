<template>
	<div id="timeTable">
		<Menu class="mb-4"></Menu>
		<div class="container-lg">
		<v-container grid-list-md>
			<v-layout row wrap
        justify-center
        align-center
			>
				<v-flex xs12 mb-3>
					<div class="subhead">
						<span class="headline">TimeTable</span><br/>
						<span class="gris--text subheading">Listado de unidades de transporte que has ingresado</span><br/>
					</div>
				</v-flex>
				<v-flex xs12 mb-3>
					<v-divider></v-divider>
				</v-flex>
				<v-flex>
					<v-btn color="verde" class="white--text" @click.native="today">Hoy</v-btn>
					<v-btn fab dark small color="primary"  @click.native="prevMonth">
					  <v-icon dark>chevron_left</v-icon>
					</v-btn>
					<v-btn fab dark small color="primary"  @click.native="nextMonth">
					  <v-icon dark>chevron_right</v-icon>
					</v-btn>
          <span class="subheading highlighted">{{date}}</span>
				</v-flex>
				<v-flex xs12 mb-3>
					<v-divider></v-divider>
				</v-flex>
				<v-flex xs12>
					<calendar style="height: 1000px;"
						ref="tuiCalendar"
						:daynames="daynamesList"
		        :calendars="calendarList"
		        :schedules="scheduleList"
		        :view="view"
		        :taskView="taskView"
		        :scheduleView="scheduleView"
		        :theme="theme"
		        :week="week"
		        :month="month"
		        :disableDblClick="disableDblClick"
		        :isReadOnly="isReadOnly"
		        :template="template"
		        :useCreationPopup="useCreationPopup"
		       	:useDetailPopup="useDetailPopup"
		        @beforeCreateSchedule="onBeforeCreateSchedule"
		        @clickDayname="onClickDayname"

					/>
				</v-flex>
			</v-layout>
		</v-container>
	</div>
    <v-dialog v-model="dialog" max-width="500" persistent>
      <v-card>
        <v-card-title class="headline">Aviso</v-card-title>
        <v-card-text><span>¿Esta seguro de elimnar la unidad de trasporte </span><span class="highlighted"></span><span class="body-1">?</span></v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="fly" flat="flat" @click.native="dialog=false">Cancelar</v-btn>
          <v-btn color="fly" flat="flat" @click.native="confirmDelete">Aceptar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
</div>
</template>

<script scoped>
  require('../../../../static/css/style.css')
  var _ = require('lodash');

	import 'tui-calendar/dist/tui-calendar.css'
	import { Calendar } from '@toast-ui/vue-calendar'
	import Menu from '../Menu'
	import axios from 'axios';
	import { HTTP, MBOX_ACC_TOKEN } from '../../../app.config';
	import store from '../../../store'
	const moment = require('moment')
	moment.locale('es');
	export default {
		name: 'time-table',
		components: {
	    Menu,
	    'calendar':Calendar
	    //ViewCardRoute
		},
		data () {
	    	return {
	    	dialog: false,
	    	date: '',
	    	daynamesList: ['Dom','Lun','Mar','Mie','Jue','Vie','Sáb'],
	      calendarList: [
	                {
	                    id: '0',
	                    name: 'Template'
	                },
	                {
	                    id: '1',
	                    name: 'Template 2'
	                }
	            ],
	            scheduleList: [
	                {
	                    id: '1',
	                    calendarId: '1',
	                    title: 'my schedule',
	                    category: 'time',
	                    dueDateClass: '',
	                    start: '2018-12-18T22:30:00+09:00',
	                    end: '2018-12-19T02:30:00+09:00'
	                },
	            ],
	            view: 'month',
	            taskView: false,
	            scheduleView: ['time'],
	            theme: {
	                'month.dayname.height': '30px',
	                'month.dayname.borderLeft': '1px transparent #ff0000',
	                'month.dayname.textAlign': 'center',
	                'week.today.color': '#333',
	                'week.daygridLeft.width': '100px',
	                'week.timegridLeft.width': '100px'
	            },
	            week: {
	                showTimezoneCollapseButton: true,
	                timezonesCollapsed: false
	            },
	            month: {
	            		daynames:  ['Dom','Lun','Mar','Mie','Jue','Vie','Sáb'],
	                startDayOfWeek: 1,
	                isAlways6Week: false,
	            },
	            timezones: [{
	                timezoneOffset: 540,
	                displayLabel: 'GMT+05:00',
	                tooltip: 'Quito'
	            }],
	            disableDblClick: true,
	            isReadOnly: false,
	            template: {
	                milestoneTitle: function() {
	                    return 'MILESTONE';
	                },
					 				// monthGridFooter: function() {
					     //        return '<div class="calendar-new-schedule-button">New Schedule</div>';
					     //    },
					        // monthGridHeader: function(model) {
					        //     var date = new Date(model.date);
					        //     var template = '<span class="tui-full-calendar-weekday-grid-date">' + date.getDate() + '</span>';
					        //     var today = model.isToday ? 'HOY' : '';
					        //     if (today) {
					        //         template += '<span class="tui-full-calendar-weekday-grid-date-decorator">' + today + '</span>';
					        //     }

					        //     return template;
					        // },
	            },

	            useCreationPopup: true,
	            useDetailPopup: true,
  	        }
	  },
		  filters: {

		  },
	    computed: {

	    },
	  watch: {

	  },
	 	methods: {
	 		getDate(){
				const fecha = this.$refs.tuiCalendar.invoke('getDate');
				this.date = "";
				this.date = moment(fecha._date).format('MMMM YYYY').toUpperCase();
	 		},
			today(){
				this.$refs.tuiCalendar.invoke('today');
				this.getDate();
			},
			nextMonth(){
				this.$refs.tuiCalendar.invoke('next');
				let date = this.$refs.tuiCalendar.invoke('getDate');
				this.getDate()
			},
			prevMonth(){
				this.$refs.tuiCalendar.invoke('prev');
				this.getDate();
			},
      onBeforeCreateSchedule(event) {
      	console.log(event)

			let shed =	{
				    id: this.scheduleList.length,
				    calendarId: '1',
				    title: event.title,
				    category: 'time',
				    dueDateClass: '',
				    start: event.start,
				    end: event.end,
				    bgColor: '#eee',
				    color: '#000'
				};

		    var startTime = event.start;
		    var endTime = event.end;
		    var isAllDay = event.isAllDay;
		    var guide = event.guide;
		    var triggerEventName = event.triggerEventName;
		    var schedule;

		    console.log(startTime)

		    if (triggerEventName === 'click')
		    	console.log(triggerEventName)
    		//this.$refs.tuiCalendar.invoke('createSchedules('+[schedule]+')');

    		this.scheduleList.push(shed)

    		console.log(this.scheduleList)

      },

	 		onClickDayname(e){
	 			console.log('dat', e);
	 		},
	 		submit(){

	 		},
    	cargarCompany(){


    	}
	  },
	  created(){

	  },
    mounted() {
    	this.getDate()

	  }
	}
</script>

<style>

</style>