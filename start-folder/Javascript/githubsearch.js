
document.getElementById("searchBtn").addEventListener("click", () => {
    const username = document.getElementById("username").value.trim();
    const resultDiv = document.getElementById("result");

    // 未入力時の処理
    if (!username) {
        resultDiv.textContent = "ユーザー名を入力してください。";
        return;
    }

    resultDiv.textContent = "検索中です...";

    // GitHub APIからユーザー情報を取得
    fetch(`https://api.github.com/users/${encodeURIComponent(username)}`)
        .then(res => {
            if (res.status === 404) {
                throw new Error("ユーザーが見つかりませんでした。");
            }

            if (!res.ok) {
                throw new Error("情報の取得に失敗しました。");
            }

            return res.json();
        })
        .then(data => {
            resultDiv.replaceChildren();

            const items = [
                ["ユーザー名", data.login],
                ["名前", data.name || "未設定"],
                ["フォロワー数", data.followers],
                ["公開リポジトリ数", data.public_repos]
            ];

            items.forEach(([label, value]) => {
                const p = document.createElement("p");
                const strong = document.createElement("strong");

                strong.textContent = label + "：";
                p.append(strong, String(value));
                resultDiv.appendChild(p);
            });

            const img = document.createElement("img");
            img.src = data.avatar_url;
            img.width = 100;
            img.alt = "プロフィール画像";
            resultDiv.appendChild(img);
        })
        .catch(err => {
            resultDiv.textContent = err.message;
        });
});
