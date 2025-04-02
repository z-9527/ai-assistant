import "./index.less";
import { useEffect, useState } from "react";
import { Prompts } from "@ant-design/x";
import { useNavigate } from "react-router-dom";
import type { PromptsProps } from "@ant-design/x";
import InputBox from "@/components/input-box";
import TopTitle from "@/components/top-title";

export default function CustomerService() {
  const navigate = useNavigate();
  const items: PromptsProps["items"] = [
    {
      key: "6",
      description: "How to rest effectively after long hours of work?",
      disabled: false,
    },
    {
      key: "7",
      description: "What are the secrets to maintaining a positive mindset?",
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
      <InputBox showTopBtn={false} />
    </div>
  );
}
