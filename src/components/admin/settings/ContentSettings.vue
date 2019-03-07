<template>
  <div id="companySettings">
    <Menu></Menu>
    <div class="container-lg">
      <v-container grid-list-md>
        <v-layout row wrap >
          <v-flex md3>
            <MenuVertical active="3"></MenuVertical>
          </v-flex>
          <v-flex md9>
            <v-layout row wrap ml-3>
            <v-flex xs12>
              <div class="subhead">
                <span class="headline">Términos del Servicio</span><br/>
                <span class="gris--text">Detalla los términos y condiciones de tu servicio de transporte</span>
              </div>
            </v-flex>
            <v-flex xs12 mb-4>
              <v-divider></v-divider>
            </v-flex>
            <v-flex md12>
               <v-layout row wrap>
                <v-flex md12>
                    <v-layout row wrap >
                      <v-flex xs12>
                      <editor-menu-bar :editor="editor">
                       <div class="menubar ma-0" slot-scope="{ commands, isActive }">
                            <button
                              class="menubar__button"
                              :class="{ 'is-active': isActive.bold() }"
                              @click="commands.bold"
                            >
                              <v-icon>format_bold</v-icon>
                            </button>

                            <button
                              class="menubar__button"
                              :class="{ 'is-active': isActive.italic() }"
                              @click="commands.italic"
                            >
                               <v-icon>format_italic</v-icon>
                            </button>
<!--
                            <button
                              class="menubar__button"
                              :class="{ 'is-active': isActive.strike() }"
                              @click="commands.strike"
                            >
                              <icon name="strike" />
                            </button> -->

                            <button
                              class="menubar__button"
                              :class="{ 'is-active': isActive.underline() }"
                              @click="commands.underline"
                            >
                              <v-icon>format_underlined</v-icon>
                            </button>

<!--                             <button
                              class="menubar__button"
                              :class="{ 'is-active': isActive.code() }"
                              @click="commands.code"
                            >
                              <icon name="code" />
                            </button> -->

                            <button
                              class="menubar__button"
                              :class="{ 'is-active': isActive.paragraph() }"
                              @click="commands.paragraph"
                            >
                              <v-icon>title</v-icon>
                            </button>

                            <button
                              class="menubar__button"
                              :class="{ 'is-active': isActive.heading({ level: 1 }) }"
                              @click="commands.heading({ level: 1 })"
                            >
                              <v-icon large>fas fa-heading</v-icon>
                            </button>

                            <button
                              class="menubar__button"
                              :class="{ 'is-active': isActive.heading({ level: 2 }) }"
                              @click="commands.heading({ level: 2 })"
                            >
                              <v-icon medium>fas fa-heading</v-icon>
                            </button>

                            <button
                              class="menubar__button"
                              :class="{ 'is-active': isActive.heading({ level: 3 }) }"
                              @click="commands.heading({ level: 3 })"
                            >
                             
                              <v-icon small>fas fa-heading</v-icon>
                            </button>

                            <button
                              class="menubar__button"
                              :class="{ 'is-active': isActive.bullet_list() }"
                              @click="commands.bullet_list"
                            >
                              <v-icon >format_list_bulleted</v-icon>
                            </button>

                            <button
                              class="menubar__button"
                              :class="{ 'is-active': isActive.ordered_list() }"
                              @click="commands.ordered_list"
                            >
                              <v-icon >format_list_numbered</v-icon>
                            </button>

<!--                             <button
                              class="menubar__button"
                              :class="{ 'is-active': isActive.blockquote() }"
                              @click="commands.blockquote"
                            >
                              <icon name="quote" />
                            </button>
 -->
        <!--                     <button
                              class="menubar__button"
                              :class="{ 'is-active': isActive.code_block() }"
                              @click="commands.code_block"
                            >
                              <icon name="code" />
                            </button> -->

                            <button
                              class="menubar__button"
                              @click="commands.horizontal_rule"
                            >
                              <v-icon>remove</v-icon>
                              
                            </button>

                            <button
                              class="menubar__button"
                              @click="commands.undo"
                            >
                               <v-icon>undo</v-icon>
                            </button>

                            <button
                              class="menubar__button"
                              @click="commands.redo"
                            >
                                <v-icon>redo</v-icon>
                            </button>
                       </div>
                       </editor-menu-bar>
                     </v-flex>
                     <v-flex xs12>
                       <v-divider></v-divider>
                     </v-flex>
                     <v-flex xs12 mt-3>                       
                        <editor-content class="editor__content fokus" :editor="editor" />
                      </v-flex>
                     <v-flex xs12  mt-4>
                       <v-divider></v-divider>
                     </v-flex>                      
                      <v-flex xs12 mt-3>
                        <v-btn  @click="updateInfoCompany" class="button-completion">Actualizar información</v-btn>
                      </v-flex>

                    </v-layout>
                </v-flex>
               </v-layout>

            </v-flex>
            </v-layout>
          </v-flex>
        </v-layout>
      </v-container>
    </div>
  </div>
