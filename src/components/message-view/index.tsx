import React from "react";
import classnames from "classnames";
import "./index.less";

interface MessageViewProps {
  className?: string;
  style?: React.CSSProperties;
}

export default function MessageView(props: MessageViewProps) {
  const { className, style } = props;

  return (
    <div
      className={classnames("message-view-wrapper", className)}
      style={style}
    ></div>
  );
}
