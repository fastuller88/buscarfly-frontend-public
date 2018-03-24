<template>
 <div id="menu">
    <div class="head">
      <v-toolbar height="75px" style="max-width:97%; margin:auto; background-color:transparent" class="elevation-0">
        <v-toolbar-title>
          <v-layout pa-2  wrap justify-space-between>
            <img style="height:60px" src="static/img/logo5.jpeg"></img>
            <a class="caja-logo2" href="/"><span class="logo">Buscarfly</span></a>      
          </v-layout>
        </v-toolbar-title>
        <v-spacer></v-spacer> 
        <a class="body-2 primary--text" href="/infocom">Eres una empresa de transporte?</a>
    <v-menu
      offset-y
      :close-on-content-click="false"
      :nudge-width="200"
    >
      <v-btn fab flat slot="activator"><v-icon color=primary>flag</v-icon></v-btn>
      <v-card>
      <v-card-title primary-title class="subheading highlighted layout justify-center">Entrar             
      </v-card-title>
      </v-card>
    </v-menu> 
    <v-menu
      offset-y
      :close-on-content-click="false"
      :nudge-width="300"
      
    >
      <v-btn fab flat slot="activator"><v-icon color=primary>face</v-icon></v-btn>
      <v-card>
      <v-card-title primary-title class="subheading highlighted layout justify-center">Entrar             
      </v-card-title>
        <v-divider></v-divider>
        <v-list>
          <v-list-tile>
            <v-list-tile-action>
              <v-switch color="purple"></v-switch>
            </v-list-tile-action>
            <v-list-tile-title>Enable messages</v-list-tile-title>
          </v-list-tile>
          <v-list-tile>
            <v-list-tile-action>
              <v-switch  color="purple"></v-switch>
            </v-list-tile-action>
            <v-list-tile-title>Enable hints</v-list-tile-title>
          </v-list-tile>
        </v-list>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn flat @click="menu = false">Cancel</v-btn>
          <v-btn color="primary" flat @click="menu = false">Save</v-btn>
        </v-card-actions>
      </v-card>
    </v-menu>                 
      </v-toolbar>
    </div>
  </div>
</template>    

<style scoped>

  a{
    text-decoration-line: none;
  } 
  .highlighted {
    font-weight: bold;
    font-size: 100;
  }
  .logo{
    font-family: 'Montserrat', sans-serif;
    font-size: 27px;
    letter-spacing: -.07em;
    font-weight: bold;
    font-style: normal;
  }  
  .caja-logo{
    background:#431195;
    padding:7px;
    margin-right: 1px;
    border-radius:4px;
    color:#fff;
  }
  .caja-logo2{
    background:transparent;
    padding:7px;
    margin-right: 1px;
    border-radius:4px;
    color:#303641;
    margin: auto;

  }  

</style>

<script >

</script>