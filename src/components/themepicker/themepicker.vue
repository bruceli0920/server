<template>
  <el-dropdown class="el-dropdown" trigger="hover">
    <div>
      <svg-icon icon-class="themepicker" class="themepicker-svg" />
    </div>
    <el-dropdown-menu slot="dropdown" class="user-dropdown">
      <el-dropdown-item
        v-for="(theme, index) in droplist"
        :key="index"
        @click.native="themeChoose(index)"
      >
        <span style="display: block"> {{ theme }} </span>
      </el-dropdown-item>
    </el-dropdown-menu>
  </el-dropdown>
</template>

<script>
export default {
  name: 'Themepicker',
  data() {
    return {
      droplist: [
        ' 主题一(蓝田生玉) ',
        ' 主题二(紫气东来) ',
        ' 主题三(绿草如茵) ',
        ' 主题四(青出于蓝) '
      ],
      theme1: {
        '--menuActiveText': '#B06AB3',
        '--subMenuActiveText': '#4568DC',
        '--transColor1': '#4568DC',
        '--transColor2': '#B06AB3'
      },
      theme2: {
        '--menuActiveText': '#80B0D8',
        '--subMenuActiveText': '#BF74B7',
        '--transColor1': '#BF74B7',
        '--transColor2': '#80B0D8'
      },
      theme3: {
        '--menuActiveText': '#60C363',
        '--subMenuActiveText': '#2E61BF',
        '--transColor1': '#2E61BF',
        '--transColor2': '#60C363'
      },
      theme4: {
        '--menuActiveText': '#97DEE7',
        '--subMenuActiveText': '#ACB6E5',
        '--transColor1': '#ACB6E5',
        '--transColor2': '#97DEE7'
      }
    }
  },
  computed: {
    elColor() {
      return document.getElementsByTagName('body')[0]
    }
  },
  methods: {
    fromHexToRgba(color, a) {
      /*
        summary:
          将css的属性值，转变为rgb格式的对像
        "#fff"  -> 0xfff
        长度为4， 一个字符占用代表一个属性, 0x10 === 16（2的4次方，即1后面4个0) === 1 0000, 那么一个f 为 1111
        占位符为 mask = 1111, 用于占住后四位(&用于保留后四位的值), 其它高位清零
        每一次遍历都从后四位开始，所以先获取到 b值，难后移动4位，在获取到 g, 在移动4位，获取到 r
        获取b属性：
        0000 1111 1111 1111 & 0000 0000 0000 1111 (这里只列举出16位, 正常的是32位)
        0000 0000 0000 1111 b保存到变量 c
        0000 1111 1111 1111 >> 4, -> 0000 0000 1111 1111
        获取g属性
        0000 0000 1111 1111 & 0000 0000 0000 1111
        0000 0000 0000 1111 获得到g的值，保存到变量 c
        在移四位，获取r的值
        "ffffff" -> 0xffffff
        长度为8，每两个字符代表一个函数 0xff = 1111 1111
        每次获取后8位，刚好代表颜色值
      */
      const t = {}
      const bits = (color.length === 4) ? 4 : 8 // 如果是shorthand， #fff, 那么bits为4位, 每一位代表的个属性, 其它的为8位 每两位代表一个属性 #ffffff00
      const mask = (1 << bits) - 1 // 表示字节占位符， 向左移4位或8位，var a = (1 << 4 ) - 1 -> 10000 - 1,  a.toString(2); // 1111，或者 8位的 1111 1111
      color = Number('0x' + color.substr(1)) // #ff0000 转变为16进制0xff0000;
      if (isNaN(color)) {
        return null // Color
      }
      ['b', 'g', 'r'].forEach(function(x) {
        const c = color & mask
        color >>= bits
        t[x] = bits === 4 ? 17 * c : c // 0xfff，一个f应该代表 255, 应该当[0-255]，按15等份划分，每一等份间隔 17。 所以获得的值需要乘以17, 才能表示rgb中255的值
      })
      t.a = a
      return t	// Color
    },

    themeChoose(index) {
      index++
      const theme = eval('this.theme' + index)
      const rgba1 = this.fromHexToRgba(theme['--transColor1'], 1)
      const rgba2 = this.fromHexToRgba(theme['--transColor2'], 1)
      this.copyToTheme(theme, rgba1, rgba2)

      Object.keys(theme).forEach(key => {
        const value = theme[key]
        return this.elColor.style.setProperty(key, value)
      })
    },

    copyToTheme(theme, rgba1, rgba2) {
      theme['--red1'] = rgba1.r
      theme['--green1'] = rgba1.g
      theme['--blue1'] = rgba1.b
      theme['--red2'] = rgba2.r
      theme['--green2'] = rgba2.g
      theme['--blue2'] = rgba2.b
    }
  }
}
</script>

<style lang="scss" scoped>
@import "~@/styles/themes.scss";

.themepicker-svg {
  width: 20px !important;
  height: 20px !important;
  color: #fff;
  cursor: pointer;
  &:hover {
    color: #c4c4c4;
  }
}
</style>
