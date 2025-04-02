import React, { useEffect, useState } from "react";
import classnames from "classnames";
import { Input, Button } from "antd";
import { useChat } from "@ai-sdk/react";
import Iconfont from "@/components/icon-font";
import "./index.less";

interface InputBoxProps {
  className?: string;
  style?: React.CSSProperties;
  showTopBtn?: boolean;
}

export default function InputBox(props: InputBoxProps) {
  const { className, style, showTopBtn = true } = props;

  const { TextArea } = Input;
  const [isDeep, setIsDeep] = useState(false);

  const { messages, input, handleInputChange, handleSubmit, append } = useChat({
    api: "/api/assistant/stream/e4513015-44db-402c-9601-1175fa616ab0",
    experimental_prepareRequestBody: (options) => {
      console.log(options);
      // 只取最后一条消息
      const latestMessage = options.messages.slice(-1)[0];
      return {
        id: options.id,
        messages: [latestMessage], // 仍保持 messages 数组格式
      };
    },
  });

  return (
    <footer
      className={classnames("input-box-wrapper", className)}
      style={style}
    >
      {showTopBtn ? (
        <div className="opera-buttons">
          <Button type="default" icon={<Iconfont type="icon-rengongfuwu" />}>
            人工服务
          </Button>
          <Button type="default" icon={<Iconfont type="icon-jieshuduihua" />}>
            结束对话
          </Button>
        </div>
      ) : (
        ""
      )}
      <div className="input-wrapper">
        <div className="input-content">
          <TextArea
            placeholder="向云晤小犀发消息~"
            value={input}
            autoSize
            onChange={handleInputChange}
          />
          <div className="input-send">
            <span
              className={isDeep ? "btn active" : "btn"}
              onClick={() => setIsDeep(!isDeep)}
            >
              <Iconfont
                type="icon-shendusikao"
                style={{ marginRight: 4 }}
              ></Iconfont>
              深度思考
            </span>
            <img
              src={
                input
                  ? "https://img.alicdn.com/imgextra/i3/O1CN01JT4Wmt1GtUN1K6ych_!!6000000000680-2-tps-45-44.png"
                  : "https://img.alicdn.com/imgextra/i3/O1CN01qTrIGe24smXywcLXb_!!6000000007447-2-tps-44-44.png"
              }
              alt=""
              style={{ cursor: "pointer", width: "24px" }}
              onClick={handleSubmit}
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
