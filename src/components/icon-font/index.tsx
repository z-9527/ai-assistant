import { createFromIconfontCN } from "@ant-design/icons";

//scriptUrl替换为自己项目的font-icon,下面的链接只是演示作用，自行删除
const IconFont = createFromIconfontCN({
  scriptUrl: [
    "//at.alicdn.com/t/a/font_949990_u8kn7qfovn.js", // 产业园
  ], // 在 iconfont.cn 上生成
});

export default IconFont;
