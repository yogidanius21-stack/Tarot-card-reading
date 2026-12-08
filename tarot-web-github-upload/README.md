# 塔罗占卜网页

## 发布到 GitHub Pages

1. 将本目录中的所有文件和 `cards/` 文件夹上传到 GitHub 仓库根目录。
2. 在仓库中打开 **Settings → Pages**。
3. 在 **Build and deployment** 中选择 **Deploy from a branch**。
4. Branch 选择 `main`，目录选择 `/(root)`，保存后等待 GitHub Pages 发布。
5. 发布地址通常为 `https://<你的 GitHub 用户名>.github.io/<仓库名>/`。

## 当前牌面图片说明

牌面数据使用 `cards-data.js` 中的 Archive.org 图片地址。网页可以直接加载这些线上图片；如需不依赖第三方图片站点，应先将全部牌面图片下载到仓库并将数据地址改为相对路径。当前 `cards/` 目录包含 8 张本地图片，不是完整的 78 张牌图。

## 牌面图片来源与授权

完整 78 张 Rider–Waite 牌图已放在 `cards/`，网页通过本地相对路径加载。图片来自 Internet Archive 的 [rider-waite-small-jpeg](https://archive.org/details/rider-waite-small-jpeg)，其元数据标注为 [Public Domain Mark 1.0](https://creativecommons.org/publicdomain/mark/1.0/)。牌图适合随网页仓库一起发布。
