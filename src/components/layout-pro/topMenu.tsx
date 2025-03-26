import classnames from "classnames";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./topMenu.less";

export default function TopMenu(props: any) {
  const { menu, activeKey, onSelect } = props;
  const wrapper = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  function onNavigate(item: any) {
    if (item.url) {
      return window.open(item.url);
    }
    if (item.path.includes("/")) {
      return navigate(item.path);
    }
    onSelect(item);
  }
  return (
    <div className="top-menu-wrapper" ref={wrapper}>
      <div className="top-menu-box">
        {Array.isArray(menu) &&
          menu.map((item) => (
            <div
              className={classnames("menu-item", {
                active: item.key === activeKey,
              })}
              key={item.key}
              onClick={() => onNavigate(item)}
            >
              {item.name}
            </div>
          ))}
      </div>
    </div>
  );
}
