import "./index.less";
import { useEffect, useState } from "react";
import { Tooltip } from "antd";
import Iconfont from "@/components/icon-font";
import InputBox from "@/components/input-box";
import MessageView from "@/components/message-view";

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
    <div className="customer-service-default">
      <div className="top-title">
        <div className="opera-button">
          <Iconfont type="icon-kaiqixinduihua" />
          <Tooltip title="历史记录">
            <Iconfont type="icon-lishijilu1" />
          </Tooltip>
          <Iconfont type="icon-quxiao2" />
        </div>
      </div>
      <MessageView />
      <InputBox />
    </div>
  );
}
