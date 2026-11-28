const val1Input = document.getElementById("value1");
const val2Input = document.getElementById("value2");
const operatorSelect = document.getElementById("choice");
const formulaArea = document.getElementById("formula");
const resultArea = document.getElementById("result");

// 入力内容が変更されたら計算する
val1Input.addEventListener("input", calculate);
val2Input.addEventListener("input", calculate);
operatorSelect.addEventListener("change", calculate);

// 計算処理
function calculate() {
    const val1 = parseFloat(val1Input.value);
    const val2 = parseFloat(val2Input.value);
    const operator = operatorSelect.value;

    // 未入力の場合
    if (isNaN(val1) || isNaN(val2)) {
        formulaArea.textContent = "計算式：";
        resultArea.textContent = "両方の数値を入力してください";
        return;
    }

    let result;
    let symbol;

    // 足し算
    if (operator === "addition") {
        result = val1 + val2;
        symbol = "+";

    // 引き算
    } else if (operator === "subtraction") {
        result = val1 - val2;
        symbol = "-";

    // 掛け算
    } else if (operator === "multiplication") {
        result = val1 * val2;
        symbol = "×";

    // 割り算
    } else if (operator === "division") {
        if (val2 === 0) {
            formulaArea.textContent = "計算式：";
            resultArea.textContent = "0で割る事はできません。";
            return;
        }

        result = val1 / val2;
        symbol = "÷";

    } else {
        formulaArea.textContent = "計算式：";
        resultArea.textContent = "演算子が正しくありません。";
        return;
    }

    // 計算式と結果を表示
    formulaArea.textContent = `計算式：${val1} ${symbol} ${val2}`;
    resultArea.textContent = `計算結果：${result}`;
}