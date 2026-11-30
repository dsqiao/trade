import { BUY } from '../../const.js';

// 当前股价（兜底价，配置 Finnhub token 后会被实时价覆盖）
const currentPrice = 0;

const data = [ {
  month: '202611',
  trans: [
    { day: 23, price: 159.88, number: 5, direction: BUY, fee: 1.03 },
  ]
} ];

export {
  data,
  currentPrice,
};
