import React, { useEffect, useRef, useState } from "react";
import classnames from "classnames";
import "./index.less";
import { Input } from "antd";
import ChatItem, { ChatItemProps } from "./chat-item";
import { useChatStore } from "./useChatStore";

interface ChatListProps {
  className?: string;
  style?: React.CSSProperties;
  id?: string | number; // 会话id
}

export default function ChatList(props: ChatListProps) {
  const { className, style, id } = props;
  const [list, setList] = useState<ChatItemProps[]>([]);
  const { connectLoading, createLoading, stopChat } = useChatStore();
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 请求初始数据
    setList([]);
  }, [id]);

  // 当chat完成或终止时，改变chatItem的状态
  useEffect(() => {
    setLoading((pre) => {
      const l = connectLoading || createLoading;
      if (pre && !l) {
        list[list.length - 1].status = "done";
      }
      return l;
    });
  }, [connectLoading, createLoading, list]);

  return (
    <div className={classnames("chat-list-wrapper", className)} style={style}>
      <div className="list-content" ref={listRef}>
        {list?.map?.((item, index) => (
          <ChatItem
            key={index}
            {...item}
            id={id}
            onContentChange={() => {
              setTimeout(() => {
                listRef.current?.scrollTo({
                  top: listRef.current.scrollHeight,
                  behavior: "smooth", // 可选平滑滚动
                });
              }, 1000);
            }}
          />
        ))}
      </div>
      <div>
        <Input.TextArea
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <div>
          {loading ? (
            <button
              onClick={() => {
                stopChat();
              }}
            >
              停止生成
            </button>
          ) : (
            <button
              disabled={!query}
              onClick={() => {
                setList((pre) =>
                  pre.concat([
                    { type: "human", content: query },
                    {
                      type: "ai",
                      isCreate: true,
                      query,
                    },
                  ])
                );
                setQuery("");
              }}
            >
              请求
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
