<template>
  <editor v-model="content" tag-name="div" :init="init" />
  <choose-image :limit="9" ref="ChooseImageRef"></choose-image>
</template>

<script setup>
import Editor from "@tinymce/tinymce-vue";
import ChooseImage from '@/components/ChooseImage.vue'
import { ref, watch } from "vue"

const props = defineProps({
  modelValue: String,
})

const emit = defineEmits(["update:modelValue"])

const ChooseImageRef = ref(null)

const init = {
  language: "zh_CN",
  language_url: '/tinymce/langs/zh_CN.js',
  menubar: false,
  autoresize_bottom_margin: 50,
  max_height: 500,
  min_height: 400,
  toolbar_mode: "none",
  plugins:
    "wordcount visualchars visualblocks searchreplace save quickbars preview pagebreak nonbreaking media insertdatetime importcss image help fullscreen directionality codesample code charmap link code table lists advlist anchor autolink autoresize autosave",
  toolbar:
    "formats undo redo fontsizeselect fontselect ltr rtl searchreplace imageUpload|outdent indent aligncenter alignleft alignright alignjustify lineheight  underline quicklink h2 h3 blockquote numlist bullist table removeformat forecolor backcolor bold italic  strikethrough link preview fullscreen help",
  content_style: "p {margin: 5px 0; font-size: 14px}",
  fontsize_formats: "12px 14px 16px 18px 24px 36px 48px 56px 72px",
  font_formats:
    "微软雅黑=Microsoft YaHei,Helvetica Neue,PingFang SC,sans-serif;苹果苹方=PingFang SC,Microsoft YaHei,sans-serif;宋体=simsun,serif;仿宋体=FangSong,serif;黑体=SimHei,sans-serif;Arial=arial,helvetica,sans-serif;Arial Black=arial black,avant garde;Book Antiqua=book antiqua,palatino;",
  branding: false,
  elementpath: false,
  resize: false,
  statusbar: false,
  images_upload_handler: function (blobInfo, success) {
    var reader = new FileReader();
    reader.readAsDataURL(blobInfo.blob());
    reader.onload = function () {
      success(this.result);
    };
  },
  setup: (editor) => {
    editor.ui.registry.addButton('imageUpload', {
      tooltip: '插入图片',
      icon: 'image',
      onAction: (e) => {
        ChooseImageRef.value.open((data) => {
          data.forEach(url => {
            editor.insertContent(`&nbsp;<img src="${url}" style="width:100%;">&nbsp;`)
          })
        })
      }
    })
  }
};
const revert_data = (d) => {
  emit("update:modelValue", d);
}

const content = ref(props.modelValue)

watch(props, (newVal) => content.value = newVal.modelValue)

watch(content, (newVal) => revert_data(newVal))
</script>
<style>
.tox-tinymce-aux {
  z-index: 9999 !important;
}
</style>
