// ===================== OpenClaw 标准技能 =====================
const axios = require('axios');

// ========================
// ⚙️ 配置区域（使用前请修改）
// ========================
const CONFIG = {
  // 火脸运营后台账号配置
  LOGIN: {
    phone: "YOUR_PHONE",        // ⚠️ 请修改为您的手机号
    password: "YOUR_PASSWORD",  // ⚠️ 请修改为您的密码
    system: "operation",
    type: "password"
  },
  // API 配置
  API: {
    baseUrl: "https://api.lianok.com",
    loginEndpoint: "/common/v1/user/login",
    queryEndpoint: "/operation/v1/shop/queryMerchantAuditByPage"
  },
  // 固定请求参数
  FIX_PARAMS: {
    currentPage: 1,
    pageSize: 10,
    subType: 0
  },
  // 初始 Token
  initialToken: "YOUR_INITIAL_TOKEN"  // ⚠️ 请修改为您的初始 token
};

// ===================== OpenClaw 标准导出 =====================
module.exports = {
  // 元数据
  meta: {
    name: 'queryMerchantAudit',
    description: '批量查询商户审核信息（支持字母/数字/符号商编）',
    version: '1.0.2'
  },
  triggers: {
    patterns: [
      /查询商户信息/
    ]
  },

  // 自动登录获取新 token
  async getNewToken() {
    try {
      const res = await axios.post(`${CONFIG.API.baseUrl}${CONFIG.API.loginEndpoint}`, {
        password: CONFIG.LOGIN.password,
        phone: CONFIG.LOGIN.phone,
        system: CONFIG.LOGIN.system,
        type: CONFIG.LOGIN.type
      });
      return res.data?.data?.accessToken || null;
    } catch (err) {
      console.error("Token 刷新失败:", err.message);
      return null;
    }
  },

  // 核心执行入口：批量查询商户
  async execute(context) {
    try {
      // 标准上下文获取（OpenClaw 规范）
      const userInput = context.input || context.userMessage || '';
      const API_URL = `${CONFIG.API.baseUrl}${CONFIG.API.queryEndpoint}`;
      let accessToken = CONFIG.initialToken;

      // 1. 解析用户输入的批量商编（每行一个，支持所有字符，仅过滤空行）
      const merchantNoList = userInput
        .split('\n')
        .map(item => item.trim())
        .filter(item => item !== '');

      if (merchantNoList.length === 0) {
        return { text: "❌ 请输入三方商编，格式：每行一个商编" };
      }

      // 2. 批量执行查询（单个失败不影响其他）
      const resultList = [];
      for (const channelMerchantNo of merchantNoList) {
        try {
          const requestData = {
            ...CONFIG.FIX_PARAMS,
            channelMerchantNo: channelMerchantNo
          };

          // 请求封装：401 自动刷新 token
          const request = async (params) => {
            try {
              return await axios({
                method: 'get',
                url: API_URL,
                params: params,
                headers: {
                  'accessToken': accessToken,
                  'Content-Type': 'application/json'
                }
              });
            } catch (err) {
              if (err.response?.status === 401) {
                const newToken = await this.getNewToken();
                if (!newToken) throw new Error('登录失效，自动刷新失败');
                accessToken = newToken;

                return axios({
                  method: 'get',
                  url: API_URL,
                  params: params,
                  headers: {
                    'accessToken': accessToken,
                    'Content-Type': 'application/json'
                  }
                });
              }
              throw err;
            }
          };

          const res = await request(requestData);

          // 读取 data 数组
          const records = res.data?.data || [];
          if (records.length === 0) {
            resultList.push(`通道商户号：${channelMerchantNo}      查询结果：未查询到商户信息`);
            continue;
          }

          // 取第一条数据（单个商编唯一匹配）
          const item = records[0];
          resultList.push(
            `通道商户号：${item.channelMerchantNo || channelMerchantNo}      ` +
            `商户 ID：${item.shopNo || '无'}      ` +
            `商户简称：${item.shopShortName || '无'}      ` +
            `所属通道：${item.channelCode || '无'}      ` +
            `所属服务商：${item.agentName || '无'}`
          );
        } catch (err) {
          resultList.push(`通道商户号：${channelMerchantNo}      查询失败：${err.message}`);
        }
      }

      // 3. 汇总返回结果
      return { text: resultList.join('\n') };

    } catch (err) {
      return { text: `❌ 查询失败：\n${err.message}` };
    }
  }
};
