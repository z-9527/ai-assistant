import request from "@/utils/request";

export function getMenu(params?: any) {
  return request
    .get("/api/login/listCurrentMenu", { params: params })
    .then((res) => {
      const arr = Array.isArray(res) ? res : [];
      return handleMenuTree(arr);
    });
}
export function handleMenuTree(tree: any[] | undefined): any {
  if (!Array.isArray(tree)) {
    return null;
  }
  return tree.map((item) => {
    return {
      icon: item.resIcon,
      activeIcon: item.resActiveIcon,
      name: item.displayName,
      key: item.securityId,
      path: item.resValue || item.securityId,
      url: item.blank ? item.resValue : "",
      children: handleMenuTree(item.childrenMenus),
      type: item.resType,
    };
  });
}

export function getTableList(params: any) {
  return request.post("/api/tableList", params);
}

export function getError() {
  return request.get("/api/test3");
}

export function addTest(params) {
  return request.post("/api/addTest", params, { notifySuccess: "新增成功" });
}

export function editTest(params) {
  return request.post("/api/editTest", params, { notifySuccess: "编辑成功" });
}

export function deleteTest(params) {
  return request.post("/api/deleteTest", params, { notifySuccess: "删除成功" });
}
