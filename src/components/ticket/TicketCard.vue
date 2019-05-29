<template>
  <div id="horarios" style="width:100%" ref="content">
    <v-layout column>
      <v-flex xs12>
        <v-card class="white px-2 pb-2 radius-12">
          <v-card-title>
            <v-layout row wrap>
              <v-flex xs6>
                <v-icon color="textpres2">event_seat</v-icon> <span class="title textpres--text">{{ticket.pasasnger_seat_number}}</span>
              </v-flex>
              <v-flex xs6 text-xs-right>
                <span class="title textpres--text text-uppercase">{{ticket.code_ticket}}</span>
                <v-icon class="ml-2" color="textpres2">fas fa-ticket-alt</v-icon>
              </v-flex>
              <v-flex xs12>
                <span class="title textpres--text">{{ticket.passanger_identity_type}} {{ticket.passanger_identity_number}}</span>
              </v-flex>
              <v-flex xs12>
                <span class="title textpres--text">{{ticket.passanger_name}} {{ticket.passanger_last_name}}</span>
              </v-flex>
            </v-layout>
          </v-card-title>
          <v-card-actions>
            <v-btn large @click="getTicket" dark style="height:40px;" class="btn-pri radius">
              <v-icon left dark>cloud_download</v-icon>
              Descargar boleto
            </v-btn>
            <v-spacer></v-spacer>
            <v-btn icon @click="show = !show">
              <v-icon>{{ show ? 'keyboard_arrow_down' : 'keyboard_arrow_up' }}</v-icon>
            </v-btn>
          </v-card-actions>
          <v-slide-y-transition>
            <v-card-text v-show="show">
              <v-layout row wrap>
                <v-flex xs12>
                  <v-divider></v-divider>
                </v-flex>
                <v-flex xs12>
                  <v-layout justify-center align-center row wrap>
                    <v-flex xs3 text-xs-center>
                      <img id="logo" height="28px" :src="ticket.company_affiliate.url_logo"></img><br />
                      <span class="textpres--text font-weight-black ">Unidad No. {{ ticket.company_affiliate.tour.transport.number}}</span>
                    </v-flex>
                    <v-flex xs9 class="text-xs-left" style="margin-bottom:-20px;">
                      <v-layout row wrap class="pb-2">
                        <v-flex xs8 text-xs-center d-flex align-center py-0>
                          <span class="headline textpres--text  font-weight-black">{{ ticket.company_affiliate.tour.time_departure }}</span>
                          <span class="duration">
                            <span class="separator-duration"></span>
                            {{ticket.company_affiliate.tour.duration_hours}}h{{ticket.company_affiliate.tour.duration_minutes}}
                            <span class="separator-duration"></span>
                          </span>
                          </span>
                        </v-flex>
                        <v-flex xs4 align-center py-0 align-center>
                          <span class="headline textpres--text font-weight-black ">{{ getTimeArrived(ticket.company_affiliate.tour.arrival_time) }}</span>
                        </v-flex>
                        <v-flex xs8 py-0 align-center>
                          <span class="subheading font-weight-thin textpres--text">{{ticket.company_affiliate.tour.track.departure.county }}</span>
                        </v-flex>
                        <v-flex xs4 py-0 align-center>
                          <span class="subheading font-weight-thin textpres--text">{{ticket.company_affiliate.tour.track.arrival.county}}</span>
                        </v-flex>
                      </v-layout>
                    </v-flex>
                  </v-layout>
                </v-flex>
              </v-layout>
            </v-card-text>
          </v-slide-y-transition>
        </v-card>
      </v-flex>
    </v-layout>
  </div>
</template>
<script>
import Vue from 'vue'
import axios from 'axios';
import { URLWEB } from '../../app.config';
import jsPDF from 'jspdf';
import moment from 'moment'
import html2canvas from 'html2canvas';

