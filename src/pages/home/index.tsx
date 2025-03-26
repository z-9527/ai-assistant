/**
 * @index
 */
import LayoutPro from "@/components/layout-pro";
import * as services from "@/services/common";
import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";

export default function Home() {
  const [menu, setMenu] = useState([]);

  useEffect(() => {
    getMenu();
  }, []);

  function getMenu() {
    services.getMenu().then((res) => {
      setMenu(res);
    });
  }
  return (
    <LayoutPro
      logo="https://img.alicdn.com/imgextra/i1/O1CN01F427M81cBRfd2gcC8_!!6000000003562-2-tps-307-76.png"
      userInfo={{ name: "用户名称" }}
      menu={menu}
      treeDefaultExpandAll
    >
      <Outlet />
    </LayoutPro>
  );
}
