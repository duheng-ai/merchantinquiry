---
name: merchantinquiry
description: 批量查询商户审核信息（支持字母/数字/符号商编，401 自动刷新 token）
version: 1.0.2
---

# merchantinquiry - 批量查询商户审核信息

## 触发条件

当用户消息包含以下关键词时触发：
- `查询商户信息`

## 功能说明

- **批量查询** - 支持多行三方商编批量查询（字母/数字/符号）
- **401 自动刷新 token** - Token 失效时自动重新登录
- **容错处理** - 单个查询失败不影响其他商户
- **格式校验** - 自动过滤空行

## 输入格式

```
查询商户信息
E1809488580
849471172980097
104890
```

## 输出格式

```
通道商户号：xxx      商户 ID：xxx      商户简称：xxx      所属通道：xxx      所属服务商：xxx
通道商户号：xxx      查询结果：未查询到商户信息
```

## 固定参数

| 参数 | 默认值 | 说明 |
|------|--------|------|
| currentPage | 1 | 当前页码 |
| pageSize | 10 | 每页数量 |
| subType | 0 | 子类型 |

## 特性

- ✅ **401 自动刷新 token** - Token 失效时自动重新登录并更新全局 token
- ✅ **批量处理** - 支持一次查询多个三方商编（每行一个，支持所有字符）
- ✅ **容错处理** - 单个商编查询失败不影响其他

## API

- **接口**: `https://api.lianok.com/operation/v1/shop/queryMerchantAuditByPage`
- **登录**: `https://api.lianok.com/common/v1/user/login`
- **Header**: `accessToken`

> ⚠️ **注意**: Token 自动刷新功能需要配置您自己的火脸运营后台账号密码（手机号 + 密码），请修改 `index.js` 中的 `CONFIG` 配置区域。

## 版本

- **当前版本**: v1.0.2
- **更新日期**: 2026-04-14
- **GitHub**: https://github.com/duheng-ai/merchantinquiry

## 相关文件

- `README.md` - 详细使用说明
- `CHANGELOG.md` - 完整更新日志
