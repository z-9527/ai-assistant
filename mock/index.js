import Mock from "mockjs";

export default {
  "/api/test": (req, res) => {
    const { name, age } = req.query;
    setTimeout(() => {
      res.json({
        success: true,
        data: {
          name,
          age,
        },
      });
    }, 1000);
  },
  "POST /api/test2": (req, res) => {
    const body = req.body;
    res.json({
      success: true,
      data: body,
    });
  },
  "/api/test3": (req, res) => {
    res.status(401).json({
      success: false,
      message: "暂无权限",
    });
  },
  "/api/login/listCurrentMenu": (req, res) => {
    res.json({
      code: "op_success",
      count: -1,
      data: [
        // {
        //   appCode: "saba",
        //   deepLength: 0,
        //   displayName: "首页",
        //   leaf: false,
        //   resName: "菜单_brand_首页",
        //   resType: "MENU",
        //   resValue: "/home/main",
        //   securityId: "0NQaGi3taLvnjnSkLgb9ng",
        //   sortId: 1000,
        // },
        {
          appCode: "saba",
          childrenMenus: [
            {
              appCode: "saba",
              childrenMenus: [
                {
                  appCode: "saba",
                  deepLength: 0,
                  displayName: "搜索表格页demo",
                  leaf: false,
                  parentId: 6000011856,
                  resName: "菜单_brand_风控_预警中心_舆情预警",
                  resType: "MENU",
                  resValue: "/home/invoices",
                  securityId: "ITjrodcGsC-uOh30UXV37g",
                  sortId: 2110,
                },
                {
                  appCode: "saba",
                  deepLength: 0,
                  displayName: "店铺被诉",
                  leaf: false,
                  parentId: 6000011856,
                  resName: "菜单_brand_风控_预警中心_店铺被诉",
                  resType: "MENU",
                  resValue: "/home/store-complaint",
                  securityId: "EbpS_DDEvQLW4fIfxV_knw",
                  sortId: 2120,
                },
              ],
              deepLength: 0,
              displayName: "预警中心",
              leaf: false,
              parentId: 6000011843,
              resIcon: "icon-caidanlan-yujingzhongxin",
              resName: "菜单_brand_风控_预警中心",
              resType: "MENU",
              resValue: "",
              securityId: "n0rXmtj1WnICEnJDGC0m5g",
              sortId: 2100,
            },
            {
              appCode: "saba",
              childrenMenus: [
                {
                  appCode: "saba",
                  deepLength: 0,
                  displayName: "舆情分布",
                  leaf: false,
                  parentId: 6000011848,
                  resName: "菜单_brand_风控_风险分析_舆情分布",
                  resType: "MENU",
                  resValue:
                    "/home/iframe-page?isMenu=true&path=%2Fwapp%2Fhome%2Fmain-client%3Fiframe=true",
                  securityId: "4UjmqGT5oA-wX52r4uw-0w",
                  sortId: 2210,
                },
                {
                  appCode: "saba",
                  deepLength: 0,
                  displayName: "线索分布",
                  leaf: false,
                  parentId: 6000011848,
                  resName: "菜单_brand_风控_风险分析_线索分布",
                  resType: "MENU",
                  resValue:
                    "/home/iframe-page?isMenu=true&path=%2Fapp%2Fhome%2Fproject-manager%2Fstatistical-analysis%3Fiframe%3Dtrue",
                  securityId: "6Hf5a8RBsiaHgWh7_WbMKw",
                  sortId: 2220,
                },
              ],
              deepLength: 0,
              displayName: "风险分析",
              leaf: false,
              parentId: 6000011843,
              resIcon: "icon-caidanlan-fengxianfenxi",
              resName: "菜单_brand_风控_风险分析",
              resType: "MENU",
              resValue: "",
              securityId: "ZotboFICagx5aytc9bzskQ",
              sortId: 2200,
            },
            {
              appCode: "saba",
              childrenMenus: [
                {
                  appCode: "saba",
                  deepLength: 0,
                  displayName: "网监线索",
                  leaf: false,
                  parentId: 6000011849,
                  resName: "菜单_brand_风控_线索管理_网监线索",
                  resType: "MENU",
                  resValue:
                    "/home/iframe-page?isMenu=true&path=%2Fapp%2Fhome%2Fforensic-center%3Fiframe%3Dtrue",
                  securityId: "SIiQ2A_hvViR2Vu44cJZfw",
                  sortId: 2310,
                },
                {
                  appCode: "saba",
                  deepLength: 0,
                  displayName: "舆情线索",
                  leaf: false,
                  parentId: 6000011849,
                  resName: "菜单_brand_风控_线索管理_舆情线索",
                  resType: "MENU",
                  resValue:
                    "/home/iframe-page?isMenu=true&path=%2Fwapp%2Fhome%2Fopinion-local%3Fiframe%3Dtrue",
                  securityId: "FpuHQaOd8ezP9icSOAaDAA",
                  sortId: 2320,
                },
                {
                  appCode: "saba",
                  deepLength: 0,
                  displayName: "直播线索",
                  leaf: false,
                  parentId: 6000011849,
                  resName: "菜单_brand_风控_线索管理_直播线索",
                  resType: "MENU",
                  resValue:
                    "/home/iframe-page?isMenu=true&path=%2Fapp%2Fhome%2Fwebcast%2Fwebcast-monitor%3Fiframe%3Dtrue",
                  securityId: "xjKf1qX63-vtuxDc2bCC6Q",
                  sortId: 2330,
                },
                {
                  appCode: "saba",
                  deepLength: 0,
                  displayName: "短视频线索",
                  leaf: false,
                  parentId: 6000011849,
                  resName: "菜单_brand_风控_线索管理_短视频线索",
                  resType: "MENU",
                  resValue:
                    "/home/iframe-page?isMenu=true&path=%2Fwapp%2Fhome%2Fopinion%3Fiframe%3Dtrue",
                  securityId: "pW957Zuaa5cd2J1UIZzAeQ",
                  sortId: 2340,
                },
              ],
              deepLength: 0,
              displayName: "线索管理",
              leaf: false,
              parentId: 6000011843,
              resIcon: "icon-caidanlan-xiansuoguanli",
              resName: "菜单_brand_风控_线索管理",
              resType: "MENU",
              resValue: "",
              securityId: "3KLETXFkj-40B2qGnzOQfw",
              sortId: 2300,
            },
          ],
          deepLength: 0,
          displayName: "风控",
          leaf: false,
          resName: "菜单_brand_风控",
          resType: "MENU",
          resValue: "",
          securityId: "6Q7OjZPvQZ8hlX5aa25hYw",
          sortId: 2000,
        },
        {
          appCode: "saba",
          childrenMenus: [
            {
              appCode: "saba",
              deepLength: 0,
              displayName: "品牌看板",
              leaf: false,
              parentId: 6000011846,
              resName: "菜单_brand_品牌_品牌看板",
              resType: "BRAND",
              resValue: "/home/brand-page",
              securityId: "rE7R3l3-VimdwEroAsDBRA",
              sortId: 5100,
            },
            {
              appCode: "saba",
              childrenMenus: [
                {
                  appCode: "saba",
                  deepLength: 0,
                  displayName: "企业管理",
                  leaf: false,
                  parentId: 6000011859,
                  resName: "菜单_brand_品牌_基础信息管理_企业管理",
                  resType: "MENU",
                  resValue: "/home/company-management",
                  securityId: "W30gCJwbbdiuYkwdNGJiQw",
                  sortId: 5310,
                },
                {
                  appCode: "saba",
                  deepLength: 0,
                  displayName: "店铺管理",
                  leaf: false,
                  parentId: 6000011859,
                  resName: "菜单_brand_品牌_基础信息管理_店铺管理",
                  resType: "MENU",
                  resValue: "/home/shop-management",
                  securityId: "uXikccTWKiYERBl1JzxqjQ",
                  sortId: 5320,
                },
                {
                  appCode: "saba",
                  deepLength: 0,
                  displayName: "商品管理",
                  leaf: false,
                  parentId: 6000011859,
                  resName: "菜单_brand_品牌_基础信息管理_商品管理",
                  resType: "MENU",
                  resValue: "/home/goods-management",
                  securityId: "6hYOtVdZUe-SuHwk9wCnCw",
                  sortId: 5330,
                },
              ],
              deepLength: 0,
              displayName: "基础信息管理",
              leaf: false,
              parentId: 6000011846,
              resIcon: "icon-caidanlan-jichuxinxiguanli",
              resName: "菜单_brand_品牌_基础信息管理",
              resType: "MENU",
              resValue: "",
              securityId: "TcmplUOjrxrw_jYJC7AuRQ",
              sortId: 5300,
            },
          ],
          deepLength: 0,
          displayName: "品牌",
          leaf: false,
          resName: "菜单_brand_品牌",
          resType: "MENU",
          resValue: "",
          securityId: "-VJqbrSnUvgQwOTyyEP15g",
          sortId: 5000,
        },
      ],
      message: "成功",
      success: true,
    });
  },
  "POST /api/tableList": (req, res) => {
    const { begin, length } = req?.body?.page || {};
    setTimeout(() => {
      res.json(
        Mock.mock({
          success: true,
          data: {
            [`data|${length || 10}`]: [
              {
                title: "@ctitle",
                "price|1000-4000": 400,
                city: "@city",
                name: "@cname",
                "status|+1": ["unpack", "mailed", "sending", "received"],
                purchasePerson: "@csentence",
                time: Date.now(),
                remark: "@cparagraph",
                key: "@id",
                id: "@id",
                ip: "@ip",
                "number|+1": Number(begin),
              },
            ],
            count: 100,
          },
        })
      );
    }, 1000);
  },
  "POST /api/addTest": (req, res) => {
    const data = req.body;
    setTimeout(() => {
      res.json(
        Mock.mock({
          success: true,
          data,
        })
      );
    }, 1000);
  },
  "POST /api/editTest": (req, res) => {
    const data = req.body;
    setTimeout(() => {
      res.json(
        Mock.mock({
          success: true,
          data,
        })
      );
    }, 1000);
  },
  "POST /api/deleteTest": (req, res) => {
    const data = req.body;
    setTimeout(() => {
      res.json(
        Mock.mock({
          success: true,
          data,
        })
      );
    }, 1000);
  },
};
