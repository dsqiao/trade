import { BUY, DIVIDEND, SELL } from "../const.js";

const currentPrice = 0;
const data = [ {
  month: '202311',
  trans: [
    { day: 20, price: 498.5350, number: 3, direction: BUY, fee: 1.01, t: 1 },
    { day: 22, price: 489.9, number: 3, direction: BUY, fee: 1.01, t: 1 },
    { day: 22, price: 482.7, number: 5, direction: BUY, fee: 1.02, t: 1 },
    { day: 28, price: 477.01, number: 3, direction: BUY, fee: 1.01, t: 1 },
    { day: 30, price: 473.74, number: 3, direction: BUY, fee: 1.01, t: 1 },
  ]
}, {
  month: '202312',
  trans: [
    { day: 6, price: 466, number: 3, direction: BUY, fee: 1.01, t: 1 },
    { day: 6, price: 458, number: 5, direction: BUY, fee: 1.02, t: 1 },
    { day: 18, price: 499, number: 5, direction: SELL, fee: 1.05, t: 1 },
    { day: 18, price: 501.1, number: 5, direction: SELL, fee: 1.05, t: 1 },
  ]
}, {
  month: '202401',
  trans: [
    { day: 8, price: 510, number: 5, direction: SELL, fee: 1.05, t: 1 },
    { day: 8, price: 520, number: 5, direction: SELL, fee: 1.05, t: 1 },
    { day: 9, price: 533.35, number: 4, direction: SELL, fee: 1.04, t: 1 },
    { day: 9, price: 542.5, number: 1, direction: SELL, fee: 1.02, t: 1 },
  ]
}, {
  month: '202508',
  trans: [
    { day: 27, price: 175, number: 10, direction: BUY, fee: 1.04 },
  ]
}, {
  month: '202509',
  trans: [
    { day: 2, price: 168, number: 10, direction: BUY, fee: 0.40 },
    { day: 17, price: 170, number: 5, direction: BUY, fee: 0.39 },
  ]
}, {
  month: '202510',
  trans: [
    { day: 10, price: 190, number: 5, direction: BUY, fee: 1.03 },
    { day: 10, price: 186, number: 5, direction: BUY, fee: 1.03 },
    { day: 10, price: 181, number: 5, direction: BUY, fee: 1.03 },
    { day: 14, price: 180, number: 5, direction: BUY, fee: 1.03 },
    { day: 22, price: 178, number: 5, direction: BUY, fee: 1.03 },
  ]
}, {
  month: '202511',
  trans: [
    { day: 6, price: 186.83, number: 5, direction: BUY, fee: 1.03 },
    { day: 7, price: 183, number: 5, direction: BUY, fee: 1.03 },
  ]
}, {
  month: '202607',
  trans: [
    { day: 27, price: 199.9, number: 5, direction: BUY, fee: 1.03, t: 2 },
    { day: 27, price: 196, number: 8, direction: BUY, fee: 1.03 },
  ]
}, {
  month: '202608',
  trans: [
    { day: 4, price: 211, number: 5, direction: SELL, fee: 1.06, t: 2 },
    { day: 5, price: 222, number: 5, direction: SELL, fee: 1.06, t: 5 },
    { day: 24, price: 210, number: 5, direction: BUY, fee: 1.03, t: 3 },
    { day: 25, price: 213.5, number: 5, direction: SELL, fee: 1.06, t: 3 },
    { day: 26, price: 210, number: 5, direction: BUY, fee: 1.03, t: 4 },
    { day: 26, price: 220, number: 5, direction: SELL, fee: 1.06, t: 4 },
  ]
}, {
  month: '202609',
  trans: [
    { day: 4, price: 233, number: 5, direction: SELL, fee: 1.06, t: 6 },
    { day: 10, price: 220, number: 5, direction: BUY, fee: 1.03, t: 5 },
    { day: 14, price: 210, number: 5, direction: BUY, fee: 1.03, t: 6 },
    { day: 17, price: 220.52, number: 5, direction: SELL, fee: 1.06 },
    { day: 28, price: 230.2, number: 5, direction: SELL, fee: 1.06, t: 7 },
  ]
}, {
  month: '202610',
  trans: [
    { day: 5, price: 240, number: 5, direction: SELL, fee: 1.05 },
    { day: 9, price: 229.8, number: 5, direction: BUY, fee: 0.40, desc: '5 HKD', t: 7 },
  ]
}, {
  month: '202611',
  trans: [
    { day: 12, price: 160.63, number: 7, direction: BUY, fee: 1.03 },
  ]
} ];

// 分红记录（独立于股票交易）。amount: 税前分红金额；tax: 预扣税/股息费用；税后净额 = amount - tax。
const dividend = [
  { month: '202312', day: 29, direction: DIVIDEND, amount: 0.68, tax: 0.07, desc: '0.04/股 * 17 股' },
  { month: '202510', day: 3, direction: DIVIDEND, amount: 0.20, tax: 0.02, desc: '0.01/股 * 20 股' },
  { month: '202512', day: 29, direction: DIVIDEND, amount: 0.60, tax: 0.06, desc: '0.01/股 * 60 股' },
  { month: '202604', day: 2, direction: DIVIDEND, amount: 0.60, tax: 0.06, desc: '0.01/股 * 60 股' },
  { month: '202606', day: 29, direction: DIVIDEND, amount: 15, tax: 1.49, desc: '0.25/股 * 60 股' },
  { month: '202610', day: 2, direction: DIVIDEND, amount: 14.5, tax: 1.44, desc: '0.25/股 * 58 股' },
  { month: '202612', day: 24, direction: DIVIDEND, amount: 16.25, tax: 1.63, desc: '0.25/股 * 65 股' },
];

export { data, currentPrice, dividend };