</template>
<script>
// import ViewCardRoute from './ViewCardRoute'
import Menu from '../MainMenu'
import MenuVertical from './Menu'
import axios from 'axios'
import {APIENDPOINT, APP_NAME, HTTP, MBOX_ACC_TOKEN } from '../../../app.config'
import { Editor, EditorContent, EditorMenuBar } from 'tiptap'
import {
  Blockquote,
  CodeBlock,
  HardBreak,
  Heading,
  HorizontalRule,
  OrderedList,
  BulletList,
  ListItem,
  TodoItem,
  TodoList,
  Bold,
  Code,
  Italic,
  Link,
  Strike,
  Underline,
  History,
} from 'tiptap-extensions'
import store from '../../../store'
require('../../../../static/css/style.css')
var _ = require('lodash')
export default {
  name: 'list-unity-company',
  components: {
    Menu,
    EditorContent,
    EditorMenuBar,
    MenuVertical,
    EditorContent
  },
  data() {
    return {
      APP_NAME: APP_NAME,
      json: '',
      html:'',
      data: null,
      dialog: false,
      companyId: null,
      rules: {
        email_notifications: [{ type: "email", message: 'Correo inválido' }],
        email_support: [{ type: "email", message: 'Correo inválido' }],
        //web: [{ type: "web", message: 'Web inválida' }],
      },
     editor: new Editor({
        extensions: [
          new Blockquote(),
          new BulletList(),
          new CodeBlock(),
          new HardBreak(),
          new Heading({ levels: [1, 2, 3] }),
          new HorizontalRule(),
          new ListItem(),
          new OrderedList(),
          new TodoItem(),
          new TodoList(),
          new Bold(),
          new Code(),
          new Italic(),
          new Link(),
          new Strike(),
          new Underline(),
          new History(),
        ],
        content: `
          <h2>
           Términos del servicio
          </h2>
          <p>
            Términos legales del uso de tu servicio de transporte
          </p>
          <blockquote>
            Esto solo es una plantilla todo del texto puede ser modificado y con tu formato
          </blockquote>
        `,
        onUpdate: ({ getJSON, getHTML }) => {
          this.json = getJSON()
          this.html = getHTML()
        },        
      },

      ),
    }

  },
  filters: {

  },
  computed: {

  },
  watch: {
  },
  methods: {
    showInfo(message){
      this.$notify({
        title: "Exitoso",
        message: message,
        type: "success"
        // offset: 50,
        // position: 'top-left'
      });
    },
    updateInfoCompany() {
      console.log(this.editor.content)
          let data = {
            id: this.data._id,
            data: {
              terms_service: this.html

            }
          }
          HTTP.post('admin/company', data)
            .then(response => {
              console.log(response)
              this.showInfo("Cambios realizados");
            }).catch(e=>{
              this.$store.dispatch('emitError', e);
            });
    },
    loadData() {
      this.$Progress.start();
      HTTP.get('admin/company/' + this.companyId)
        .then(response => {
          this.data = response.data.company
          let contenido = `
          <h2>
           Términos del servicio
          </h2>
          <p>
            Términos legales del uso de tu servicio de transporte
          </p>
          <blockquote>
            Esto solo es una plantilla todo del texto puede ser modificado y con tu formato
          </blockquote>
        `;
          contenido = this.data.terms_service ?  this.data.terms_service : contenido;
          this.editor.setContent(contenido);
          this.$Progress.finish();
        }).catch(e => {
          console.log(e)
          this.$Progress.fail();
        });
    }
  },
  created() {
    this.companyId = localStorage.getItem('companyId')
    this.loadData();

  },
  mouted() {

  },
  beforeDestroy() {
    this.editor.destroy()
  }
};
</script>
<style scoped>

