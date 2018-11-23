<template>
  	<div id="dashboard">
  	<div class="negro"  style="justify-content: center">
			<v-toolbar flat class="negro mb-3 container-lg" dark>			
				<v-toolbar-title class="ma-0 pa-0">
					<span class="logo">buscarfly</span>
				</v-toolbar-title>		
				<v-spacer></v-spacer>
	      <el-dropdown>
	        <span class="el-dropdown-link2">Administrador</span>
	        <el-dropdown-menu slot="dropdown" class="my-2">
	        	<li class="item px-3">{{company.data.email}}</li>
	        	<li class="item dropdown-divider"></li>
          <div @click="logout">
            <el-dropdown-item>
              <el-button @click="logout" type="text">Salir</el-button>
            </el-dropdown-item>
        </div>
	        </el-dropdown-menu>
	      </el-dropdown>			
			</v-toolbar>
		</div>
			<v-layout row wrap class="container-lg mx-auto">
	  	<v-flex xs12 sm12 md5 lg4 text-text-center>
	  		<v-card class="white elevation-0 pt-3">
		      <v-flex
		        xs12
		        text-xs-center
		        layout
		        align-center
		        justify-center
		        mb-3
		        v-if="!showUpload"
		      >
		      	<img style="max-width:100%" :src="urlLogos+company.data.logo" >	
		      </v-flex> 
		      <v-flex text-xs-center mb-4 v-if="!showUpload">
		      	 <el-button type="text" @click="showUpload=true; nameFile=''; imageUrl=''">Cambiar imagen</el-button>
		      </v-flex> 			
		      <v-flex
		        xs12
		        text-xs-center
		        layout
		        align-center
		        justify-center
		        mb-3
		        v-if="showUpload"
		      >	
						<el-upload class="avatar-uploader" 
						 name="foo"
						:action="urlEndPoint" 
						:show-file-list="false" 
						accept="image/*"
						:on-success="handleAvatarSuccess" 
						:before-upload="beforeAvatarUpload"
						>
						  <img v-if="imageUrl" :src="imageUrl" class="avatar">
						  <i v-else class="el-icon-plus avatar-uploader-icon"></i>
						</el-upload>
		      </v-flex>
		      <v-flex text-xs-center mb-5 v-if="showUpload">
		      	<v-btn small color="fly" dark  @click="updateLogoCompany" flat>Guardar</v-btn>
		      	<v-btn small color="gris" dark   @click="showUpload=false; imageUrl=''" flat>Cancelar</v-btn>
		      </v-flex> 		      
					
					<div v-show="!isUpdateCompany">
			      <v-flex>
			      	<span class="headline">{{company.data.cooperativa}}</span><br/>
			      	<span class="subheading gris--text mt-5">{{company.data.email}}</span><br/>
			      	<span class="subheading gris--text">{{company.data.direccion}}</span><br/>
			      	<span class="subheading gris--text">{{company.data.telefono}}</span>
			      </v-flex>  
			      <v-flex text-xs-center>
							<v-btn color="gris3" block  @click.stop="isUpdateCompany=true">Editar</v-btn>
			      </v-flex>  		      
		     	</div>      					
					<div v-show="isUpdateCompany">
			      <v-flex>
			        <v-text-field
			          label="Nombre Empresa"
			          v-model="company.data.cooperativa"
			        ></v-text-field>
			      </v-flex>  
			      
			      <v-flex>
			        <v-text-field
			          label="Email"
			          v-model="company.data.email"
			          disabled
			        ></v-text-field>	              	
			      </v-flex>

			      <v-flex>
			        <v-text-field
			          label="Dirección"
			          v-model="company.data.direccion"
			        ></v-text-field>
			      </v-flex>  

			      <v-flex>
			        <v-text-field
			          label="Teléfono"
			          v-model="company.data.telefono"
			        ></v-text-field>
			      </v-flex>  	      

			      <v-flex text-xs-center>
			      	<v-btn small color="fly" dark  @click="updateInfoCompany" flat>Guardar</v-btn>
			      	<v-btn small color="gris" dark    @click="isUpdateCompany=false" flat>Cancelar</v-btn>
			      </v-flex>  		      
		     	</div>      	
		
	  		</v-card>
	  	</v-flex>
	  	<v-flex xs12 sm12 md7 lg8>
	  		<v-card flat>

		    	<v-container fluid grid-list-lg>
		      		<v-layout row wrap justify-left>

				          <v-flex xs12 sm6>

									<v-card to="" class="card-resultado" flat>		
							      <v-flex xs12 text-xs-left class="white--text">									
											<span class="subheading negro--text">Boletería</span>
										</v-flex>													
							      <v-flex xs12 text-xs-center >									
											<img src="static/img/ilustraciones/undraw_select_13cv.svg" height="100px" />
										</v-flex>
		                <v-card-actions>
		                  <v-spacer></v-spacer>
		                  <v-btn small outline color="gris" dark to="admin/schedule/search">
		                  	Vender<v-icon class="ml-2">check</v-icon>
		                  </v-btn>
		                  <!-- <v-btn icon>
		                    <v-icon>list</v-icon>
		                  </v-btn> -->
		                  <!-- <v-btn icon>
		                    <v-icon>share</v-icon>
		                  </v-btn> -->
		                </v-card-actions>
				          </v-card>
				          </v-flex>
		      			<v-flex xs12 sm6>
									<v-card to="" class="card-resultado" flat>		
							      <v-flex xs12 text-xs-left class="white--text">									
											<span class="subheading negro--text">Rutas</span>
										</v-flex>									
							      <v-flex xs12 text-xs-center>									
											<img src="static/img/ilustraciones/undraw_map_primary.svg" height="100px" />
										</v-flex>
		                <v-card-actions>
		                  <v-spacer></v-spacer>
		                  <v-btn small  outline color="gris" dark to="admin/routes/new">
		                  	Nueva<v-icon class="ml-2">add</v-icon>
		                  </v-btn>
		                  <v-btn outline small color="gris" dark to="admin/routes/list-routes">
		                  	Mis Rutas<v-icon class="ml-2">list</v-icon>
		                  </v-btn>	                  
		                  <!-- <v-btn icon>
		                    <v-icon>list</v-icon>
		                  </v-btn> -->
		                  <!-- <v-btn icon>
		                    <v-icon>share</v-icon>
		                  </v-btn> -->
		                </v-card-actions>
				          </v-card>
				         </v-flex>			          

				          <v-flex xs12 sm6>

									<v-card to="" class="card-resultado" flat>		
							      <v-flex xs12 text-xs-left class="negro--text">									
											<span class="subheading negro--text">Vendedores</span><br/>
										</v-flex>													
							      <v-flex xs12 text-xs-center >									
											<img src="static/img/ilustraciones/undraw_work_time_lhoj.svg" height="100px" />
										</v-flex>
		                <v-card-actions>
		                  <v-spacer></v-spacer>
		                  <v-btn small  outline color="gris" dark to="/admin/office/new">
		                  	Nuevo<v-icon class="ml-2">add</v-icon>
		                  </v-btn>
		                  <v-btn outline small color="gris" dark to="admin/routes/list-routes">
		                  	Ver Oficinas<v-icon class="ml-2">list</v-icon>
		                  </v-btn>
		                  <!-- <v-btn icon>
		                    <v-icon>list</v-icon>
		                  </v-btn> -->
		                  <!-- <v-btn icon>
		                    <v-icon>share</v-icon>
		                  </v-btn> -->
		                </v-card-actions>
				          </v-card>
				          </v-flex>		

		      			<v-flex xs12 sm6>
									<v-card to="" class="card-resultado" flat>
							      <v-flex xs12 text-xs-left class="white--text">									
											<span class="subheading negro--text">Reportes</span>
										</v-flex>														
							      <v-flex xs12 text-xs-center>									
											<img src="static/img/ilustraciones/undraw_statistics_ctoq.svg" height="100px" />
										</v-flex>
		                <v-card-actions>
		                  <v-spacer></v-spacer>
		                  <v-btn outline small color="gris" dark to="admin/routes/new">
		                  	Ver<v-icon  class="ml-2">remove_red_eye</v-icon>
		                  </v-btn>	                  
		                  <!-- <v-btn icon>
		                    <v-icon>list</v-icon>
		                  </v-btn> -->
		                  <!-- <v-btn icon>
		                    <v-icon>share</v-icon>
		                  </v-btn> -->
		                </v-card-actions>
				          </v-card>
				         </v-flex>	

