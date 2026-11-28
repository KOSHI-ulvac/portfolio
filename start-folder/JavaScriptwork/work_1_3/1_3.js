
 // 合計金額を文字列で返す関数
const getTotalPrice = (price, quantity) => {
    return `合計金額は${price * quantity}円です`;
};

// 税込金額を計算する関数
const addTax = (total) => {
    return Math.floor(total * 1.1);
};

// 合計金額の取得
const totalMessage = getTotalPrice(1000, 2);

// 文字列から金額を数値として取り出す
const total = Number(totalMessage.replace("合計金額は", "").replace("円です", ""));

// 税抜金額の出力
console.log(`税抜金額は${total}円です`);

// 税込金額の出力
const taxedTotal = addTax(total);
console.log(`税込金額は${taxedTotal}円です`);
