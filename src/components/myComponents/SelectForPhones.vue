<template>
  <div>
    <div v-if="$vuetify.breakpoint.mdAndDown">
      <v-text-field @focus="openSelectPhone" @click:append="hanlderAppend" :append-icon="append" v-model="name" :placeholder="placeholder" :prepend-inner-icon="prepend" color="primary" outline single-line hide-details></v-text-field>
    </div>
    <div v-else>
      <v-select full-width @click:append="hanlderAppend" return-object outline single-line hide-details item-value="name" item-text="name" :items="data" v-model="newValue" :placeholder="placeholder" autocomplete no-data-text="Sin resultados" :append-icon="append" dense>
        <template slot="no-data">
          <v-list-tile>
            <v-list-tile-title>
              Sin resultados
            </v-list-tile-title>
          </v-list-tile>
        </template>
        <template slot="item" slot-scope="{ item, tile }">
          <v-list-tile-avatar class="headline font-weight-light white--text">
            <v-icon height="30" color="textpres2">{{item.type == 'city' ? 'fas fa-map-marker-alt' : item.type == 'Terminal Terrestre' ? 'fas fa-bus' : item.type == 'Aeropuerto' ? 'fas fa-plane' : item.type == 'Estacion' ?' fas fa-train' : item.type == 'Oficina' ? 'fas fa-store-alt' : item.type = 'Parada' ? 'fas fa-street-view' : ''}}</v-icon>
          </v-list-tile-avatar>
          <v-list-tile-content>
            <v-list-tile-title class="subheading textpres2--text" v-text="item.name"></v-list-tile-title>
          </v-list-tile-content>
          <v-list-tile-action>
            <small class="gris--text">{{item.country}}</small>
          </v-list-tile-action>
        </template>
      </v-select>
    </div>
    <v-dialog v-model="dialogSelect" v-if="$vuetify.breakpoint.mdAndDown" fullscreen hide-overlay transition="slide-x-reverse-transition">
      <v-card>
        <div class="elevation-2">
          <v-text-field ref="phoneFlied" @click:prepend-inner="closeDialog" class="textbox-phone" v-model="searchInput" block outline single-line hide-details>
            <template v-slot:prepend-inner class="mt-1">
              <v-layout style="margin-top:-9px" row wrap align-center justfi-center>
                <v-btn large flat icon class="ma-0">
                  <v-icon large color="grey lighten-1" @click="closeDialog">arrow_back_ios</v-icon>
                </v-btn>
              </v-layout>
            </template>
          </v-text-field>
        </div>
        <v-list one-line>
          <template v-for="(item, index) in dataFlex">
            <v-list-tile class="headline font-weight-light white--text py-1 px-3" @click="handlerSelectedItem(item)">
              <v-flex xs1 pr-1>
                <v-icon height="30" color="textpres2">{{item.type == 'city' ? 'fas fa-map-marker-alt' : item.type == 'Terminal Terrestre' ? 'fas fa-bus' : item.type == 'Aeropuerto' ? 'fas fa-plane' : item.type == 'Estacion' ?' fas fa-train' : item.type == 'Oficina' ? 'fas fa-store-alt' : item.type = 'Parada' ? 'fas fa-street-view' : ''}}</v-icon>
              </v-flex>
              <div class="ml-3">
                <span class="subheading font-weight-bold textpres2--text">{{item.name}}</span>
              </div>
            </v-list-tile>
            <v-divider class="mx-4"></v-divider>
          </template>
        </v-list>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
import { _ } from 'underscore';
export default {
  props: ['data', 'value', 'prepend', 'placeholder', 'loading', 'append'],
  data() {
    return {
      dialogSelect: false,
      dataFlex: '',
      name: '',
      searchInput: '',
    }
  },
  watch: {
    '$route'(to, from) {
      // console.log(to)
      let isOpen = to.query.dialog;
      if (isOpen !== "true")
        this.closeDialog(false);
    },
    searchInput(val) {
      this.applyFilters(val)
    },
    value(val) {
      this.name = val ? val.name : '';
    }
  },
  computed: {
    newValue: {
      get() {
        return this.value
      },
      set(newValue) {
        this.name = this.value ? this.value.name : '';
        // console.log("vamos a sert " + newValue)
        this.$emit('input', newValue)

      }
    },
  },
  methods: {
    closeDialog(back = true) {
      this.dialogSelect = false;
      if (back)
        this.$router.go(-1)
    },
    hanlderAppend() {
      // console.log("inicio cambios")
      this.$emit("appendEvent", false);
    },

    handlerSelectedItem(item) {
      this.newValue = item;
      this.name = item.name;
      this.closeDialog();

    },
    openSelectPhone() {
      // console.log(this.value)
      this.$router.push("?dialog=true");
      this.searchInput = this.value ? this.value.name : '';
      this.$refs.phoneFlied.focus()
      this.dialogSelect = true;
    },
    applyFilters(val) {
      if (!_.isObject(val)) {
        this.dataFlex = _.filter(this.data, d => {
          return d.name.toLowerCase().indexOf(val.toLowerCase()) > -1;
        });
      }
    }
  },
  created: function() {
    // console.log("iniciando mi cimpon")
    this.dataFlex = this.data;
    //console.log(this.selected)
    //console.log(this.val)

  },
  mounted() {

  }
};

</script>
<style scoped>
.theme--light.v-text-field--outline>.v-input__control>.v-input__slot:hover {
  border: 1px solid #fff ! important;
}

/*.theme--light.v-icon {
  color: #a1a9c3 ! important;
}
*/
.v-menu__content {
  z-index: 99999 ! important;
}

.theme--light.v-text-field--outline>.v-input__control>.v-input__slot {
  /*border: 1.2px solid rgba(0, 0, 0, .08) ! important;*/
  border: 1px solid #fff ! important;
  border-radius: 8px ! important;
  background-color: #f1f2f6 ! important;
}


.v-list--dense .v-list__tile:not(.v-list__tile--avatar) {
  height: 50px ! important;
  border-bottom: 1px solid rgba(0, 0, 0, .1) ! important
}

.v-input__prepend-inner{
  margin-top: 12px ! important;
}
</style>
