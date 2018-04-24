<template>
  <div id="menuAdmin">
      <v-toolbar dense flat class="primary" dark>    
        <v-toolbar-items class="hidden-sm-and-down">
          <v-btn flat>Link One</v-btn>
          <v-btn flat>Link Two</v-btn>
          <v-btn flat>Link Three</v-btn>
          <v-menu :nudge-width="100">
            <v-toolbar-title slot="activator">
              <span>All</span>
              <v-icon dark>arrow_drop_down</v-icon>
            </v-toolbar-title>
            <v-list>
              <v-list-tile v-for="item in items" :key="item" @click="">
                <v-list-tile-title v-text="item"></v-list-tile-title>
              </v-list-tile>
            </v-list>
          </v-menu>        
        </v-toolbar-items>           
        <v-spacer></v-spacer>
        <v-toolbar-title>Administrador</v-toolbar-title>
      </v-toolbar>    
  </div>
</template>    

<style scoped>
</style>

<script >
</script>