// 税抜金額を計算する関数
const getTotalPrice = (price, quantity) => price * quantity;

// 税込金額を計算する関数
const addTax = total => total * 1.1;

// 税抜金額
const total = getTotalPrice(1000, 2);

console.log(`税抜金額は${total}円です`);

// 税込金額
const taxedTotal = addTax(total);

console.log(`税込金額は${taxedTotal}円です`);