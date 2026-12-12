module.exports = {
  // 飞书群机器人 Webhook 地址，形如
  // https://open.feishu.cn/open-apis/bot/v2/hook/xxxxxxxx
  webhook: process.env.FEISHU_WEBHOOK || "",
  // 可选：机器人开启「签名校验」时填签名密钥，没开则留空
  secret: process.env.FEISHU_SECRET || "",
};
