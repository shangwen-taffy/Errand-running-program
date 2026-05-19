# 武大校园跑腿服务

这是一个面向校园场景的跑腿服务小程序项目，包含用户端和骑手端两个 uni-app 工程。用户可以发布取快递、拿外卖、帮排队、帮买等订单，骑手可以在接单大厅查看待接订单、抢单并跟进订单状态。

## 项目结构

```text
.
├── 武大跑腿用户端/
│   ├── pages/                  # 用户端页面
│   ├── static/                 # 静态资源
│   ├── uniCloud-aliyun/        # 用户端云函数与数据库 schema
│   ├── uni_modules/            # uni-app 插件模块
│   ├── App.vue
│   ├── main.js
│   ├── manifest.json
│   └── pages.json
└── 武大跑腿骑手端/
    ├── pages/                  # 骑手端页面
    ├── static/                 # 静态资源
    ├── uniCloud-aliyun/        # 骑手端云函数与数据库 schema
    ├── uni_modules/            # uni-app 插件模块
    ├── App.vue
    ├── main.js
    ├── manifest.json
    └── pages.json
```

## 功能概览

### 用户端

- 首页服务入口：取快递、拿外卖、帮排队、帮买
- 订单创建、订单详情、待支付、进行中、退款、待评价等订单流程
- 地址与位置管理
- 身份认证、个人信息、设置
- 消息中心、系统通知、客服中心、骑手聊天
- uniCloud 云对象 `order` 支持创建订单、更新订单状态、查询订单、发送与获取聊天消息

### 骑手端

- 接单大厅与待接订单列表
- 订单详情、抢单成功、进行中订单、已完成订单
- 与用户聊天
- 收益分析、钱包、交易明细
- 身份认证、个人信息、账号与安全、通知设置
- uniCloud 云对象 `getorder` 支持查询待接订单、查询全部订单、订单详情、订单状态更新、聊天消息

## 技术栈

- uni-app
- Vue 3
- 微信小程序
- uniCloud 阿里云服务空间
- uni-id-common、uni-config-center

## 运行方式

1. 使用 HBuilderX 分别打开 `武大跑腿用户端` 或 `武大跑腿骑手端`。
2. 在 `manifest.json` 中确认对应小程序 AppID 与平台配置。
3. 关联 uniCloud 阿里云服务空间，并上传 `uniCloud-aliyun` 中的云函数和数据库 schema。
4. 运行到微信开发者工具进行预览与调试。

## 云端说明

两个端都使用 `order` 数据集合：

- 用户端负责创建订单、查看自己的订单和聊天消息。
- 骑手端负责读取待接订单、查看订单详情、更新订单状态和聊天。

首次部署时，需要在 uniCloud 中创建/同步 `order` 数据表，并上传对应云函数：

- 用户端：`武大跑腿用户端/uniCloud-aliyun/cloudfunctions/order`
- 骑手端：`武大跑腿骑手端/uniCloud-aliyun/cloudfunctions/getorder`

## Git 提交说明

仓库会忽略以下本地或构建文件：

- `unpackage/`
- `.hbuilderx/`
- `node_modules/`
- `project.private.config.json`
- 系统临时文件

这些文件通常由本地开发工具生成，不建议提交到 GitHub。
