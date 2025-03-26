import { Button, Result } from "antd";
import { useNavigate } from "react-router-dom";
import "./index.less";

export default function Page404() {
  const navigate = useNavigate();
  return (
    <div className="404-page">
      <Result
        status="404"
        title="404"
        subTitle="对不起, 当前页面不存在"
        extra={
          <Button
            type="primary"
            onClick={() => {
              // 不要直接用/作为首页，因为/重定向会有一个闪动的过程，应该直接配置具体的首页
              navigate("/home/invoices");
            }}
          >
            返回首页
          </Button>
        }
      />
    </div>
  );
}
