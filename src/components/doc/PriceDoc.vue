<template>
  <div>
    <!-- <app_menu></app_menu> -->
    <div class="container-xxl">
      <v-container grid-list-md >
        <v-layout row wrap>
          <v-flex md3>
            <MenuVertical active="3"></MenuVertical>
          </v-flex>
          <v-flex md9>
            <v-layout row wrap mx-4 class="text-cosmos-black leading-normal">
              <!-- ---------------- AQUI EMPIEZA EL CONTENIDO ----------------------------- -->
              <section class="w-full">
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12 d->
                    <span class="display-1 font-weight-black">Precios</span>
                  </v-flex>
                  <v-flex xs12 mt-3>
                    <List title="En esta página" :list="list"></List>
                  </v-flex>
                </v-layout>
              </section>
              <section id="newPrice">
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12 text-xs-left>
                    <span class="headline font-weight-bold">Nuevo Precio</span>
                  </v-flex>
                  <v-flex xs12 text-xs-left>
                    <p class="font-pha">
                      Crear un nuevo modelo de precio para tu ruta es indispensable para poder planificarla. Al fin de cada creación de ruta se pide si quieres crear un modelo de precios, si pinchaste que no querias o que te falta un modelo, este tutorial es para ti.
                    </p>
                    <figure>
                      <v-img :src="url+'static/img/doc/precios/tururuta_precio_nuevo2.png'" max-height="350" contain></v-img>
                      <figcaption>Pantalla principal de los precios</figcaption>
                    </figure>
                    <p>
                      Se tiene que pinchar Nuevo en el cuadro precios.
                    </p>
                    <figure>
                      <v-img :src="url+'static/img/doc/precios/tururuta_precio_nuevo1.png'" max-height="350" contain></v-img>
                      <figcaption>Otra manera de crear un precio</figcaption>
                    </figure>
                    <p class="font-pha">
                      Tienes que pinchar la ruta que quieres en Mis  Rutas. Ahí tienes que pinchar en la pestña precios y ahí elegir nuevo.
                    </p>
                    <figure>
                      <v-img :src="url+'static/img/doc/precios/tururuta_precio_nuevo3.png'" max-height="350" contain></v-img>
                      <figcaption>Segundo paso de creación de precios</figcaption>
                    </figure>
                    <p class="font-pha">
                      Escribir el nombre del grupo de precios que deseas. Por ejemplo, puedes nombrarlo Regular o Normal para precios corrientes. Para habilitar un tramo a la venta (que es lo mínimo para crear un grupo de precios), tienes que pinchar en el switch.
                    </p>
                    <figure>
                      <v-img :src="url+'static/img/doc/precios/tururuta_precio_nuevo4.png'" max-height="350" contain></v-img>
                      <figcaption>Tercer paso de creación de precios</figcaption>
                    </figure>
                    <p class="font-pha">
                      Cuando habilitaste tu tramo, tienes que llenar los precios pedidos. Para desactivar un grupo de precios, por ejemplo, para deshabilitar la venta en internet, tienes que hacer click la casilla morada. Si no tienes grupos de precios diferenciales en función del tipo de personas (tercera edad, niño, discapacitado), tienes que llenar todos los campos con el mismo precio. 
                      Cuando terminaste de llenar la información, pincha Crear Precios. 
                    </p>
                  </v-flex>
                </v-layout>
              </section>
              <section id="myPrice">
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12 text-xs-left>
                    <span class="headline font-weight-bold">Mis precios</span>
                  </v-flex>
                  <v-flex xs12 text-xs-left>
                    <p class="font-pha">
                      Para acceder a la pantalla siguiente tienes que pinchar Mis Rutas, pinchar sobre una ruta, e ir en la pestaña de precios.
                    </p>
                    <figure>
                      <v-img :src="url+'static/img/doc/precios/tururuta_precio_editar.png'" max-height="350" contain></v-img>
                      <figcaption>Pantalla principal de Mis Precios</figcaption>
                    </figure>
                    <p>
                      En est página se puede hacer:
                    </p>
                    <ul>
                      <li>Editar un modelo de precios</li>
                      <li>Eliminar un modelo de precios</li>
                      <li>Crear un nuevo modelo de precios</li>
                      <li>Ver la cantidad de modelos de precios que se tiene registrados</li>
                    </ul>
                    <p>
                      <span class="headline font-weight-bold">Editar o eliminar precios</span>
                    </p>
                    <p id="editPrice">
                      <h3>Editar</h3>
                    </p>
                    <p class="font-pha">
                      Para poder editar un modelo de precios tienes que ir al lugar donde se ven tus grupos de precios para una ruta dada.  Pincha EDITAR. Ahí podrás:
                    <ul>
                      <li>Habilitar un tramo para la venta en internet, pinchando la checkbox morada y llenando los precios</li>
                      <li>Habilitar un nuevo tramo a la venta pinchando el switch y llenando los precios.</li>
                    </ul>
                    </p>
                    <p>
                      Al fin de la actualización, no olvides de pinchar guardar.
                    </p>
                    <p></p>
                    <p id="deletePrice">
                      <h3>Eliminar</h3>
                    </p>
                    <p>
                      Para poder eliminar un modelo de precios tienes que ir al lugar donde se ven tus grupos de precios para una ruta dada. Ahí, al lado de cada modelo se encuentra el botón ELIMINAR. Te aparecerá un mensaje de aviso para preguntar si de verdad quieres eliminar tu gupo de precios, tendrás que pinchar el botón Aceptar.
                      Cuidado: tu ruta tiene que tener al mínimo un grupo de precios, sino ya no la podrás planificar. 
                    </p>
                  </v-flex>
                </v-layout>
              </section>
              <!-- /-------------------- AQUI TERMINA EL CONTENIDO ------------------------- -->
            </v-layout>
            <app_footer></app_footer>
          </v-flex>
        </v-layout>
      </v-container>
    </div>
  </div>
</template>
<script>
import app_menu from '../Menu'
import app_footer from './Footer'
import MenuVertical from './Menu'
import List from './List'
import { APP_NAME, URLWEB } from '../../app.config'
require('../../../static/css/style_doc.css')
export default {
  name: 'list-place-doc',
  components: {
    app_menu,
    app_footer,
    MenuVertical,
    List
  },
  data() {
    return {
      keyMenu: '1',
      url: URLWEB,
      list:[
        {name: 'Nuevo precio', href:'newPrice'},
        {name: 'Mis precios', href:'myPrice'},
        {name: 'Editar', href:'editPrice'},
        {name: 'Eliminar', href:'deletePrice'},

      ]
    }
  },
  filters: {

  },
  computed: {

  },
  watch: {},
  methods: {

  },
  created() {

  },
  mouted() {

  }
};

</script>
<style>
.doc-style: {}

</style>
