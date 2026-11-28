# 在文章页写批注

直接打开[序数文章](https://zhaimingshuzms.github.io/blog/ordinal-numbers-foundations/)即可写批注。写作时无需登录，只有发布者需要在 GitHub 确认身份。

1. 选中同一段中的文字后点「写批注」，或直接点一条公式。批注支持 `$…$` 行内公式和 `$$…$$` 独立公式。
2. 看到「已存本机」后即可关闭文章。草稿保存在当前浏览器，尚未发布时不会自动跨设备同步。清除站点数据也会清除本机草稿。
3. 在输入框旁点「发布此条…」，或在文章顶部的「本机批注」里勾选多条，再点「通过 GitHub 发布」。打开[GitHub 发布页](https://github.com/zhaimingshuzms/zhaimingshuzms.github.io/actions/workflows/blog.yml)，用博客所有者账号选择 **Run workflow** 和 **main**，将复制的批注粘贴到 **annotation_batch**，确认运行。GitHub 会使用当前登录会话。
4. 构建成功后重新打开文章，旁注标记会出现在原文旁。点击标记可展开或收起。网络中断时可以用相同的批注编号重试。

每篇文章的公开批注保存在 `_blog/annotations/<文章 slug>.json`，与文章 Markdown 分开。公开仓库的提交一旦写入就能被查看，页面上线需要等待构建完成。

默认发布流程只用 GitHub。如果希望在文章页内完成授权并提交，可选配[发布服务](../../annotation-service/)来处理登录回调。
