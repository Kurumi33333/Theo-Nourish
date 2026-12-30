# 工程基础验收

仅验收本地基础工程，不是 18 项业务功能的验收。浏览器图板与下面的静态图片来自同一份 Expo Web 应用。五张原尺寸截图见 [previews](previews)。

![五个页面的实际浏览器截图](previews/five-screens.jpg)

## 验证环境和结果

- Linux、Node 24.24.0、pnpm 11.25.0、Python 3.12.16、uv 0.13.15；从 npm 官方 Expo 模板核对依赖：Expo 58.1.5、React 19.3.0、React Native 0.88.2、Router 58.1.2、Expo UI 58.2.1、TypeScript 6.0.3。
- pnpm 与 uv 冻结安装：通过。公开文件检查、Ruff、mypy strict、TypeScript strict、ESLint 检查：通过。
- 两个 Pytest 健康/契约测试，一个 RNTL/Jest 草稿组件测试：通过；Starlette TestClient 对 httpx 后续版本有弃用提示，不影响当前断言。
- 实际空 PostgreSQL 17.12 数据库，执行基线迁移、SQL 查询、回退、再升级：通过。运行机无 Docker，用临时本机 PostgreSQL 二进制、SCRAM 密码及仅回环 TCP；未验证 Docker Compose 的启动。
- OpenAPI 文件与 TypeScript 声明真实再生、无差异。使用 Expo SDK 本地随包兼容矩阵逐项验证 15 个模块；远端 Expo 兼容服务遇代理超时，本地未宣称在线校验通过。
- Expo Web 导出：通过。Chromium 实际加载本机导出，分别在 390×844 与 1024×768 视口点击五个入口，验证切换餐次草稿、清空、食材展开、月分析、隐私展开，无未捕获的 JS 错误。移动窄屏使用底栏，宽屏使用侧栏；测试截图的设备时区设为 Asia/Shanghai。
- 另行导出 iOS 和 Android 两份 Hermes 字节码（各约 3.1 MB）通过；不代表开发签名包安装或原生模块运行通过。
- 没有公网应用或后端。没有真实用户、AI 调用、营养来源、登录或真实饮食记录。未签名、未主张真机性能、设计定稿或业务安全验收。

- GitHub CI 未启用、未实际运行。原工作流完整保存在 [未启用模板](ci/foundation.yml.example)，当前授权不含 workflow 权限；获得明确授权后再启用。

## 后续关卡

1. 接入账户与档案，先确认身份和权限边界，再开放记录持久化；草稿不能伪装成成功提交。
2. 真实食物数据接入前验证许可、单位、未知值和过敏原。算法审查独立于框架测试。
3. 设备、签名及安全私网就绪后，分别验收 iOS、Android、iPad 的语义/触控、横竖屏、Maestro E2E 和帧时间。当前浏览器截图不替代这些证据。
