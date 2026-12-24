import { BUY, DIVIDEND } from '../const.js';

const currentPrice = 0;
const data = [ {
  month: '202612',
  trans: [
    { day: 7, price: 668.36, number: 15, direction: BUY, fee: 1.06 },
  ]
} ];

// 分红记录（独立于股票交易）。amount: 税前分红金额；tax: 预扣税/股息费用；税后净额 = amount - tax。
const dividend = [
  { month: '202612', day: 24, direction: DIVIDEND, amount: 30.66, tax: 3.07, desc: '2.0439/股 * 15 股' },
];

export { data, currentPrice, dividend };
