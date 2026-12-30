# 禾记 · Nourish

一本安静的饮食手记。**当前是可运行的工程基础版，不是已经完成的营养健康产品。** 客户端不采集身份、不上传照片、不计算或推荐医疗目标；接口只提供进程存活检查。

![手机宽度下的真实 Web 预览](docs/previews/mobile.png)

## 已经可以做什么

- 在「今日、推荐、记录、分析、我的」之间切换。宽屏改用侧边导航和双栏。
- 今日按设备 IANA 时区显示当天日期，营养目标未设时明确留空，列出未记录的餐次；点餐次可进入手记。手记可切换餐次、输入、清空，**只在内存中保留一个草稿**，不代表保存成功。关闭或刷新即清除。
- 翻阅原创食材小志，切换统计周期的空状态，展开隐私说明。食材小志不是个性化推荐；没有数据不画假趋势。
- API、数据库迁移、生成客户端、基础测试、门禁均有独立入口；另附 main 提交后 CI 的未启用模板。

## 本地启动

Node 24.24、pnpm 11.25、Python 3.12、uv 0.13.15；移动端采用 Expo SDK 58 和官方模板配套的 React / React Native。工程依赖由锁文件固定。

```sh
corepack enable
pnpm install --frozen-lockfile
uv sync --locked --project services/api
cp .env.example .env
```

在 `.env` 自行设置本地数据库密码及对应的 `DATABASE_URL`（格式：`postgresql+psycopg://用户:编码后的密码@127.0.0.1:5432/库名`）；不要提交真实凭证。终端执行 `set -a; . ./.env; set +a`，再运行：

```sh
docker compose up -d db
(cd services/api && uv run --locked alembic upgrade head)
pnpm api:dev          # 仅回环，默认 :8000
pnpm mobile:web      # 另一个终端；Expo Web
# 或：pnpm mobile:dev
```

`GET /api/v1/health` 返回 `{"status":"ok"}` 只代表进程在运行。业务接口按后续阶段实现，不伪造持久化操作。OpenAPI 和 TypeScript 类型通过 `pnpm api:generate` 再生，不要手改。库使用类型化 fetch 客户端。预览页不必启动后端即可使用。

## 仓库布局

```text
apps/mobile/          Expo Router + TypeScript；TanStack Query / 临时草稿 Zustand
services/api/         FastAPI、SQLAlchemy、Alembic、Pytest
packages/api-client/  OpenAPI 描述、生成的 TS Schema、类型化调用入口
scripts/              本地验证、代码公开前扫描、可选的浏览器预览检查
docs/previews/        实际 Expo Web 手机及宽屏截图，不是真机截图
```

## 验收

`pnpm gate` 执行凭据模式和敏感文件检查、Python lint/类型/HTTP 契约、客户端契约再生检查、TS strict、ESLint、Jest/RNTL、Expo SDK 兼容检查、Web 导出和 PostgreSQL 迁移验证。全新克隆先运行上面的冻结安装。数据库检查**必须**提供独立的空 PostgreSQL 测试库，以 `_test` 结尾且仅回环可达：`NOURISH_TEST_DATABASE_URL=… pnpm gate`。它会先升级、退回基线，再升级，结束后留下测试结构；下次须使用新的空测试库。不能复用日常业务数据库。`git config core.hooksPath .githooks` 可启用本地 pre-push；不能代替平台保护。[Linux CI 模板](docs/ci/foundation.yml.example) 已提供但未启用，当前 GitHub 授权缺少 workflow 权限。只有获得允许后才能由用户或持有相应权限的操作将模板放入 .github/workflows/ 启用；现阶段使用本地 Gate。计划中的 CI 是提交后检查，不自动回退，也没有发布任务。

可选的浏览器实测：运行 `pnpm --filter @nourish/mobile export`，准备 Python Playwright 与 Chromium 后执行 `python scripts/visual_smoke.py`；浏览器仅访问本机临时 HTTP 服务。两个截图展示的是同一份 Web 导出的响应式断点，不代表原生签名或真机验收。

## 边界与下一步

- 原生侧提供系统安全存储适配；Web 不回退到 localStorage 存令牌。当前未实现真实登录或会话刷新，不设置 AI 服务商，不接入真实个人健康数据。
- 移动真机不能把手机的 127.0.0.1 当作开发机。需另行配置授权的私网/VPN 或受控转发，分别连通 Metro 和 API。不要为预览把后端暴露在公网。
- 下个里程碑：注册和会话、成人档案、饮食偏好/过敏原、目标版本及权限测试。数据库来源许可、专业规则评估、供应商成本与授权、设计定稿、iOS/Android/iPad 真机验证独立验收。
- 公共仓库只包含开发基线和原创界面，不含用户手册原件、秘密配置、用户数据或第三方私有素材。
