import Iconfont from "@/components/icon-font";
import { Input } from "antd";
import "./index.less";
import { useEffect, useState } from "react";

export default function CustomerService() {
  const { TextArea } = Input;
  const [isDeep, setIsDeep] = useState(false);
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
      <div className="input-wrapper">
        <div className="input-content">
          <TextArea placeholder="向云晤小犀发消息~" autoSize />
          <div className="input-send">
            <span className={isDeep ? "btn active" : "btn"}>
              <Iconfont
                type="icon-shezhibeifen"
                style={{ marginRight: 4 }}
              ></Iconfont>
              深度思考
            </span>
            <Iconfont
              type="icon-xiangyoujiantou"
              style={{ cursor: "pointer" }}
            ></Iconfont>
          </div>
        </div>
      </div>
    </div>
  );
}
