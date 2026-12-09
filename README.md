# 塔罗占卜网页

## 发布到 GitHub Pages

1. 将本目录中的所有文件和 `cards/` 文件夹上传到 GitHub 仓库根目录。
2. 在仓库中打开 **Settings → Pages**。
3. 在 **Build and deployment** 中选择 **Deploy from a branch**。
4. Branch 选择 `main`，目录选择 `/(root)`，保存后等待 GitHub Pages 发布。
5. 发布地址通常为 `https://<你的 GitHub 用户名>.github.io/<仓库名>/`。

## 当前牌面图片说明

`cards/` 目录包含完整的 78 张本地牌图，`cards-data.js` 使用相对路径加载，不依赖第三方图片站点。请上传整个 `cards/` 文件夹及网页文件，保持目录结构不变。

## 牌面图片来源与授权

完整 78 张 Rider–Waite 牌图已放在 `cards/`，网页通过本地相对路径加载。图片来自 Internet Archive 的 [rider-waite-small-jpeg](https://archive.org/details/rider-waite-small-jpeg)，其元数据标注为 [Public Domain Mark 1.0](https://creativecommons.org/publicdomain/mark/1.0/)。牌图适合随网页仓库一起发布。

## 选牌与解读

网页按顺序提供用户参与式洗牌、横向滑动切牌和逐牌位选牌。洗牌时轻触可再洗、长按持续洗，散牌堆会逐渐收拢；切牌时左右滑动牌背牌堆；选牌时先看当前牌位提示，再从完整 78 张牌的环形扇面滑动浏览、缩放并点选。已选牌可撤回；全部牌位选完后统一翻牌，再进入中文优先、英文内容默认折叠的解读页。
