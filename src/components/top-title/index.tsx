import React from "react";
import classnames from "classnames";
import { Tooltip } from "antd";
import Iconfont from "@/components/icon-font";
import "./index.less";

interface TopTitleProps {
  className?: string;
  style?: React.CSSProperties;
  showHome?: boolean;
}

export default function TopTitle(props: TopTitleProps) {
  const { className, style, showHome = true } = props;
  return (
    <div className={classnames("top-title-wrapper", className)} style={style}>
      <div className="opera-button">
        {showHome ? <Iconfont type="icon-kaiqixinduihua" /> : ""}
        <Tooltip title="历史记录" placement="top">
          <Iconfont type="icon-lishijilu1" />
        </Tooltip>
        <Iconfont type="icon-quxiao2" />
      </div>
    </div>
  );
}
