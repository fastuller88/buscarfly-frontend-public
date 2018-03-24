<template>
 <div id="home">
  <section class='pt-5 pb-5 section-gray-dark'>
    <v-container grid-list-gl style="max-width:70%">
      <v-layout row wrap justify-center>
        <v-flex>
          <span class='secondary--text'>{{variable}}</span>
        </v-flex>
        <v-flex xs12 sm12 md12>
<v-card>
        <v-card-media src="/static/doc-images/cards/desert.jpg" height="200px">
        </v-card-media>
        <v-card-title primary-title>
          <div>
            <h3 class="headline mb-0">Kangaroo Valley Safari</h3>
            <div>Located two hours south of Sydney in the <br>Southern Highlands of New South Wales, ...</div>
          </div>
        </v-card-title>
        <v-card-actions>
          <v-btn flat color="orange">Share</v-btn>
          <v-btn flat color="orange">Explore</v-btn>
        </v-card-actions>
      </v-card>
        </v-flex>           
      </v-layout>
    </v-container>
  </section>   
 </div>
</template>

<script>
  export default {
    data () {
      return {
        variable: 'HOLA CHUIZINGO',
        card_text: 'Lorem ipsum dolor sit amet, brute iriure accusata ne mea. Eos suavitate referrentur ad, te duo agam libris qualisque, utroque quaestio accommodare no qui. Et percipit laboramus usu, no invidunt verterem nominati mel. Dolorem ancillae an mei, ut putant invenire splendide mel, ea nec propriae adipisci. Ignota salutandi accusamus in sed, et per malis fuisset, qui id ludus appareat.'
      }
    }

  }
</script>
<style>
  .negrita{
    font-weight: bold;
  }
  .ase{
    background-image:linear-gradient(80deg, #00857a, #006a75) !important; 
  }

</style>
