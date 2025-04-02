import React from "react";
import classnames from "classnames";
import Iconfont from "@/components/icon-font";
import { Prompts } from "@ant-design/x";
import type { PromptsProps } from "@ant-design/x";
import "./index.less";

interface MessageViewProps {
  className?: string;
  style?: React.CSSProperties;
}

export default function MessageView(props: MessageViewProps) {
  const { className, style } = props;
  const items: PromptsProps["items"] = [
    {
      key: "6",
      icon: <Iconfont type="icon-zongkucunliang" />,
      description: "How to rest effectively after long hours of work?",
      disabled: false,
    },
    {
      key: "7",
      icon: <Iconfont type="icon-zongkucunliang" />,
      description: "What are the secrets to maintaining a positive mindset?",
      disabled: false,
    },
    {
      key: "8",
      icon: <Iconfont type="icon-zongkucunliang" />,
      description: "How to stay calm under immense pressure?",
      disabled: false,
    },
  ];
  return (
    <div
      className={classnames("message-view-wrapper", className)}
      style={style}
    >
      <Prompts
        title=""
        className="message-view-wrapper-prompts"
        items={items}
        vertical
      />
    </div>
  );
}
