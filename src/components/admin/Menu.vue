<template>
  <div id="menuAdmin">
      <v-toolbar flat class="primary" dark>    
        <v-toolbar-items class="hidden-sm-and-down">
          <BuscarflyIcon size="65px" fillColor="white"></BuscarflyIcon>
          <v-btn flat @click="$router.push('/admin')">Inicio</v-btn>          
          <v-btn flat @click="$router.push('/admin/schedule/search')">Boletría</v-btn>
          <v-btn flat>Estadísticas</v-btn>
          <v-btn flat>Cartera</v-btn>       
        </v-toolbar-items>                   
        <v-spacer></v-spacer>
        <el-dropdown  class="mr-3">
          <span class="el-dropdown-link">Empresa</span>
          <el-dropdown-menu slot="dropdown" class="my-1">
            <el-dropdown-item>
              <el-button @click="logout" type="text">Salir <i class="el-icon-circle-close el-icon-right" /></el-button>
            </el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>        
      </v-toolbar>    
  </div>
</template>    

<style>
  .el-dropdown-link {
    cursor: pointer;
    color: white;
  }
  .el-icon-arrow-down {
    font-size: 14px;
  }  

  .el-dropdown-menu__item{
    font-family: Helvetica Neue,Helvetica,PingFang SC,Hiragino Sans GB,Microsoft YaHei,SimSun,sans-serif;
  }
</style>

<script >
  import BuscarflyIcon from "../../../static/img/icons/buscarfly.vue"
  export default {
    components: {
      BuscarflyIcon,
    },    
    data: () => ({
      items: [
        'All', 'Family', 'Friends', 'Coworkers'
      ]
    }),
    methods: {
      logout(){
        this.$store.dispatch('logout')
        this.session = this.$store.getters.isAuthenticated
      }      
    }
  }
</script>