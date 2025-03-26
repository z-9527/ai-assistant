import { Dropdown } from "antd";
import classnames from "classnames";
import React, { useState } from "react";
import { DownOutlined } from "@ant-design/icons";
import "./user-info.less";

interface UserInfoProps {
  className?: string;
  style?: React.CSSProperties;
  userInfo?: any;
}

export default function UserInfo(props: UserInfoProps) {
  const { className, style, userInfo } = props;

  return (
    <div className={classnames("user-info-wrapper", className)} style={style}>
      <Dropdown
        menu={{
          items: [{ key: "logout", label: "退出登录" }],
          onClick: (item) => {
            console.log("item: ", item);
          },
        }}
      >
        <span>
          <img
            style={{ transform: "translateY(5px)", marginRight: 5 }}
            src="//img.alicdn.com/tfs/TB1SZ04CDtYBeNjy1XdXXXXyVXa-24-24.png"
            alt=""
          />
          {userInfo?.name}&nbsp;
          <DownOutlined style={{ fontSize: 12 }} />
        </span>
      </Dropdown>
    </div>
  );
}
