<template>
  <div class="w-full">
    <v-layout row wrap class="doc-style content">
    	<v-flex xs12>
        <h5 class="mb-16 font-sans-alt uppercase font-semibold tracking-wide text-proton-grey text-xs">{{title}}</h5>
        <ul class="list-reset leading-normal -mx-16">
          <li class="group border-solid border-b border-telluric-blue-opacity-10 group-hover" v-for="item, index in list">
            <a class="flex2 justify-between items-center py-8 text-telluric-blue  text-cosmos-black  no-underline" :href="'#'+item.href">
              <span class="font-weight-regular">{{index + 1}}. {{item.name}}</span>
              <span class="flex-no-grow flex-no-shrink h-4 opacity-50 fill-current">
                <v-icon size=9>arrow_forward_ios</v-icon>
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
    }
  }
};
</script>
