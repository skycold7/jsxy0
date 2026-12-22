hexo.extend.generator.register("random", function (locals) {
  const config = hexo.config.random || {};
  const themeConfig = hexo.theme.config; // 正确获取主题配置，统一用此变量
  const pjaxEn = themeConfig.pjax?.enable || false; // 加可选链，避免 pjax 未配置时报错
  const randomCount = 3; // 保留原随机数配置
  const posts = [];
  const link = locals.data.link || [];

  // 筛选需要参与随机的文章
  for (const post of locals.posts.data) {
    if (post.random !== false) posts.push(post.path);
  }

  // 处理友链列表数据
  const link_list = [];
  link.forEach(element => {
    // 加判断，避免 element.link_list 不存在时报错
    if (element.link_list && Array.isArray(element.link_list)) {
      element.link_list.forEach(link_list_item => {
        link_list.push(link_list_item);
      });
    }
  });

  // 生成随机文章相关 JS 代码
  let result = `var posts=${JSON.stringify(
    posts
  )};function toRandomPost(){
    ${pjaxEn ? "pjax.loadUrl('/'+posts[Math.floor(Math.random() * posts.length)]);" : "window.location.href='/'+posts[Math.floor(Math.random() * posts.length)];"}
  };`;

  // 修复：1. 定义 randomNumberFriend；2. 用 themeConfig 替代 theme；3. 加配置存在性判断
  const friendsEnable = themeConfig.friends?.enable || false;
  const footerListEnable = themeConfig.footer?.list?.enable || false;
  const randomNumberFriend = themeConfig.footer?.list?.randomFriends || 0; // 定义缺失的变量

  // 仅当所有条件满足时，才生成友链随机相关代码
  if (friendsEnable && footerListEnable && randomNumberFriend > 0) {
    result += `var friend_link_list=${JSON.stringify(link_list)};
    var refreshNum = 1;
    function friendChainRandomTransmission() {
      if (friend_link_list.length === 0) return; // 避免数组为空时报错
      const randomIndex = Math.floor(Math.random() * friend_link_list.length);
      const { name, link } = friend_link_list.splice(randomIndex, 1)[0];
      Snackbar.show({
        text:
          "点击前往按钮进入随机一个友链，不保证跳转网站的安全性和可用性。本次随机到的是本站友链：「" + name + "」",
        duration: 8000,
        pos: "top-center",
        actionText: "前往",
        onActionClick: function (element) {
          element.style.opacity = 0;
          window.open(link, "_blank");
        },
      });
    }
    function addFriendLinksInFooter() {
      var footerRandomFriendsBtn = document.getElementById("footer-random-friends-btn");
      if(!footerRandomFriendsBtn) return;
      footerRandomFriendsBtn.style.opacity = "0.2";
      footerRandomFriendsBtn.style.transitionDuration = "0.3s";
      footerRandomFriendsBtn.style.transform = "rotate(" + 360 * refreshNum++ + "deg)";
      const finalLinkList = [];
  
      let count = 0;
      const tempLinkList = [...friend_link_list]; // 复制数组，避免修改原数组
  
      while (tempLinkList.length && count < ${randomNumberFriend}) {
        const randomIndex = Math.floor(Math.random() * tempLinkList.length);
        const { name, link, avatar } = tempLinkList.splice(randomIndex, 1)[0];
  
        finalLinkList.push({
          name,
          link,
          avatar,
        });
        count++;
      }
  
      let html = finalLinkList
        .map(({ name, link }) => {
          return "<a class='footer-item' href='" + link + "' target='_blank' rel='noopener nofollow'>" + name + "</a>";
        })
        .join("");
  
      html += "<a class='footer-item' href='/link/'>更多</a>";
      const friendLinksContainer = document.getElementById("friend-links-in-footer");
      if (friendLinksContainer) friendLinksContainer.innerHTML = html; // 加容器存在性判断
  
      setTimeout(()=>{
        footerRandomFriendsBtn.style.opacity = "1";
      }, 300)
    };`;
  }

  return {
    path: config.path || "anzhiyu/random.js",
    data: result,
  };
});