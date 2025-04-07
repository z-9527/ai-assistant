import React from "react";
import classnames from "classnames";
import { Bubble } from "@ant-design/x";
import { Button, Space, Tooltip } from "antd";
import "./index.less";
import IconFont from "../icon-font";
import HumanService from "../human-service";
import { copyTextToClipboard } from "@/utils/index";

interface MessageViewProps {
  className?: string;
  style?: React.CSSProperties;
  messages: any;
}

export default function MessageView(props: MessageViewProps) {
  const { className, style, messages } = props;

  const handleCopy = (part: any) => {
    if (part.text === "人工服务") {
      copyTextToClipboard(
        "联系电话：0571-28357557，微信客服：https://img.alicdn.com/imgextra/i1/O1CN01RVsTxe1wvyJGkzFNA_!!6000000006371-0-tps-258-258.jpg，官方公众号：https://img.alicdn.com/imgextra/i2/O1CN01WNE9sV1w3vZNtkOtt_!!6000000006253-0-tps-258-258.jpg；人工客服时间：9:00～18:00(周一至周五 国家节假日除外)"
      );
    } else {
      copyTextToClipboard(part.text);
    }
  };

  return (
    <div
      className={classnames("message-view-wrapper", className)}
      style={style}
    >
      {messages.map((message: any, i: number) => (
        <div key={message.id}>
          {message.parts.map((part: any, index: number) => {
            switch (part.type) {
              case "text":
                return i % 2 === 0 ? (
                  <Bubble
                    placement="end"
                    content={part.text}
                    className="question-item"
                  />
                ) : (
                  <div className="answer-item">
                    <HumanService />
                    <div className="footer">
                      <Space>
                        <Tooltip title="重新生成">
                          <Button
                            color="default"
                            variant="text"
                            size="small"
                            icon={<IconFont type="icon-zhongxinshengcheng" />}
                          />
                        </Tooltip>
                        <Tooltip title="复制">
                          <Button
                            color="default"
                            variant="text"
                            size="small"
                            icon={<IconFont type="icon-fuzhi1" />}
                            onClick={() => handleCopy(part)}
                          />
                        </Tooltip>
                      </Space>
                    </div>
                  </div>
                );
            }
          })}
        </div>
      ))}
    </div>
  );
}
