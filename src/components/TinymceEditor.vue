<template>
  <editor v-model="content" tag-name="div" :init="init" />
  <ChooseImage :preview="false" ref="chooseImageRef" :limit="9"></ChooseImage>
</template>

<script setup>
import Editor from "@tinymce/tinymce-vue";
import ChooseImage from '@/components/ChooseImage.vue'
import { ref, watch } from "vue"
import { useUserStore } from '@/store/user.js'
import { updateFileInternet } from '@/api/image'

const props = defineProps({
  modelValue: String,
})

const emit = defineEmits(["update:modelValue"])
const chooseImageRef = ref(null)

const init = {
  language: "zh_CN",
  language_url: '/tinymce/langs/zh_CN.js',
  menubar: false,
  autoresize_bottom_margin: 50,
  max_height: 500,
  min_height: 400,
  toolbar_mode: "none",
  plugins:
    "wordcount visualchars visualblocks searchreplace quickbars preview pagebreak nonbreaking media insertdatetime importcss image help fullscreen directionality codesample code charmap link code table lists advlist anchor autolink autoresize",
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
  images_upload_handler: function (blobInfo, success, failure) {
    const formData = new FormData()
    formData.append('img', blobInfo.blob(), blobInfo.filename())
    const userStore = useUserStore()
    fetch(updateFileInternet, {
      method: 'POST',
      headers: { token: userStore.token },
      body: formData
    }).then(res => res.json()).then(res => {
      success(res.url || res)
    }).catch(() => {
      failure('图片上传失败')
    })
  },
  setup: (editor) => {
    // 清除可能残留的 blob URL 内容
    Object.keys(localStorage).filter(k => k.startsWith('tinymce-autosave')).forEach(k => localStorage.removeItem(k))
    editor.ui.registry.addButton('imageUpload', {
      tooltip: '插入图片',
      icon: 'image',
      onAction() {
        chooseImageRef.value.open((data) => {
          data.forEach(url => {
            editor.insertContent(`<img src="${url}" style="width: 100%" />`)
          })
        }) 
      }
    })

  }
};
const revert_data = (d) => {
  emit("update:modelValue", d);
}

const sanitize = (html) => html?.replace(/<img[^>]*?src="blob:[^"]*"[^>]*?>/gi, '') || html
const content = ref(sanitize(props.modelValue))

watch(() => props.modelValue, (val) => {
  content.value = sanitize(val)
})

watch(content, (newVal) => revert_data(newVal))
</script>
<style>
.tox-tinymce-aux {
  z-index: 9999 !important;
}
</style>
