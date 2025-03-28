import Iconfont from "@/components/icon-font";
import { Popover } from "antd";
import "./index.less";
import { useEffect } from "react";

export default function CustomerService() {
  const handleMsg = (event: any) => {
    // 必须验证消息来源！！！
    if (event.origin !== "http://localhost:3333") return;

    console.log("Received:", event.data);
    // 可回复消息
    // event.source.postMessage({ type: "ACK" }, event.origin);
  };
  useEffect(() => {
    window.addEventListener("message", (event) => handleMsg(event));
    return window.removeEventListener("message", (event) => handleMsg(event));
  }, []);

  const postMsg = () => {
    // 明确指定父页面的 origin（重要！）
    window.parent.postMessage(
      {
        msg: "这是 iframe 传递的消息",
      },
      "http://localhost:3333"
    );
  };
  return (
    <div className="customer-service">
      <Popover content={"您好，我是 AI 助手，帮你快速解决园区场景问题～"}>
        <Iconfont
          style={{ fontSize: 20, marginRight: 6 }}
          type="icon-top"
          onClick={postMsg}
        ></Iconfont>
      </Popover>
    </div>
  );
}
