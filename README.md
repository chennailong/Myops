# 码上运维 · Linux 运维学习与实战社区

一套纯静态的前端站点，面向想了解 / 转行 Linux 运维的新人，介绍运维是什么、行业前景、8 大运维方向、脱产 / 半脱产课程与脱敏项目案例，并引导添加微信（13062500490）咨询。

同时服务两个域名：**985cn.cn** 与 **211cn.cn**（同一套页面，无需分别维护）。

## 版本记录

- **v1.1** 初始版本：深色科技风站点（首页 / 课程体系 / 项目案例）
- **v1.2** 白色简约主题：白色底 + 淡蓝 / 淡绿点缀，黑色字体为主，保留终端深色卡片作视觉对比

## 页面结构

| 文件 | 内容 |
| --- | --- |
| `index.html` | 首页：运维是什么、薪资与前景、适合人群、运维 8 大方向、三阶段路线、项目案例精选、团队介绍、FAQ、微信咨询 |
| `courses.html` | 课程体系：9 个方向（系统 / 网络 / 安全 / 主机 / 监控 / 容器 / 中间件 / 数据库 / 云原生 SRE），每个方向列出技术点、课程模块、脱产与半脱产周期 |
| `projects.html` | 项目案例：6 个脱敏项目（BBA 某国际车企、上市医疗器械、省级运营商、大型零售、物联网边缘计算、高校 ERP） |
| `assets/` | 全站样式、交互脚本（打字机终端、节点背景动画、数字滚动、滚动出现、复制微信号）、favicon |
| `deploy/nginx-985cn-211cn.conf` | nginx 站点配置（双域名 + gzip + 缓存 + HTTPS 示例） |
| `ai-chatbot/` | 之前做的命令行 AI 聊天机器人（与本站点无关，保留备查） |

## 特点

- **零依赖**：纯 HTML / CSS / JS，无框架、无 CDN、无外链字体，国内访问快、可直接部署
- **动效**：首屏节点网络背景、终端命令打字机、滚动渐显、数字滚动、薪资条动画，全部使用 CSS / 原生 JS 实现
- **响应式**：手机、平板、桌面自适应
- **SEO**：每页都有 title / description / keywords / Open Graph，附 `sitemap.xml` 与 `robots.txt`
- **隐私合规**：页面不出现任何个人信息；所有项目均已脱敏；薪资标注为参考区间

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

- **微信号**：全站搜索 `13062500490`，出现在 index / courses / projects 三个页面中，替换即可
- **修改文案 / 价格 / 班型周期**：直接改对应的 HTML 文件
- **颜色与整体风格**：`assets/css/style.css` 顶部 `:root` 中的 CSS 变量
- **终端打字内容**：`assets/js/main.js` 中的 `TERMINAL_SCRIPT`
- **ICP 备案号**：在三个页面 footer 的 `.footer-bottom` 里自行添加，例如 `京ICP备XXXXXXXX号`

## 免责声明

站内薪资数据为公开招聘信息的参考区间，案例均已脱敏；课程宣传不承诺"包就业"，请以咨询沟通内容为准。
