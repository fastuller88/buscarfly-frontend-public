<template>
  <div id="menuAdmin">
      <v-toolbar dense flat class="verde" dark>    
        <v-toolbar-items class="hidden-sm-and-down">
          <v-btn flat @click="$router.push('/admin')">Inicio</v-btn>          
          <v-btn flat @click="$router.push('/admin/schedule/search')">Boletría</v-btn>
          <v-btn flat>Estadísticas</v-btn>
          <v-btn flat>Cartera</v-btn>       
        </v-toolbar-items>                   
        <v-spacer></v-spacer>
        <v-toolbar-title>Administrador</v-toolbar-title>
      </v-toolbar>    
  </div>
</template>    

<style scoped>
</style>

<script >
  export default {
    data: () => ({
      items: [
        'All', 'Family', 'Friends', 'Coworkers'
      ]
    })
  }
</script>