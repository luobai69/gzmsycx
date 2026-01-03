// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 检查用户是否已登录
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const currentUser = localStorage.getItem('currentUser');
    
    if (!isLoggedIn || !currentUser) {
        // 未登录，跳转回登录页面
        window.location.href = 'index.html';
        return;
    }
    
    // 获取DOM元素
    const logoutBtn = document.getElementById('logoutBtn');
    const featureItems = document.querySelectorAll('.feature-item');
    
    // 退出登录按钮点击事件
    logoutBtn.addEventListener('click', function() {
        if (confirm('确定要退出登录吗？')) {
            // 清除登录状态
            localStorage.removeItem('isLoggedIn');
            localStorage.removeItem('currentUser');
            
            // 跳转到登录页面
            window.location.href = 'index.html';
        }
    });
    
    // 为每个功能项添加点击事件
    featureItems.forEach(item => {
        item.addEventListener('click', function() {
            const feature = this.getAttribute('data-feature');
            handleFeatureClick(feature);
        });
    });
    
    // 处理功能项点击
    function handleFeatureClick(feature) {
        switch(feature) {
            case '粤菜历史':
                openCantoneseHistory();
                break;
            case '美食地图':
                openFoodMap();
                break;
            case '餐厅搜索':
                openRestaurantSearch();
                break;
            case 'AI推荐':
                openAIReview();
                break;
            case '路线规划':
                openRoutePlanning();
                break;
            case '个人中心':
                showUserProfile();
                break;
            default:
                alert(`功能"${feature}"正在开发中...`);
        }
    }
    
    // 故事地图功能
    function openCantoneseHistory() {
        // 在新标签页打开故事地图
        const historyWindow = window.open('https://www.geosceneonline.cn/geoscene/apps/storymaps/stories/177a1310cdcb41d1a48359b9adce2899', '_blank');
        // 如果新窗口被阻止，提示用户
        if (!historyWindow) {
            alert('无法打开新标签页，请检查浏览器设置或允许弹出窗口。');
        }
    }
    
    //美食地图
    function openFoodMap() {
    // 在新标签页打开美食故事地图页面
    const storyMapWindow = window.open('https://www.geosceneonline.cn/geoscene/apps/storymaps/stories/ab0b32c0db084121b7338c51fe01c1d6', '_blank');
    
    // 如果新窗口被阻止，提示用户
    if (!storyMapWindow) {
        alert('无法打开新标签页，请检查浏览器设置或允许弹出窗口。');
    }
}
    
    // 餐厅搜索功能 - 修改为新标签页打开
    function openRestaurantSearch() {
        // 在新标签页打开餐厅搜索页面
        const restaurantWindow = window.open('https://www.geosceneonline.cn/geoscene/apps/webappviewer/index.html?id=97abe3f11fa74e42bb8f1b3828b80ab4', '_blank');
        
        // 如果新窗口被阻止，提示用户
        if (!restaurantWindow) {
            alert('无法打开新标签页，请检查浏览器设置或允许弹出窗口。');
        }
    }
    
    // AI评价功能 - 修改为新标签页打开
    function openAIReview() {
        // 在新标签页打开AI聊天页面
        const chatWindow = window.open('chat.html', '_blank');
        
        // 如果新窗口被阻止，提示用户
        if (!chatWindow) {
            alert('无法打开新标签页，请检查浏览器设置或允许弹出窗口。');
        }
    }
    
    // 路线规划功能
    function openRoutePlanning() {
        alert('即将打开路线规划功能，正在开发中...\n\n规划您的美食之旅：\n- 从当前位置到餐厅\n- 多种交通方式\n- 实时路况信息');
    }
    
    // 个人中心功能
    function showUserProfile() {
        // 在新标签页打开个人中心页面
        const userWindow = window.open('person.html', '_blank');
    
        // 如果新窗口被阻止，提示用户
        if (!userWindow) {
            alert('无法打开新标签页，请检查浏览器设置或允许弹出窗口。');
        }
    }
    
    // 添加平滑滚动效果
    const scrollHint = document.querySelector('.scroll-hint');
    if (scrollHint) {
        scrollHint.addEventListener('click', function() {
            const gridSection = document.getElementById('gridPage');
            gridSection.scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    // 添加网格项入场动画延迟
    const gridItems = document.querySelectorAll('.animate-fade-in');
    gridItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
    });
    
    // 添加键盘快捷键支持
    document.addEventListener('keydown', function(e) {
        // ESC键退出登录
        if (e.key === 'Escape') {
            if (confirm('确定要退出登录吗？')) {
                logoutBtn.click();
            }
        }
        
        // 数字键1-6快速访问功能
        if (e.key >= '1' && e.key <= '6') {
            const index = parseInt(e.key) - 1;
            if (index < featureItems.length) {
                featureItems[index].click();
            }
        }
        
        // L键快速退出登录
        if (e.key === 'l' || e.key === 'L') {
            if (e.ctrlKey) {
                logoutBtn.click();
            }
        }
    });
});