.fokus:focus {
  outline: none ! important;
  color: transparent ! !important;
  border: 0px;
}
*::before, *::after {
  box-sizing: border-box !important;
}
h1, h2, h3, p, ul, ol, pre, blockquote {
  margin: 1rem 0;
}
h1:first-child, h2:first-child, h3:first-child, p:first-child, ul:first-child, ol:first-child, pre:first-child, blockquote:first-child {
  margin-top: 0;
}
h1:last-child, h2:last-child, h3:last-child, p:last-child, ul:last-child, ol:last-child, pre:last-child, blockquote:last-child {
  margin-bottom: 0;
}
h1, h2, h3 {
  line-height: 1.3;
}
.button {
  font-weight: bold;
  display: inline-flex;
  background: transparent;
  border: 0;
  color: #000;
  padding: 0.2rem 0.5rem;
  margin-right: 0.2rem;
  border-radius: 3px;
  cursor: pointer;
  background-color: rgba(0, 0, 0, 0.1);
}

.editor {
  position: relative;
  max-width: 30rem;
  margin: 0 auto 5rem auto;
}
.editor__content {
  word-wrap: break-word;
}
.editor__content * {
  caret-color: currentColor;
}
.editor__content pre {
  padding: 0.7rem 1rem;
  border-radius: 5px;
  background: #000;
  color: #fff;
  font-size: 0.8rem;
  overflow-x: auto;
}
.editor__content pre code {
  display: block;
}
.editor__content p code {
  display: inline-block;
  padding: 0 0.4rem;
  border-radius: 5px;
  font-size: 0.8rem;
  font-weight: bold;
  background: rgba(0, 0, 0, 0.1);
  color: rgba(0, 0, 0, 0.8);
}
.editor__content ul, .editor__content ol {
  padding-left: 1rem;
}
.editor__content li > p, .editor__content li > ol, .editor__content li > ul {
  margin: 0;
}
.editor__content a {
  color: inherit;
}
.editor__content blockquote {
  border-left: 3px solid rgba(0, 0, 0, 0.1);
  color: rgba(0, 0, 0, 0.8);
  padding-left: 0.8rem;
  font-style: italic;
}
.editor__content blockquote p {
  margin: 0;
}
.editor__content img {
  max-width: 100%;
  border-radius: 3px;
}
.editor__content table {
  border-collapse: collapse;
  table-layout: fixed;
  width: 100%;
  margin: 0;
  overflow: hidden;
}
.editor__content table td, .editor__content table th {
  min-width: 1em;
  border: 2px solid #ddd;
  padding: 3px 5px;
  vertical-align: top;
  box-sizing: border-box;
  position: relative;
}
.editor__content table td > *, .editor__content table th > * {
  margin-bottom: 0;
}
.editor__content table th {
  font-weight: bold;
  text-align: left;
}
.editor__content table .selectedCell:after {
  z-index: 2;
  position: absolute;
  content: "";
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  background: rgba(200, 200, 255, 0.4);
  pointer-events: none;
}
.editor__content table .column-resize-handle {
  position: absolute;
  right: -2px;
  top: 0;
  bottom: 0;
  width: 4px;
  z-index: 20;
  background-color: #adf;
  pointer-events: none;
}
.editor__content .tableWrapper {
  margin: 1em 0;
  overflow-x: auto;
}
.editor__content .resize-cursor {
  cursor: ew-resize;
  cursor: col-resize;
}

.editor__content:focus{
  outline: none !important;
  color: transparent ! !important;  
}

.menubar {
  margin-bottom: 1rem;
  transition: visibility 0.2s 0.4s, opacity 0.2s 0.4s;
}
.menubar.is-hidden {
  visibility: hidden;
  opacity: 0;
}
.menubar.is-focused {
  visibility: visible;
  opacity: 1;
  transition: visibility 0.2s, opacity 0.2s;
}
.menubar__button {
  font-weight: bold;
  display: inline-flex;
  background: transparent;
  border: 0;
  color: #000;
  padding: 0.2rem 0.5rem;
  margin-right: 0.2rem;
  border-radius: 3px;
  cursor: pointer;
}
.menubar__button:hover {
  background-color: rgba(0, 0, 0, 0.05);
}
.menubar__button.is-active {
  background-color: rgba(0, 0, 0, 0.1);
}


</style>
