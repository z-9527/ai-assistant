import Iconfont from "@/components/icon-font";
import { Popover } from "antd";
import "./index.less";

export default function CustomerService() {
  return (
    <div className="customer-service">
      <Popover content={"您好，我是 AI 助手，帮你快速解决园区场景问题～"}>
        <Iconfont
          style={{ fontSize: 20, marginRight: 6 }}
          type="icon-top"
        ></Iconfont>
      </Popover>
    </div>
  );
}
