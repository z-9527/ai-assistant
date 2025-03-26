import { createFromIconfontCN } from "@ant-design/icons";

//scriptUrl替换为自己项目的font-icon,下面的链接只是演示作用，自行删除
const IconFont = createFromIconfontCN({
  scriptUrl: [
    "//at.alicdn.com/t/a/font_2811557_0emc5uqj1ldb.js", // wxb
    "//at.alicdn.com/t/a/font_4282184_179ir2su7vg.js", // 品牌保护
  ], // 在 iconfont.cn 上生成
});

export default IconFont;
