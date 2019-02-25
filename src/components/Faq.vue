<template>
  <div class="page">
    <app_menu></app_menu>
    <section class="header">
      <v-layout row wrap class="space-top-info">
        <v-flex xs12 justify-center text-xs-center>
          	<span class="display-3 spa textpres2--text font-weight-bold">PREGUNTAS FRECUENTES</span><br/>
          	<span class="display-2 spa textpres2--text font-weight-bold">MUY PRONTO</span><br/>
        </v-flex>
        <v-flex xs12 text-xs-center mt-5>
        	<v-icon x-large color="textpres3" class="px-3">fas fa-bus</v-icon>
        	<v-icon x-large color="textpres3" class="px-3">fas fa-plane</v-icon>
        	<v-icon x-large color="textpres3" class="px-3">fas fa-train</v-icon>
        	<v-icon x-large color="textpres3" class="px-3">fas fa-ship</v-icon>
        </v-flex>
<!--         <v-flex xs12 sm12 md5 lg6 xl6 mt-5 order-xs1 order-md2 hidden-sm-and-down>
          <img height="100%" width="100%" src="static/img/ilustraciones/undraw_agreement_aajr.svg"></img>
        </v-flex>
        <v-flex xs12 order-md2 hidden-md-and-up mt-5 text-xs-center style="max-height:260px">
          <img height="100%" width="100%" src="static/img/ilustraciones/undraw_agreement_aajr.svg"></img>
        </v-flex> -->
      </v-layout>
    </section>
    <app_footer></app_footer>
  </div>
</template>
<script>
require('../../static/css/style.css')
import {APP_NAME } from "../app.config"
import app_menu from './Menu'
import app_footer from './Footer'

export default {
  components: { app_menu, app_footer },
  data() {
    return {
      isVisibleDetalles: false,
      APP_NAME: APP_NAME,

    }
  },
  created() {
    // Scrolls to top when view is displayed
    window.scrollTo(0, 0);
  }
};

</script>
<style scoped>
.start{
	background-image:url(/static/img/ilustraciones/bg_shape.png);
  width: 100%;
  background-size: cover;
  background-repeat: no-repeat;
  background-position: left top;
}

.options {
/*  background-image:url(/static/img/ilustraciones/hero-e8c015ff.svg);*/
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
}

.seguridades {
/*  background-image:url(/static/img/ilustraciones/hero-e5374f0e.svg);*/
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
}
.steps {
  background-image:url(/static/img/ilustraciones/hero-4dce6e5e.svg);
}
.page {
background-image: linear-gradient(to top, #e9eeff, #fff);
}

.header {
  color: #484848 !important;

  background-repeat: no-repeat;
  min-height: 750px;
  background-size: cover;
  background-position: center;
  margin-top: -75px;
  font-weight: bold;
  line-height: 42px !important;
  letter-spacing: -0.8px !important;
  background-image:url(/static/img/ilustraciones/swoosh-background.svg);
}

/*color: #484848 !important;*/
.-box {
  max-width: 75%;
  text-align: left;
  margin: auto;
}

.text-why {
  font-size: 18px;
  line-height: 24px;
  color: #484848;
  font-weight: 300 !important;
  font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, Helvetica Neue, sans-serif !important;
  text-align: left;
}

.text-idea{
  font-size: 17px;
  line-height: 24px;
  color: #484848;
  font-weight: 300 !important;
  font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, Helvetica Neue, sans-serif !important;
  text-align: left;
}

.title-why {
  line-height: 24px;
  color: #484848;
  font-weight: 700 !important;
  font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, Helvetica Neue, sans-serif !important;
  text-align: left;
}

.title-head display-2 {
  line-height: 24px;
  color: #484848;
  font-weight: 600 !important;
  font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, Helvetica Neue, sans-serif !important;
  text-align: left;
}

.title-why-h2 {
  line-height: 24px;
  color: #484848;
  font-weight: 600 !important;
  font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, Helvetica Neue, sans-serif !important;
  text-align: left;
}

a {
  text-decoration-line: none;
}

.color-caja-infocom {
  background-color: #5151c9 !important;
}

.container-info {
  max-width: 1200px;
  margin: auto;
}

.container {
  max-width: 1012px !important;
}
.btn-pri{
	background:linear-gradient(#aeb7ff, #5468ff);
	box-shadow:0 7px 13px -3px rgba(45,35,66,0.3), 0 2px 4px 0 rgba(45,35,66,0.4), inset 0 -2px 0 0 #4b58ba;
	text-shadow:0 1px 0 #4b5ef0;
/*	border-radius:9999px;*/
}
.titulo{
    display: block;
    font-size: 2em;
    margin-block-start: 0.67em;
    margin-block-end: 0.67em;
    margin-inline-start: 0px;
    margin-inline-end: 0px;
    font-weight: bold;
}
.spa{
	letter-spacing:-0.04em !important;
	line-height: 32px !important;
	font-family:  'Poppins', sans-serif !important;
  letter-spacing: -0.1px !important;

}
.radius{
	border-radius: 5px;
}

.display-4{
  font-size: calc(14px + 4vw) ! important;
}
.display-3{
  font-size: calc(14px + 3vw) ! important;
}
.display-2{
  font-size: calc(14px + 2vw) ! important;
}
.display-1{
  font-size: calc(14px + 1vw) ! important;
}
</style>
