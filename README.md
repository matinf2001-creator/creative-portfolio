# CREATIVE PORTFOLIO
jqueryを使用したポートフォリオサイトです。jqeuryの練習をするために作成しました。

# 使用技術
- HTML
- CSS
- JavaScript
- jQeury

## 実装機能
- datepickerによる日付検索
- isotopeによるカテゴリーフィルター
- magnific popupによる画像ギャラリー
- validatorにフォーム入力検証

それぞれの機能について説明します。まずdatepickerは、日付入力をサポートする機能です。formのinputにdatepickerを設定すると、入力時にカレンダー型のUIが表示され、日付を選択することができます。ユーザーは直感的に日付を入力することができ、便利です。この機能は、worksセクションの日付フィルターを実装するために用いられました。次にisotopeは、グリッド要素のフィルタリング・並び替え・アニメーション配置ができるライブラリです。worksセクションの作品を並べるために使用しました。filterを設定することで、特定の条件を満たす作品のみを表示することができます。また、filter上で表示する作品の個数で条件付けすることにより、Load Moreボタンとその機能を実装することができます。3つ目にmagnific popupは、選択された要素のポップアップを表示することができます。isotopeと連携することにより、filterで選択された作品のみポップアップを表示することができます。最後にvalidatorは、formの入力要素を検証する機能です。特筆すべき機能は、rulesとmessagesです。rulesに適応したいvalidation(入力必須や文字数制限など)を設定することができます。もしそのvalidationに違反した場合、messagesに設定したコメントを画面上に表示することができます。rulesとmessagesのほかにもaddMethod,onkeyup, onfoucusout, onclick, errorElement, errorClass, hightlight, unhighlight, errorPlacement, submitHandler, invalidHandlerなどの設定項目があります。

# デザイン
- Swiss Modernist
- レスポンシブデザイン
- CSSアニメーション
