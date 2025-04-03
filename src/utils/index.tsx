import dayjs from "dayjs";
import { message } from "antd";

export function formateDate(date, template?) {
  if (!date) {
    return date;
  }
  return dayjs(date).format(
    typeof template === "string" ? template : "YYYY-MM-DD HH:mm:ss"
  );
}

export function getUrlParma(name?: string) {
  const params = new URL(document.location.href).searchParams;
  const obj = {};
  for (const [key, value] of params.entries()) {
    obj[key] = value;
  }
  return name ? obj[name] : obj;
}

/**
 * 千分位逗号分隔，支持百分数
 * @param num
 */
export function groupSeparator(num: number | string): any {
  if (!num) {
    return num;
  }
  return String(num).replace(/(?<!\.\d*)\B(?=(\d{3})+(?!\d))/g, ",");
}

export async function copyTextToClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    message.success("复制成功");
  } catch (err) {
    console.error("无法复制: ", err);
  }
}
