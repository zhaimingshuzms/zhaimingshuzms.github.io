# 在文章页写批注

直接打开[序数文章](https://zhaimingshuzms.github.io/blog/ordinal-numbers-foundations/)。选中文字后点「写批注」，或直接点一条公式。批注支持 `$…$` 行内公式和 `$$…$$` 独立公式。看到「已存本机」即可关闭文章。未发布的草稿保存在当前浏览器。

已发布的批注也可以修改。展开正文里的「注 1」等标记，点「编辑批注」即可在原卡片内修改。点「预览」查看排版，点「发布修改…」提交，或点「返回阅读」保留本机草稿。也可以从文章顶部的「批注」列表打开原批注。作者授权发布后，原编号、顺序和引用位置都会保留。

## 发布

在输入框点「发布此条…」，或在「批注」里勾选多条，点「发布所选批注」。保留原文章标签页，在弹窗里完成授权，文章会自动把选中的批注发送给 GitHub。

首次使用时，私有发布窗口可能需要登录创建它的 ChatGPT 账号。点「在 GitHub 设置发布授权」，用 `zhaimingshuzms` 创建个人 GitHub App，安装时选择 **Only select repositories** 并勾选 **zhaimingshuzms.github.io**。应用使用仓库的 **Actions: write** 权限。之后发布会复用这项安装。只有对应 GitHub 用户能发布。

「GitHub 已接收」表示构建任务已排队。「已提交 GitHub」表示批注文件已写入仓库。「已上线」表示公开文章已经更新。构建失败或网络中断时可以用原批注重试。同一编号的同一批注只写入一次。发布记录中的「查看构建」打开该次任务。

## 仓库维护

批注保存在 `_blog/annotations/<文章 slug>.json`。文章页在作者授权后自动提交批次到 `Build blog` 的 `workflow_dispatch` 接口。手动维护时，`annotation_batch` 位于 **Actions → Build blog → Run workflow** 的下拉表单，留空可重新构建博客。**pages build and deployment** 是 GitHub Pages 的部署记录。
