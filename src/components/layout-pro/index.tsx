import { MenuFoldOutlined, MenuUnfoldOutlined } from "@ant-design/icons";
import { ConfigProvider, Layout, Menu } from "antd";
import classnames from "classnames";
import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import TopMenu from "./topMenu";
import UserInfo from "./user-info";
import * as utils from "./utils";
import "./index.less";

export interface Menu {
  icon?: string;
  name?: string; // 菜单名称
  path?: string; //
  key?: string;
  url?: string; // 打开新窗口的链接，有path时以path为主
  children?: Menu[];
  [propName: string]: any;
}

interface LayoutProProps {
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  menu?: Menu[];
  logo?: string;
  animation?: string | boolean;
  title?: React.ReactNode;
  userInfo?: { name: string };
  onLogout?: () => unknown;
  treeDefaultExpandAll?: boolean;
  isTopMenu?: boolean; // 是否是顶部菜单布局
}

const { Header, Content, Sider } = Layout;

export default function LayoutPro(props: LayoutProProps) {
  const {
    className,
    style,
    logo,
    title,
    userInfo,
    children,
    menu,
    treeDefaultExpandAll,
    isTopMenu = true,
  } = props;
  const [topSelectKey, setTopSelectKey] = useState("");
  const [selectedKey, setSelectedKey] = useState("");
  const [sideOpenKeys, setSideOpenKeys] = useState<string[]>([]);
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const pathname = location.pathname;

  useEffect(() => {
    const paths: string[] = [];
    // note: 匹配菜单页
    const isMenu = new URLSearchParams(location.search).get("isMenu");
    const k = isMenu ? pathname + location.search : pathname;
    utils.getNode(menu, (item) => item.path === k, paths);
    if (paths.length) {
      setTopSelectKey(paths[0]);
      setSideOpenKeys(paths);
      setSelectedKey(paths[paths.length - 1]);
      return;
    }
    // note: 匹配详情页
    const paths2: string[] = [];
    utils.getNode(menu, (item) => pathname.includes(item.path), paths2);
    if (paths2.length) {
      setTopSelectKey(paths2[0]);
      setSideOpenKeys(paths2);
      setSelectedKey(paths2[paths2.length - 1]);
    }

  }, [menu, location]);

  useEffect(() => {
    const first = utils.getFirstItem(menu);
    if (first && (pathname === "/home" || pathname === "/home/")) {
      onNavigate(first);
    }
  }, [menu]);

  const sideMenu = useMemo(() => {
    if (!Array.isArray(menu)) {
      return [];
    }
    let list: any = [];
    if (isTopMenu) {
      const index = menu.findIndex((item) => item.key === topSelectKey);
      if (index === -1) {
        return [];
      }
      list = menu[index].children;
    } else {
      list = menu;
    }
    const arr = utils.handleMenuTree(list) || [];
    if (treeDefaultExpandAll) {
      setSideOpenKeys([...sideOpenKeys, ...arr.map((item) => item.key)]);
    }

    return arr;
  }, [menu, topSelectKey]);

  function onNavigate(obj: any) {
    if (obj.url) {
      window.open(obj.url);
    } else if (obj.path) {
      navigate(obj.path);
    }
  }

  function onTopMenuItemSelect(item) {
    const first = utils.getFirstItem(item.children);
    if (first) {
      onNavigate(first);
    } else {
      setTopSelectKey(item.path);
    }
  }

  function onSideMenuItemSelect(event) {
    const item = event.item?.props || {};
    onNavigate(item);
  }

  return (
    <Layout
      className={classnames("layout-pro-wrapper", className)}
      style={style}
    >
      <Header className="layout-header">
        <div className="header-left">
          {logo && <img src={logo} alt="" />}
          <div>{title}</div>
        </div>
        <div className="header-center">
          {isTopMenu && (
            <TopMenu
              menu={menu}
              activeKey={topSelectKey}
              onSelect={onTopMenuItemSelect}
            />
          )}
        </div>
        <div className="header-right">
          <div className="setting-dropdown">
            <UserInfo userInfo={userInfo} />
          </div>
        </div>
      </Header>
      <Layout>
        <Sider
          width={sideMenu.length > 0 ? 196 : 0}
          collapsible
          trigger={null}
          collapsed={collapsed}
          theme="light"
        >
          <div className="sider-box">
            <ConfigProvider
              theme={{
                components: {
                  Menu: {
                    itemBg: "transparent",
                    itemSelectedBg: "#ffffff",
                    itemActiveBg: "#ffffff",
                    subMenuItemBg: "transparent",
                    itemColor: "rgba(37,40,49,0.85)",
                    itemMarginInline: 12,
                    itemBorderRadius: 4,
                    iconMarginInlineEnd: 8,
                  },
                },
              }}
            >
              <Menu
                theme="light"
                mode="inline"
                className="sider-menu"
                items={sideMenu}
                selectedKeys={[selectedKey]}
                openKeys={sideOpenKeys}
                inlineIndent={20}
                onClick={onSideMenuItemSelect}
                onOpenChange={setSideOpenKeys}
              />
            </ConfigProvider>
          </div>
          <div className="trigger-box" onClick={() => setCollapsed(!collapsed)}>
            {collapsed ? (
              <MenuUnfoldOutlined style={{ fontSize: 18 }} />
            ) : (
              <MenuFoldOutlined style={{ fontSize: 18 }} />
            )}
          </div>
        </Sider>
        <Content
          className={classnames(
            "content-box",
            sideMenu.length > 0 ? "has-side" : "no-side"
          )}
        >
          {children}
        </Content>
      </Layout>
    </Layout>
  );
}
