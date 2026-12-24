import { BUY, DIVIDEND } from '../../const.js';

// 当前股价（兜底价，配置 Finnhub token 后会被实时价覆盖）
const currentPrice = 0;

const data = [ {
  month: '202611',
  trans: [
    { day: 23, price: 159.88, number: 5, direction: BUY, fee: 1.03 },
  ]
} ];

// 分红记录（独立于股票交易）。amount: 税前分红金额；tax: 预扣税/股息费用；税后净额 = amount - tax。
const dividend = [
  { month: '202612', day: 24, direction: DIVIDEND, amount: 1.25, tax: 0.12, desc: '0.25/股 * 5 股' },
];

export {
  data,
  currentPrice,
  dividend,
};
