import React, { useState } from "react";
import classnames from "classnames";
import { Tooltip } from "antd";
import { useNavigate } from "react-router-dom";
import Iconfont from "@/components/icon-font";
import "./index.less";

interface TopTitleProps {
  className?: string;
  style?: React.CSSProperties;
  showHome?: boolean;
}

export default function TopTitle(props: TopTitleProps) {
  const { className, style, showHome = true } = props;
  const navigator = useNavigate();
  const [history, setHistory] = useState([
    {
      title: "122范德萨拉萨",
    },
    {
      title: "发达了方法代理费萨福克午饭看电视剧发了睡大觉",
    },
  ]);
  const [showHistory, setShowHistory] = useState(false);

  const goToDefault = () => {
    navigator("/home/customer-service-default");
  };

  const close = () => {
    // 明确指定父页面的 origin（重要！）
    window.parent.postMessage(
      {
        type: "close",
      },
      "http://localhost:3333"
    );
  };
  return (
    <div className={classnames("top-title-wrapper", className)} style={style}>
      <div className="opera-button">
        {showHome ? (
          <Iconfont type="icon-kaiqixinduihua" onClick={goToDefault} />
        ) : (
          ""
        )}
        <Tooltip title="历史记录" placement="top">
          <Iconfont
            type="icon-lishijilu1"
            onClick={() => setShowHistory(true)}
          />
        </Tooltip>
        <Iconfont type="icon-quxiao2" onClick={close} />
      </div>
      {/* 历史记录 */}
      <div className={showHistory ? "popup show" : "popup"}>
        <div className="mask" onClick={() => setShowHistory(false)}></div>
        <div className="popup-content-wrapper">
          <div className="popup-content-title">
            <span>历史记录</span>
            <Iconfont
              type="icon-quxiao2"
              onClick={() => setShowHistory(false)}
            />
          </div>
          <div className="popup-content">
            {history.length ? (
              <div className="popup-message-list">
                {history.map((item) => {
                  return (
                    <div className="li" key={item.title}>
                      <span className="title text-overflow">{item.title}</span>
                      <span className="time">2025-04-02</span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="empty-history">
                <img
                  src="https://img.alicdn.com/imgextra/i2/O1CN01JLe6R91FeXpa0PYxU_!!6000000000512-2-tps-284-398.png"
                  alt=""
                />
                <div>暂无对话记录</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
