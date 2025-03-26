import { AxiosRequestConfig } from "axios";

declare module "axios" {
  export interface AxiosRequestConfig {
    /**
     * @description 是否获取所有数据{success:xx,message:xx,data:{name:1}}，为false时直接取data
     * @default false
     */
    getAllData?: boolean;
    /**
     * @description 是否显示请求成功消息，若为string类型，则以string为成功文字
     * @default false
     */
    notifySuccess?: boolean | string;
    /**
     * @description 是否显示请求失败消息，若为string类型，则以string为失败文字，若为true则取请求的message
     * @default true
     */
    notifyError?: boolean | string;
  }
}
