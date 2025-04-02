import { useLocation } from "react-router-dom";
import InputBox from "@/components/input-box";
import MessageView from "@/components/message-view";
import TopTitle from "@/components/top-title";
import "./index.less";

export default function CustomerServiceDialog() {
  const location = useLocation();
  const { key } = location.state || {};
  console.log(key, "....");
  return (
    <div className="customer-service-dialog-page">
      <TopTitle />
      <MessageView />
      <InputBox />
    </div>
  );
}
