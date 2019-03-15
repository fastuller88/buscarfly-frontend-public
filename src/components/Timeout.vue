<template>
  <v-content>
    <v-container fluid fill-height>
      <v-layout row wrap align-center justify-center>
        <v-flex xs12 sm12 md7 class="text-xs-center">
          <v-card flat class="pa-4" style="margin-top:-135px">
            <v-layout row wrap align-center justify-center>
              <v-flex xs12 text-xs-center mb-4>
                <v-icon color="gray" size="130px">access_time</v-icon>
              </v-flex>
              <v-flex xs12 ml-2 class="text-xs-center px-5">
                <span class="title-why-h2"
                  >El tiempo de espera ha terminado</span
                ><br /><br />
                <span class="title grey--text"
                  >Es posible que tu boleto aún este disponible. Haz click en el
                  botón para volver a intentarlo</span
                ><br /><br />
                <v-btn
                  large
                  @click="$router.replace(COMPANY_DOMAIN+'/admin/schedule/search')"
                  block
                  color="buscar white--text mt-3"
                  >Volver a buscar</v-btn
                >
              </v-flex>
            </v-layout>
          </v-card>
        </v-flex>
      </v-layout>
    </v-container>
  </v-content>
</template>
<script>
export default {
  data() {
    return {
      COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
    }
  }
}
</script>

<style scoped>
.title-why-h2 {
  font-size: 30px;
  line-height: 24px;
  font-weight: ;
  color: #484848;
  font-weight: 600 !important;
  font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto,
    Helvetica Neue, sans-serif !important;
  text-align: left;
}
</style>