export default {
  components: {

  },
  props: ['ticket'],
  data() {
    return {
      show: false,
      url: "../../upload/",
      currency: '$',
    }
  },
  methods: {
    getTicket3() {
      var data = document.getElementById('logo');
      html2canvas(data).then(canvas => {
        var imgWidth = 208;
        var pageHeight = 295;
        var imgHeight = canvas.height * imgWidth / canvas.width;
        var heightLeft = imgHeight;

        const contentDataURL = canvas.toDataURL('image/png')
        // console.log(contentDataURL)
        let pdf = new jsPDF('p', 'mm', 'a4'); // A4 size page of PDF  
        var position = 0;
        pdf.addImage(contentDataURL, 'JPEG', 0, position, imgWidth, imgHeight)
        //save file with specific name
        pdf.save("Wallet.pdf");
      });
    },
    getTicket2() {
      var getImageFromUrl = function(url, callback) {
        var img = new Image();
        img.crossorigin = "anonymous";
        img.onError = function() {
          alert('Cannot load image: "' + url + '"');
        };
        img.onload = function() {
          callback(img);
        };
        img.src = url;
      }
      var createPDF = function(imgData) {
        var doc = new jsPDF('p', 'pt', 'a4');
        var width = doc.internal.pageSize.width;
        var height = doc.internal.pageSize.height;
        var options = {
          pagesplit: true
        };
        doc.text(10, 20, 'Crazy Monkey');
        var h1 = 50;
        var aspectwidth1 = (height - h1) * (9 / 16);
        doc.addImage(imgData, 'JPEG', 10, h1, aspectwidth1, (height - h1), 'monkey');
        doc.addPage();
        doc.text(10, 20, 'Hello World');
        var h2 = 30;
        var aspectwidth2 = (height - h2) * (9 / 16);
        doc.addImage(imgData, 'JPEG', 10, h2, aspectwidth2, (height - h2), 'monkey');
        doc.output('datauri');
      }
      //getImageFromUrl(this.ticket.company_affiliate.url_logo, createPDF);
      getImageFromUrl('/static/img/background/image2-min.jpg', createPDF);

    },
    toDataUrl(url, callback) {
      var xhr = new XMLHttpRequest();
      xhr.onload = function() {
        var reader = new FileReader();
        reader.onloadend = function() {
          callback(reader.result);
        }
        reader.readAsDataURL(xhr.response);
      };
      xhr.open('GET', url);
      xhr.responseType = 'blob';
      xhr.send();
    },

    getTicket() {
      let ticket = this.ticket;
      const seat = String(this.ticket.pasasnger_seat_number);
      const code = String(this.ticket.code_ticket);
      const departure = String(this.ticket.company_affiliate.tour.time_departure);
      const unity = String(this.ticket.company_affiliate.tour.transport.number);
      const name = String(this.ticket.passanger_name + ' ' + this.ticket.passanger_last_name);
      const identity = String(this.ticket.passanger_identity_type + ' ' + this.ticket.passanger_identity_number);
      const from = String(this.ticket.company_affiliate.tour.track.departure.county);
      const to = String(this.ticket.company_affiliate.tour.track.arrival.county);
      const company = String(this.ticket.company_affiliate.name);
      const date = String(moment(this.ticket.company_affiliate.tour.date_departure, "YYYY-MM-DD").format("DMMM"));
      // const urlLogo = String(this.ticket.company_affiliate.url_logo);
      let urlLogo = String(this.ticket.company_affiliate.local_logo || 'default.png');
      urlLogo = URLWEB+'static/img/affiliates/'+urlLogo;
      const detail = String(this.ticket.company_affiliate.stops[0].description);





      // console.log(ticket.pasasnger_seat_number)
      let logo_url = this.ticket.company_affiliate.url_logo;
      let options = {
        orientation: 'p',
        unit: 'mm',
        format: 'a4',
        putOnlyUsedFonts: true
      };
      let doc = new jsPDF(options)
      ////////////CABECERA/////////////
      // doc.setTextColor(255, 0, 0);
      doc.setFont("courier");
      doc.setFontSize(10)
      doc.text('www.buscarfly.com', 9, 69, null, 90);
      doc.setFontSize(14)
      doc.setFontStyle("bold");
      doc.setFillColor(238, 238, 238);
      doc.text(15, 25, 'PASE DE ABORDAR/ BOARDING PASS');
      ///////////pimera fila ////////////////;
      doc.setFontSize(11)
      doc.setFontStyle("normal");
      doc.text(15, 35, 'FECHA/ DATE');
      doc.text(70, 35, 'SALIDA/ DEPARTURE');
      doc.text(120, 35, 'UNIDAD/ TRANSPORT');
      doc.text(170, 35, 'ASIENTO/ SEAT');



      doc.setFontSize(25)
      doc.setFontStyle("bold");
      doc.text(15, 44, date);
      doc.text(70, 44, departure);
      doc.text(120, 44, unity);
      doc.text(170, 44, seat);

      doc.setFontSize(10)
      doc.setFontStyle("normal");
      doc.text(120, 55, 'IDENT./ ID');
      doc.setFontSize(11)
      doc.setFontStyle("bold");
      doc.text(120, 59, identity);


      doc.setFontSize(10)
      doc.setFontStyle("normal");
      doc.text(120, 64, 'NOMBRE/ NAME');
      doc.setFontSize(11)
      doc.setFontStyle("bold");
      doc.text(120, 68, name);

      doc.setFontSize(10)
      doc.setFontStyle("normal");
      doc.text(120, 73, 'BOLETO/ TICKET');
      doc.setFontSize(11)
      doc.setFontStyle("bold");
      doc.text(120, 77, code);


      doc.setFontSize(10)
      doc.setFontStyle("normal");
      doc.text(15, 55, 'ORIGEN/ FROM');
      doc.setFontSize(11)
      doc.setFontStyle("bold");
      doc.text(15, 59, from);

      doc.setFontSize(10)
      doc.setFontStyle("normal");
      doc.text(70, 55, 'DESTINO/ TO');
      doc.setFontSize(11)
      doc.setFontStyle("bold");
      doc.text(70, 59, to);


      doc.setFontSize(10)
      doc.setFontStyle("normal");
      doc.text(15, 64, 'OPERADO POR/ OPERATED BY');
      doc.setFontSize(11)
      doc.setFontStyle("bold");
      doc.text(15, 68, company);

      doc.setFontSize(10)
      doc.setFontStyle("normal");
      doc.text(15, 75, 'DETALLES SALIDA/ DEPARTURE DETAILS');
      doc.setFontSize(11)
      doc.setFontStyle("bold");
      doc.text(15, 79, detail);

      // this.toDataUrl(urlLogo, function(myBase64) {
      //   console.log(myBase64); // myBase64 is the base64 string
      // })

      // var can = document.getElementById("imgCanvas");
      // var img = document.getElementById("imageid");
      // var ctx = can.getContext("2d");
      // ctx.drawImage(img, 10, 10);
      // var encodedBase = can.toDataURL();



      var img = new Image();
      img.src = urlLogo;
      doc.addImage(img, 'JPEG', 160, 19, 42, 0)


      doc.save(ticket.code_ticket)
      // doc.output()

    },
    getTimeArrived(val) {
      return val ? val.substring(0, 5) : ''
    },

  },
  mounted() {
    console.log(this.company)

  },
};

</script>
<style scoped>
.texto-opaco {
  color: rgba(0, 0, 0, .54) ! important
}

.card-resultado {
  border-style: solid ! important;
  border-width: 1px ! important;
  border-color: rgba(0, 0, 0, .2) ! important;
  border-radius: 10px ! important;
  margin-top: 3px ! important;
}

.caja-hora {
  width: 200px;
}

.caja-nombres-ciudad {
  width: 188px;
}

.negrita {
  font-weight: bold;
}

a {
  text-decoration: none
}

.duration {
  color: #a1a9c3;
  font-size: 14px;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  text-align: center;
  width: 100%;
}

.separator-duration {
  background-color: #a1a9c3;
  -webkit-box-flex: 2;
  -ms-flex-positive: 2;
  flex-grow: 2;
  height: 1px;
  margin: auto 4px;
  border-radius: 1px;
  opacity: .45;
}

</style>
