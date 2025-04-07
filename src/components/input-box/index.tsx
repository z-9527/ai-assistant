import React, { useEffect, useState } from "react";
import classnames from "classnames";
import { Input, Button, Tooltip } from "antd";
import Iconfont from "@/components/icon-font";
import "./index.less";

interface InputBoxProps {
  className?: string;
  style?: React.CSSProperties;
  showTopBtn?: boolean;
  input: string;
  setInput: any;
  messages?: any;
  status: string;
  handleInputChange: any;
  handleSubmit: any;
}

export default function InputBox(props: InputBoxProps) {
  const {
    className,
    style,
    showTopBtn = true,
    input,
    setInput,
    messages,
    status,
    handleInputChange,
    handleSubmit,
  } = props;

  const { TextArea } = Input;
  const [isDeep, setIsDeep] = useState(false);

  const humanService = () => {
    setInput("人工服务");
  };

  // 点击人工服务时，出发自动提交
  useEffect(() => {
    if (input === "人工服务") {
      handleSubmit();
    }
  }, [input]);
  return (
    <footer
      className={classnames("input-box-wrapper", className)}
      style={style}
    >
      {showTopBtn ? (
        <div className="opera-buttons">
          <Button
            type="default"
            icon={<Iconfont type="icon-rengongfuwu" />}
            onClick={humanService}
          >
            人工服务
          </Button>
          {/* <Button type="default" icon={<Iconfont type="icon-jieshuduihua" />}>
            结束对话
          </Button> */}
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
            <Tooltip
              title={
                status === "streaming"
                  ? "停止生成"
                  : input
                  ? null
                  : "请输入你的问题"
              }
            >
              {status === "streaming" ? (
                <Iconfont
                  className="streaming-loading"
                  type="icon-tingzhishengcheng"
                />
              ) : (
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
              )}
            </Tooltip>
          </div>
        </div>
      </div>
    </footer>
  );
}