<!-- 
				          <v-flex xs12 sm6>

									<v-card to="" class="card-resultado" flat>		
							      <v-flex xs12 text-xs-left class="negro--text">									
											<span class="subheading negro--text">Datos Empresa</span>
										</v-flex>													
							      <v-flex xs12 text-xs-center >									
											<img src="static/img/ilustraciones/undraw_control_panel2.svg" height="100px" />
										</v-flex>
		                <v-card-actions>
		                  <v-spacer></v-spacer>
		                  <v-btn small outline color="gris" dark to="admin/schedule/search">
		                  	Editar <v-icon class="ml-2">check</v-icon>
		                  </v-btn>
		                </v-card-actions>
				          </v-card>
				          </v-flex>			 -->				          	         

				          <v-flex xs12 lg xl3 sm4>
		
				          </v-flex>
					</v-layout>
				</v-container>	
			</v-card>			
	  	</v-flex>



		</v-layout>

</div>
</template>

<script>
  require('../../../static/css/style.css')
	import store from '../../store'
  import { APIENDPOINT, URLWEB, HTTP } from '../../app.config';
  export default {
  	name: 'dashboard',
  	data () {
  		return {
  			isUpdateCompany: false,
  			logoDefault:"company_default.svg",
  			nameFile:"",
  			companyId:"",
  			urlEndPoint: APIENDPOINT + 'upload',
  			urlLogos: "./upload/",
  			showUpload: false,
  			imageUrl: '',
  			company:{
  				id: "",
  				data:{
  					logo:"",
  					email: ""
  				}
  			}
  		}
  	},
    methods: {
      updateInfoCompany() {
	      HTTP.post('admin/company',this.company)
    		.then(response => {
    			console.log(response)
    			this.isUpdateCompany = false
    		})	      	
      },
      updateLogoCompany(){
      	let data = {id: this.companyId, data:{logo: this.nameFile}}
	      HTTP.post('admin/company', data)
    		.then(response => {
    			this.showUpload=false
    			this.company.data.logo =  this.nameFile
    			localStorage.setItem('logo', this.nameFile)
    			console.log(this.nameFile)
    			if(this.nameFile ==""){
    					this.company.data.logo = this.logoDefault
    					localStorage.setItem('logo', this.logoDefault)
    			}    			
    		})
      },
      handleAvatarSuccess(res, file) {
        this.imageUrl = URL.createObjectURL(file.raw);
        this.nameFile = res.nameFile
      },
      beforeAvatarUpload(file) {
      },
      logout(){
        this.$store.dispatch('logout')
        this.session = this.$store.getters.isAuthenticated
      }      
		 }, 		
	    mounted(){
	  			//const companyId = store.state.companyId

	  			this.companyId = localStorage.getItem('companyId')
		      HTTP.get('admin/company/'+this.companyId)
	    		.then(response => {
		    			let infoCompany = response.data.company
		    			this.company.id = this.companyId
		    			this.company.data = infoCompany

		    			if(response.data.company.logo ==""){
		    					this.company.data.logo = this.logoDefault
		    					localStorage.setItem('logo', this.logoDefault)
		    			}
	    		})
	    	}	  	
  	}
