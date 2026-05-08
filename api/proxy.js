const axios = require('axios');

module.exports = async (req, res) => {
  // 允许跨域
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // 获取 Dify 的 API Key (从环境变量读取)
  const DIFY_API_KEY = process.env.DIFY_API_KEY;
  // 目标 Dify 域名
  const DIFY_BASE_URL = 'https://api.dify.ai/v1'; // 请替换为你实际的 Dify 域名

  try {
    const response = await axios({
      method: req.method,
      url: `${DIFY_BASE_URL}${req.url.replace('/api/proxy', '')}`,
      headers: {
        'Authorization': `Bearer ${DIFY_API_KEY}`,
        'Content-Type': 'application/json'
      },
      data: req.body
    });
    res.status(response.status).json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json(error.response?.data || { error: 'Proxy Error' });
  }
};