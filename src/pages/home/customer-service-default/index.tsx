import "./index.less";
import { useEffect, useState } from "react";
import { Prompts } from "@ant-design/x";
import { useNavigate } from "react-router-dom";
import type { PromptsProps } from "@ant-design/x";
import { useChat } from "@ai-sdk/react";
import InputBox from "@/components/input-box";
import TopTitle from "@/components/top-title";

export default function CustomerService() {
  const navigate = useNavigate();
  const items: PromptsProps["items"] = [
    {
      key: "6",
      description: "入驻有什么门槛？",
      disabled: false,
    },
    {
      key: "7",
      description: "税务异常是什么原因？",
      disabled: false,
    },
    {
      key: "8",
      description: "How to stay calm under immense pressure?",
      disabled: false,
    },
  ];
  const promptClick = (e: any) => {
    console.log(e.data, ">>>>");
    navigate("/home/customer-service-dialog", {
      state: {
        key: e.data.description,
      },
    });
  };
  const { messages, input, handleInputChange, handleSubmit, append } = useChat({
    api: "/api/assistant/stream/e4513015-44db-402c-9601-1175fa616ab0",
    experimental_prepareRequestBody: (options) => {
      console.log(options);
      // 只取最后一条消息
      const latestMessage = options.messages.slice(-1)[0];
      return {
        id: options.id,
        messages: [latestMessage], // 仍保持 messages 数组格式
      };
    },
  });

  const handleMsg = (event: any) => {
    // 必须验证消息来源！！！
    if (event.origin !== "http://localhost:3333") return;

    console.log("Received:", event.data);
    // 可回复消息
    // event.source.postMessage({ type: "ACK" }, event.origin);
  };
  useEffect(() => {
    window.addEventListener("message", (event) => handleMsg(event));
    return window.removeEventListener("message", (event) => handleMsg(event));
  }, []);

  const postMsg = () => {
    // 明确指定父页面的 origin（重要！）
    window.parent.postMessage(
      {
        msg: "这是 iframe 传递的消息",
      },
      "http://localhost:3333"
    );
  };
  return (
    <div className="customer-service-default">
      <TopTitle showHome={false} />
      <div className="ai-icon">
        <img
          src="https://img.alicdn.com/imgextra/i1/O1CN01CSnfX91COZAM5cBSH_!!6000000000071-2-tps-216-216.png"
          alt=""
        />
        <div>你好，我是AI助理</div>
      </div>
      <Prompts
        title=""
        className="default-prompts"
        items={items}
        vertical
        onItemClick={(e) => promptClick(e)}
      />
      <InputBox
        showTopBtn={false}
        input={input}
        messages={messages}
        handleInputChange={handleInputChange}
        handleSubmit={handleSubmit}
      />
    </div>
  );
}
