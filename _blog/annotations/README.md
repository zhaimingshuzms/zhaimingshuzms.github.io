# 在文章页写批注

第一次在当前浏览器写批注时，给文章地址加上 `?annotate=1`，例如[序数文章的作者模式](https://zhaimingshuzms.github.io/blog/ordinal-numbers-foundations/?annotate=1)。此后这个浏览器会记住作者入口。普通阅读页面只展示已发布的旁注。

1. 选中同一段中的文字，或点一条公式，打开批注输入框。支持 `$…$` 行内公式和 `$$…$$` 独立公式。
2. 看到「已存本机」后即可关闭文章。草稿保存在当前浏览器，尚未发布时不会自动跨设备同步。清除站点数据也会清除本机草稿。
3. 打开待发布列表，勾选要公开的批注。使用 GitHub 网页发布时，先复制所选内容，在[博客构建工作流](https://github.com/zhaimingshuzms/zhaimingshuzms.github.io/actions/workflows/blog.yml)选择 **Run workflow** 和 **main**，将内容粘贴到 **annotation_batch**，确认运行。需要用仓库所有者的 GitHub 账号操作。
4. 构建成功后重新打开文章，旁注标记会出现在原文旁。点击标记可展开或收起。网络中断时可以用相同的批注编号重试。

每篇文章的公开批注保存在 `_blog/annotations/<文章 slug>.json`，与文章 Markdown 分开。公开仓库的提交一旦写入就能被查看，页面上线需要等待构建完成。

配置专用[发布服务](../../annotation-service/)后，可以在文章页登录、提交所选批注，省去复制到工作流表单的步骤。
