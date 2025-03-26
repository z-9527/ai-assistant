import request from "@/utils/request";

export function getTableList(params: any) {
  return request.post("/api/tableList", params);
}
