import { FormFieldConfig, TableProProps } from "@ali/nui";

export const fieldsConfig: FormFieldConfig[] = [
  { key: "input", label: "名称", tooltip: "cestat" },
  { key: "input2", label: "名称2", type: "input" },
  { key: "input3", label: "名称3", type: "input" },
  { key: "input4", label: "名称4", type: "input" },
  { key: "input5", label: "名称5", type: "input" },
  { key: "input6", label: "名称5", type: "input" },
  { key: "input7", label: "名称5", type: "input" },
  { key: "input8", label: "名称5", type: "input" },
  { key: "input9", label: "名称5", type: "input" },
];
export const columns: TableProProps<any>["columns"] = [
  {
    title: "id",
    dataIndex: "id",
    width: 150,
  },
  {
    title: "ip",
    dataIndex: "ip",
    width: 150,
  },
  {
    title: "标题",
    dataIndex: "title",
    width: 150,
  },
  {
    title: "城市",
    dataIndex: "city",
    width: 150,
  },
  {
    title: "名称",
    dataIndex: "name",
    width: 150,
  },
  {
    title: "备注",
    dataIndex: "remark",
    message: "ceshi",
    width: 150,
  },
  {
    title: "日期",
    dataIndex: "time",
    date: true,
  },
];

export const drawerFieldsConfig: FormFieldConfig[] = [
  { key: "title", label: "标题", required: true },
  { key: "ip", label: "ip", type: "input" },
  { key: "city", label: "城市", type: "input" },
  { key: "name", label: "名称", type: "input" },
  { key: "remark", label: "备注", type: "textarea" },
];
