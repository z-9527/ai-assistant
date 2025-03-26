import { FilterList, DrawerForm } from "@ali/nui";
import { Button, Divider, Popconfirm, Space } from "antd";
import { columns, drawerFieldsConfig, fieldsConfig } from "./config";
import * as services from "@/services/common";
import { useRef } from "react";
import "./index.less";

export default function Invoices() {
  const listRef = useRef<any>(null);
  const drawerRef = useRef<any>(null);

  function onDrawerOk(values: any, editValues?: any) {
    const params = { ...values };
    const isEdit = editValues?.id;
    if (isEdit) {
      params.id = editValues.id;
    }
    return services[isEdit ? "editTest" : "addTest"](params).then(() => {
      if (isEdit) {
        listRef.current.refresh();
      } else {
        listRef.current.reload();
      }
    });
  }
  return (
    <div className="invoices-page">
      <FilterList
        ref={listRef}
        request={(page, values) => {
          return services.getTableList({
            page,
            ...values,
          });
        }}
        fieldsConfig={fieldsConfig}
        toolBarRender={() => (
          <>
            <DrawerForm
              ref={drawerRef}
              title={(values) => {
                if (values) {
                  return "编辑测试信息";
                }
                return "新增测试信息";
              }}
              cols={{ span: 24 }}
              fieldsConfig={drawerFieldsConfig}
              trigger={<Button>新增</Button>}
              onOk={onDrawerOk}
            />
          </>
        )}
        columns={columns?.concat({
          title: "操作",
          dataIndex: "action",
          width: 130,
          fixed: "right",
          render: (v, item) => (
            <Space split={<Divider type="vertical" />}>
              <Button
                style={{ padding: 0 }}
                type="link"
                onClick={() => {
                  drawerRef.current.open(item);
                }}
              >
                编辑
              </Button>
              <Popconfirm
                title="提示"
                description="确认删除吗？"
                onConfirm={() => {
                  return services.deleteTest(item.id).then(() => {
                    listRef.current.reload();
                  });
                }}
              >
                <Button style={{ padding: 0 }} type="link">
                  删除
                </Button>
              </Popconfirm>
            </Space>
          ),
        })}
      />
    </div>
  );
}
