# LinuxTech · Linux 运维工程团队

一套纯静态的前端站点，定位为「十二年一线 Linux 运维工程团队」：主业项目顾问与架构评审，兼有体系化的实战带教。站点介绍运维是什么、行业前景、十大运维方向、团队 / 带队项目案例与实战课程，并引导添加微信（13062500490）交流。

同时服务两个域名：**985cn.cn** 与 **211cn.cn**（同一套页面，无需分别维护），并提供中英文双语（右上角切换）。

## 版本记录

- **v1.1** 初始版本：深色科技风站点（首页 / 课程体系 / 项目案例）
- **v1.2** 白色简约主题：白色底 + 淡蓝 / 淡绿点缀，黑色字体为主，保留终端深色卡片作视觉对比
- **v1.3** 定位调整为"运维工程团队 + 附带带教"；右上角中英文切换（新增 `/en/` 三页，英文独立撰写）；中文文案精简书面化
- **v1.4** 新增「AI 应用与本地大模型」课程并排全部课程首位（本地部署 / 量化 / RAG / AI 工作流 / AI 基础设施与安全）；新增求职支持（简历修改 / 面试演练 / 求职辅助）；仓库名统一为 `Myops`
- **v1.15** 项目案例文案调整：车企案例改为「BBA 国际车企 · Digital platform」（去掉"数字钥匙"）；案例名称去掉"某"字；高校案例改为「团队运维-Top数字化智慧校园」；免责声明与相关表述统一为"团队 / 带队项目"
- **v1.5** 换名前基线快照（与 v1.15 指向同一提交，作为品牌更名前的版本存档）
- **v1.6** 品牌更名为 **LinuxTech**：Logo 改为红帽图形标（红橙渐变方块 + 白色礼帽），右侧字标 `LinuxTech`，副标沿用 `LINUX OPS ENGINEERING TEAM`；中英文六页的标题 / meta / OG / 页头页脚、favicon、README 同步更名；站点主色仍为白底 + 蓝绿点缀，红色仅作品牌标点缀

## 页面结构

| 文件 | 内容 |
| --- | --- |
| `index.html` | 中文首页：运维认知、薪资与前景、服务内容（顾问 / 评审 / 内训 / 带教）、AI 领衔的运维版图、学习路线与求职支持、项目精选、团队、FAQ、联系 |
| `courses.html` | 中文实战课程：10 个方向（**AI 应用与本地大模型（首位）**、系统 / 网络 / 安全 / 主机 / 监控 / 容器 / 中间件 / 数据库 / 云原生 SRE）的技术点、课程模块、脱产与半脱产周期，以及带教与求职支持 |
| `projects.html` | 中文项目案例：6 个团队 / 带队项目（BBA 国际车企 · Digital platform、上市医疗器械、省级运营商、大型零售、物联网边缘计算、团队运维-Top数字化智慧校园） |
| `en/index.html` `en/courses.html` `en/projects.html` | 英文站点（LinuxTech），与中文页对应的地道英文版本 |
| `assets/` | 全站样式、交互脚本（打字机终端、节点背景动画、数字滚动、滚动出现、复制微信号、双语终端/提示）、favicon |
| `deploy/nginx-985cn-211cn.conf` | nginx 站点配置（双域名 + gzip + 缓存 + HTTPS 示例） |
| `ai-chatbot/` | 之前做的命令行 AI 聊天机器人（与本站点无关，保留备查） |

## 特点

- **零依赖**：纯 HTML / CSS / JS，无框架、无 CDN、无外链字体，国内访问快、可直接部署
- **双语**：右上角 `中 / EN` 切换，中英文各自成页，`hreflang` 互指
- **动效**：首屏节点网络背景、终端命令打字机、滚动渐显、数字滚动、薪资条动画，全部使用 CSS / 原生 JS 实现
- **响应式**：手机、平板、桌面自适应
- **SEO**：每页都有 title / description / keywords / Open Graph / hreflang，附 `sitemap.xml` 与 `robots.txt`
- **隐私合规**：页面不出现任何个人信息；案例均为团队 / 带队项目且不涉及客户商业秘密；薪资标注为参考区间

## 部署到 nginx

### 1. 解析域名

在域名服务商处把 `985cn.cn` 与 `211cn.cn` 的 A 记录指向你的服务器 IP（建议 `@` 和 `www` 都解析）。

### 2. 上传站点文件

任选一种方式：

```bash
# 方式一：直接在服务器上 clone
git clone git@github.com:chennailong/Myops.git /var/www/ops-site

# 方式二：本地 rsync 上传
rsync -avz --exclude .git ./ user@服务器IP:/var/www/ops-site/
```

### 3. 配置 nginx

```bash
sudo cp deploy/nginx-985cn-211cn.conf /etc/nginx/conf.d/ops-site.conf
sudo nginx -t
sudo systemctl reload nginx
```

如果站点的实际路径不是 `/var/www/ops-site`，记得把配置文件里的 `root` 改成实际路径。

### 4. 开启 HTTPS（推荐）

```bash
sudo certbot --nginx -d 985cn.cn -d www.985cn.cn -d 211cn.cn -d www.211cn.cn
```

### 5. 完成

浏览器访问 `http://985cn.cn` 或 `http://211cn.cn` 即可看到页面。

> 提示：如果服务器在中国大陆，域名需要完成 ICP 备案才能正常通过 80 / 443 端口访问；使用境外服务器则无需备案。

## 本地预览

直接双击 `index.html` 即可，或者：

```bash
python3 -m http.server 8080
# 浏览器打开 http://localhost:8080
```

## 内容修改指南

- **微信号**：全站搜索 `13062500490`，出现在中文三个页面与 `en/` 三个页面中，替换即可
- **修改文案 / 价格 / 班型周期**：中文改根目录 HTML，英文改 `en/` 下对应 HTML
- **颜色与整体风格**：`assets/css/style.css` 顶部 `:root` 中的 CSS 变量
- **终端打字内容**：`assets/js/main.js` 中的 `TERMINAL_SCRIPT_ZH`（中文页）与 `TERMINAL_SCRIPT_EN`（英文页）
- **ICP 备案号**：在三个页面 footer 的 `.footer-bottom` 里自行添加，例如 `京ICP备XXXXXXXX号`

## 免责声明

站内薪资数据为公开招聘信息的参考区间，案例均为团队 / 带队项目；课程宣传不承诺"包就业"，请以咨询沟通内容为准。
