import React from "react";
import classnames from "classnames";
import IconFont from "../icon-font";
import "./index.less";

interface HumanServiceProps {
  className?: string;
  style?: React.CSSProperties;
}

export default function HumanService(props: HumanServiceProps) {
  const { className, style } = props;
  return (
    <div
      className={classnames("human-service-wrapper", className)}
      style={style}
    >
      <div className="contact-number">
        <div className="top-icon">
          <IconFont type="icon-xiaoshoudianhua" /> 联系电话
        </div>
        <div className="content">0571-28357557</div>
      </div>
      <div className="scan-consultation">
        <div className="top-icon">
          <IconFont type="icon-saoyisao1" /> 微信扫码咨询
        </div>
        <div className="content">
          <img
            className="vx-img"
            src="https://img.alicdn.com/imgextra/i1/O1CN01RVsTxe1wvyJGkzFNA_!!6000000006371-0-tps-258-258.jpg"
            alt=""
          />
          <span className="wechat-customer-service">微信客服</span>
          <img
            src="https://img.alicdn.com/imgextra/i2/O1CN01WNE9sV1w3vZNtkOtt_!!6000000006253-0-tps-258-258.jpg"
            alt=""
          />
          <span className="official-accounts">官方公众号</span>
        </div>
      </div>
      <div className="customer-service-time">
        <span>人工客服时间：9:00～18:00</span>
        <span>(周一至周五 国家节假日除外)</span>
      </div>
    </div>
  );
}
