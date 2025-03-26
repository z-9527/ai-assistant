import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import { ConfigProvider, App as AntdApp } from "antd";
import zhCN from "antd/es/locale/zh_CN";
import { routerBasename } from "./config/common";
import "dayjs/locale/zh-cn";
import "./index.css";

if (routerBasename && routerBasename !== "/" && location.pathname === "/") {
  location.href = routerBasename;
}

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  // <React.StrictMode>
  <BrowserRouter basename={routerBasename}>
    <ConfigProvider locale={zhCN}>
      <AntdApp>
        <App />
      </AntdApp>
    </ConfigProvider>
  </BrowserRouter>
  // </React.StrictMode>
);
