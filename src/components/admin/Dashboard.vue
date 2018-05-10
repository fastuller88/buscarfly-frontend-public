<template>
  	<v-layout row wrap
  	>
  	<v-flex xs12 sm12 md4 lg3 px-3 text-text-center>
  		<v-card class="white pa-3">
	      <v-flex
	        xs12
	        text-xs-center
	        layout
	        align-center
	        justify-center
	        mb-3
	        v-if="!showUpload"
	      >
	        <v-avatar
	          size="200"
	          class="grey lighten-4"
	        >
	          <img :src="urlLogos+company.data.logo" alt="avatar">
	        </v-avatar>  	
	      </v-flex> 
	      <v-flex text-xs-center mb-4 v-if="!showUpload">
	      	 <el-button type="text" @click="showUpload=true">Cambiar imagen</el-button>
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
	      	 <el-button type="success"  size="small" @click="updateLogoCompany">Guardar</el-button>
	      	 <el-button type="info" size="small" @click="showUpload=false; imageUrl=''">Cancelar</el-button>
	      </v-flex> 		      
				
				<div v-show="!isUpdateCompany">
		      <v-flex>
		      	<span class="headline">{{company.data.cooperativa}}</span><br/>
		      	<span class="subheading gris--text mt-5">{{company.data.email}}</span><br/>
		      	<span class="subheading gris--text">{{company.data.direccion}}</span><br/>
		      	<span class="subheading gris--text">{{company.data.telefono}}</span>
		      </v-flex>  
		      <v-flex text-xs-center>
						<v-btn color="gris2" block  @click.stop="isUpdateCompany=true">Editar</v-btn>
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
	      	 <el-button type="success"  size="small" @click="updateInfoCompany">Guardar</el-button>
	      	 <el-button type="info" size="small" @click="isUpdateCompany=false">Cancelar</el-button>						


		      </v-flex>  		      
	     	</div>      	
	
  		</v-card>
  	</v-flex>
  	<v-flex xs12 sm12 md8 lg9 pl-2 pr-4>
  		<v-card flat height="800">
<!--   				<v-toolbar dense flat class="primary" dark>					
					<v-spacer></v-spacer>
					<v-toolbar-title>Administrador</v-toolbar-title>
				</v-toolbar> -->
	    	<v-container fluid grid-list-lg>
	      		<v-layout row wrap justify-center>

			          <v-flex xs12 lg xl3 sm4>

								<v-card to="" class="">		
						      <v-flex xs12 text-xs-left class="white--text">									
										<span class="title primary--text">Boletería</span>
									</v-flex>													
						      <v-flex xs12 text-xs-center >									
										<img src="static/img/ilustraciones/undraw_select_13cv.svg" height="120px" />
									</v-flex>
	                <v-card-actions>
	                  <v-spacer></v-spacer>
	                  <v-btn outline color="primary" dark to="admin/schedule/search">
	                  	Reservar <v-icon class="ml-2">check</v-icon>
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
	      			<v-flex xs12 lg xl3 sm4>
								<v-card to="" class="">		
						      <v-flex xs12 text-xs-left class="white--text">									
										<span class="title primary--text">Rutas</span>
									</v-flex>									
						      <v-flex xs12 text-xs-center>									
										<img src="static/img/ilustraciones/undraw_map_primary.svg" height="120px" />
									</v-flex>
	                <v-card-actions>
	                  <v-spacer></v-spacer>
	                  <v-btn outline color="primary" dark to="admin/routes/new">
	                  	Nueva<v-icon class="ml-2">add</v-icon>
	                  </v-btn>
	                  <v-btn outline color="primary" dark to="admin/routes/new">
	                  	Rutas<v-icon class="ml-2">edit</v-icon>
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

	      			<v-flex xs12 lg xl3 sm4>
								<v-card to="" class="">
						      <v-flex xs12 text-xs-left class="white--text">									
										<span class="title primary--text">Estadísticas</span>
									</v-flex>														
						      <v-flex xs12 text-xs-center>									
										<img src="static/img/ilustraciones/undraw_statistics_ctoq.svg" height="120px" />
									</v-flex>
	                <v-card-actions>
	                  <v-spacer></v-spacer>
	                  <v-btn outline color="primary" dark to="admin/routes/new">
	                  	Ver<v-icon class="ml-2">remove_red_eye</v-icon>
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

			          <v-flex xs12 lg xl3 sm4>
	
			          </v-flex>
				</v-layout>
			</v-container>	
		</v-card>			
  	</v-flex>



	</v-layout>
</template>

<script>
	import store from '../../store'
  import { APIENDPOINT, URLWEB, HTTP } from '../../app.config';
  export default {
  	name: 'dashboard',
  	data () {
  		return {
  			isUpdateCompany: false,
  			logoDefault:"logo.svg",
  			nameFile:"",
  			companyId:"",
  			urlEndPoint: APIENDPOINT + 'upload',
  			urlLogos: URLWEB+"img/",
  			showUpload: false,
  			imageUrl: '',
  			company:{
  				id: "",
  				data:{}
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
    			this.company.data.logo = response.data.company.logo
    		})
      },
      handleAvatarSuccess(res, file) {
        this.imageUrl = URL.createObjectURL(file.raw);
        this.nameFile = res.nameFile
      },
      beforeAvatarUpload(file) {
      },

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
    line-height: 178px;
    text-align: center;
  }
  .avatar {
    width: 178px;
    height: 178px;
    display: block;
  }	

</style>