</script>
<style>
.avatar-uploader .el-upload {
    border: 1px dashed #d9d9d9;
    border-radius: 6px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
  }
  .avatar-uploader .el-upload:hover {
    border-color: #409EFF;
  }
  .avatar-uploader-icon {
    font-size: 28px;
    color: #8c939d;
    width: 178px;
    height: 178px;
    line-height: 178px ! important;
    text-align: center;
  }
  .avatar {
    width: 178px;
    height: 178px;
    display: block;
  }	
  .logo{
    font-family: 'Montserrat', sans-serif;
    font-size: 32px;
    letter-spacing: -.07em;
    font-weight: bold;
    font-style: italic;
    color: white;
    padding: 5px
  }   
  .el-dropdown-link2 {
    cursor: pointer;
    color: white;
    font-size: 18px;
  }
  .el-icon-arrow-down {
    font-size: 14px;
  }  

  .el-dropdown-menu__item{
    font-family: Helvetica Neue,Helvetica,PingFang SC,Hiragino Sans GB,Microsoft YaHei,SimSun,sans-serif;
  }  
	 .card-resultado{
	 	border-style: solid ! important;
	 	border-width: 1px ! important;
	 	border-color: rgba(0,0,0,.2) ! important;
	 	border-radius: 5px ! important;
	 }
	.dropdown-divider{
		height: 1px;
		margin: 8px 1px;
		background-color: #e1e4e8;
	} 
  .item{
    font-family: Helvetica Neue,Helvetica,PingFang SC,Hiragino Sans GB,Microsoft YaHei,SimSun,sans-serif;
    list-style-type: none;
  } 
</style>