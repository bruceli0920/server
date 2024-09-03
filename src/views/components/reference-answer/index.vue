<template>
   <VueDragResize
        v-bind="customAttrs" 
        v-on="$listeners"
   >
       <div class="drag-resize-header">
            <div class="title-name">参考答案</div>
            <div class="title-icon" @click="handleClose"><i class="el-icon-close"></i> </div>
       </div>
       <div class="drag-resize-content">
            <div class="question-name">
                {{ `${data.orderNum || 1}、${data.title}(${data.score}分)` }}
            </div>
            <div class="answer-content">
                <!-- <editor-vue ref="editorVue" class="text" v-model="data.studentAnswer" :readonly="true"/> -->
                <editor-vue ref="editorVue" class="text" v-model="data[answerField]" :readonly="true"/>
            </div>
        </div>
   </VueDragResize>
</template>

<script>
import EditorVue from '@/views/operation/list/editor.vue'
import VueDragResize from 'vue-drag-resize'
export default {
    name: 'DraggableDialog',
    components: {
        VueDragResize,
        EditorVue,
    },
    props: {
        value: {
            type: Boolean,
            default: false
        },
        data: {
            type: Object,
            default: () => {}
        },
        answerField: {
            type: String,
            default: 'answer'
        }
    },
    
    data() {
        return {
            // 默认属性
            defaultAttrs: {
                isActive: true, // 组件处于活动状态
                w: 900, // 组件初始宽
                h: 600, // 组件初始高
                x: 200, // 组件初始位置X轴
                y: 200, // 组件初始位置y轴
                // dragHandle: '.drag-resize-header',
                // dragCancel: '.drag-resize-content',
                // preventActiveBehavior: true,
            }
        }
    },
    computed: {
        customAttrs() {
            return { ...this.defaultAttrs, ...this.$attrs }
        }
    },
    mounted() {
        this.initData()
    },
    methods: {
        handleClose() {
            this.$emit('on-close', false)
        },
        initData() {
            // 获取当前设备（浏览器）的宽高
            const currentWidth = document.body.clientWidth;
            const currentHeight = document.body.clientHeight;
            // 设置初始化位置居中
            this.defaultAttrs.x = (currentWidth - this.defaultAttrs.w) / 2
            this.defaultAttrs.y = (currentHeight - this.defaultAttrs.h) / 2
        }
    }
}
</script>

<style lang="scss" scoped>
.vdr {
    background-color: #FFFFFF;
    box-shadow: 0 1px 3px rgba(0, 0, 0, .3);
}
.vdr.active:before {
    outline: none;
}
::v-deep .vdr-stick {
    border-radius: 50%;
}
.drag-resize-header {
    width: 100%;
    height: 44px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 16px;
    border-bottom: 1px solid #DCDFE6;
    .title-name {
        flex: 1;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        font-size: 16px;
    }
    .title-icon {
        font-size: 16px;
        color: #909399;
        cursor: pointer;
    }
}
.drag-resize-content {
    height: calc(100% - 44px);
    display: flex;
    flex-direction: column;
    padding: 8px 24px 16px 24px;
    overflow: hidden;
    .question-name {
        line-height: 20px;
        font-size: 14px;
        margin-bottom: 16px;
        padding-right: 28px;
        position: relative;
        .full-screen {
            position: absolute;
            right: 0;
            top: 0;
            font-size: 20px;
            cursor: pointer;
        }
    }
    .answer-content {
        flex: 1;
        overflow: auto;
    }
}
</style>