# 批量查询商户审核信息技能 (merchantinquiry)

支持字母/数字/符号商编批量查询，401 自动刷新 Token。

---

## 📦 技能信息

| 项目 | 值 |
|------|-----|
| **技能 ID** | `merchantinquiry` |
| **技能名称** | 批量查询商户审核信息 |
| **技能目录名** | `merchantinquiry` |
| **版本** | v1.0.2 |
| **作者** | duheng |
| **更新日期** | 2026-04-14 |
| **GitHub** | https://github.com/duheng-ai/merchantinquiry |
| **位置** | `~/.openclaw/skills/merchantinquiry/` |

---

## 🚀 功能特性

- ✅ **批量查询** - 支持多行三方商编批量查询（字母/数字/符号）
- ✅ **401 自动刷新 token** - Token 失效时自动重新登录并更新全局 token
- ✅ **容错处理** - 单个查询失败不影响其他商户
- ✅ **格式校验** - 自动过滤空行

---

## 📥 快速安装

### Windows (PowerShell)

**一条命令安装：**
```powershell
powershell -Command "iwr -useb https://raw.githubusercontent.com/duheng-ai/merchantinquiry/main/install.ps1 | iex"
```

### Linux / macOS (Bash)

```bash
curl -fsSL https://raw.githubusercontent.com/duheng-ai/merchantinquiry/main/install.sh | bash
```

### 手动安装

```bash
# 1. 克隆仓库
git clone https://github.com/duheng-ai/merchantinquiry.git ~/.openclaw/workspace/skills/merchantinquiry

# 2. 安装依赖
cd ~/.openclaw/workspace/skills/merchantinquiry
npm install

# 3. 配置账号密码
# 编辑 index.js，修改 CONFIG 中的 phone 和 password

# 4. 重启网关
openclaw gateway restart
```

---

## 📝 使用示例

### 单条查询

**输入：**
```
查询商户信息
E1809488580
```

**输出：**
```
通道商户号：E1809488580      商户 ID：119539      商户简称：壹众贸易      所属通道：heLiBao      所属服务商：火脸 WiFi
```

### 批量查询

**输入：**
```
查询商户信息
E1809488580
849471172980097
104890
```

**输出：**
```
通道商户号：E1809488580      商户 ID：119539      商户简称：壹众贸易      所属通道：heLiBao      所属服务商：火脸 WiFi
通道商户号：849471172980097      商户 ID：119072      商户简称：碧娜丽斯建工店      所属通道：jiaLian      所属服务商：敷本商业品牌管理（广州）有限公司
通道商户号：104890      查询结果：未查询到商户信息
```

---

## 🔧 安装说明

### 前置条件

- OpenClaw 已安装并运行
- Node.js 14+ 已安装
- **火脸运营后台账号** - 用于 Token 自动刷新（需自行准备）

### 安装步骤

1. **确认技能位置**
   ```
   ~/.openclaw/skills/merchantinquiry/
   ```

2. **配置账号密码**
   
   编辑 `index.js`，修改顶部 **配置区域** 的参数：
   
   ```javascript
   const CONFIG = {
     LOGIN: {
       phone: "您的手机号",      // ⚠️ 请修改为您的手机号
       password: "您的密码",     // ⚠️ 请修改为您的密码
       system: "operation",
       type: "password"
     },
     API: {
       baseUrl: "https://api.lianok.com",
       loginEndpoint: "/common/v1/user/login",
       queryEndpoint: "/operation/v1/shop/queryMerchantAuditByPage"
     },
     initialToken: "YOUR_INITIAL_TOKEN"  // ⚠️ 请修改为您的初始 token
   };
   ```
   
   > ⚠️ **重要**: 
   > - 必须修改 `phone` 和 `password` 为您自己的火脸运营后台账号
   > - 默认配置仅用于演示，不修改将导致查询失败
   > - 请妥善保管您的账号密码，不要提交到版本控制系统

3. **安装依赖**
   ```bash
   cd ~/.openclaw/skills/merchantinquiry
   npm install
   ```

4. **重启网关**（如需要）
   ```bash
   openclaw gateway restart
   ```

5. **验证配置**
   ```bash
   node run.js "E1809488580"
   ```

---

## ⚙️ 配置参数说明

| 参数 | 说明 | 是否必须修改 |
|------|------|-------------|
| `LOGIN.phone` | 火脸运营后台手机号 | ✅ 必须 |
| `LOGIN.password` | 火脸运营后台密码 | ✅ 必须 |
| `API.baseUrl` | API 基础 URL | ❌ 一般无需修改 |
| `API.loginEndpoint` | 登录接口路径 | ❌ 一般无需修改 |
| `API.queryEndpoint` | 查询接口路径 | ❌ 一般无需修改 |
| `initialToken` | 初始 Token（可选） | ❌ 可选 |

---

## 🧪 测试方法

### 方法 1：运行测试脚本

```bash
cd ~/.openclaw/skills/merchantinquiry
node run.js "E1809488580\n849471172980097"
```

### 方法 2：在 OpenClaw 中调用

发送消息：
```
查询商户信息
E1809488580
849471172980097
```

---

## 📁 文件结构

```
merchantinquiry/
├── README.md              # 本文件（使用说明）
├── CHANGELOG.md           # 完整更新日志
├── SKILL.md               # OpenClaw 技能描述文件
├── index.js               # 技能主程序（含配置区域）
├── run.js                 # 测试运行脚本
├── package.json           # 依赖配置
└── package-lock.json      # 依赖锁定
```

---

## 🐛 已知问题

暂无

---

## 📊 性能指标

| 指标 | 数值 |
|------|------|
| API 调用次数 | 1 次/商编 |
| 查询耗时 | ~0.5 秒/商编 |
| Token 管理 | 自动刷新 |
| 商编格式 | 字母/数字/符号 |

---

## 📞 技术支持

| 项目 | 信息 |
|------|------|
| **作者** | duheng |
| **技能版本** | v1.0.2 |
| **最后更新** | 2026-04-14 |
| **技能位置** | `~/.openclaw/skills/merchantinquiry/` |
| **GitHub 仓库** | https://github.com/duheng-ai/merchantinquiry |

---

## 📄 许可证

MIT License
