import { useLocation } from "react-router-dom";
import { useChat } from "@ai-sdk/react";
import { useEffect } from "react";
import InputBox from "@/components/input-box";
import MessageView from "@/components/message-view";
import TopTitle from "@/components/top-title";
import "./index.less";

export default function CustomerServiceDialog() {
  const location = useLocation();
  const { key } = location.state || {};
  console.log(key, "....");
  const {
    messages,
    input,
    handleInputChange,
    handleSubmit,
    append,
    setInput,
    status,
  } = useChat({
    api: "/api/assistant/stream/e4513015-44db-402c-9601-1175fa616ab0",
    experimental_prepareRequestBody: (options) => {
      console.log(options, input);
      // 只取最后一条消息
      const latestMessage = options.messages.slice(-1)[0];
      return {
        id: options.id,
        messages: [latestMessage], // 仍保持 messages 数组格式
      };
    },
  });

  return (
    <div className="customer-service-dialog-page">
      <TopTitle />
      <MessageView messages={messages} />
      <InputBox
        input={input}
        setInput={setInput}
        messages={messages}
        status={status}
        handleInputChange={handleInputChange}
        handleSubmit={handleSubmit}
      />
    </div>
  );
}
