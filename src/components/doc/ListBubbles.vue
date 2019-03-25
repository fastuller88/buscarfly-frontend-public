<template>
  <div class="w-full">
    <v-layout row wrap class="doc-style content">
    	<v-flex xs12>
        <h5 class="mb-16 font-sans-alt uppercase font-semibold tracking-wide text-proton-grey text-xs">{{title}}</h5>
        <ul class="list-reset leading-normal -mx-16">
          <li class="group border-solid border-b border-telluric-blue-opacity-10 curretColor" v-for="item, index in list" @mouseover="mouseOver(item)"  @mouseleave="mouseLeave(item,$event)">
            <a class="flex2 justify-between items-center py-8 text-telluric-blue hover:text-cosmos-black group-hover:shift-x-4 transition-fast-out no-underline curretColor">
             <span class="font-weight-regular"> <span class="ind curretColor">{{index + 1}}</span><span class="ml-2" v-html="item.text"></span></span>
              <span class="flex-no-grow flex-no-shrink h-4 opacity-50 fill-current">
               
              </span>
            </a>
          </li>
        </ul>
      </v-flex>
    </v-layout>
  </div>
</template>
<script>
require('../../../static/css/style_doc.css');
export default {
  props: ['title', 'list'],
  data() {
    return {
      cssOver : `ind-focus`,
      cssLeave : `ind`,
      curretCss: 'ind',
      curretColor: "primary"
    }
  },
  methods:{
    mouseOver(item){
      // console.log(item)
      document.getElementById(item.idBubble).className = this.cssOver;
      this.curretColor = "greengit--text"
      this.curretCss = this.cssOver;

    },
    mouseLeave(item, event){
      document.getElementById(item.idBubble).className = this.cssLeave;
      this.curretCss = this.cssLeave;
      this.curretColor = "gris--text"
    }
  }
};
</script>
<style scoped>
.ind-focus {
  display: inline-block;
  padding: 6px 9px;
  font-size: 14px;
  font-weight: bold;
  line-height: 1;
  color: #fff;
  border-radius: 20px;
  background: #5468FF;
  border: 1px solid #5468FF;

}
.ind {
  display: inline-block;
  padding: 6px 9px;
  font-size: 14px;
  font-weight: bold;
  line-height: 1;
  color: #fff;
  border-radius: 20px;
  opacity: .4 ! important;
  background: #ccc;
  border: 1px solid #aaa;

}
/*.curretColor:hover{
  background: #ccc;
  opacity: .1 ! important;  
  color:#5468FF ! important;
}
*/
.curretColor:hover{
  color:#5468FF ! important;
}

.curretColor:hover .ind{
  display: inline-block;
  padding: 6px 9px;
  font-size: 14px;
  font-weight: bold;
  line-height: 1;
  color: #fff;
  border-radius: 20px;
  background: #5468FF;
  border: 1px solid #5468FF;
  opacity: 1 ! important;
}


</style>