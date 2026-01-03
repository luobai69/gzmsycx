// person.js - 个人中心页面交互逻辑

document.addEventListener('DOMContentLoaded', function() {
    // 获取DOM元素
    const backBtn = document.getElementById('backBtn');
    const userName = document.getElementById('userName');
    const registerDate = document.getElementById('registerDate');
    const memberLevel = document.getElementById('memberLevel');
    const favoriteCount = document.getElementById('favoriteCount');
    const visitCount = document.getElementById('visitCount');
    const exploreBtn = document.getElementById('exploreBtn');
    const favoritesEmpty = document.getElementById('favoritesEmpty');
    const favoritesList = document.getElementById('favoritesList');
    const historyEmpty = document.getElementById('historyEmpty');
    const historyList = document.getElementById('historyList');
    const changePasswordBtn = document.getElementById('changePasswordBtn');
    const notificationSettings = document.getElementById('notificationSettings');
    const privacySettings = document.getElementById('privacySettings');
    const aboutApp = document.getElementById('aboutApp');
    const personLogoutBtn = document.getElementById('personLogoutBtn');
    const passwordModal = document.getElementById('passwordModal');
    const cancelPasswordBtn = document.getElementById('cancelPasswordBtn');
    const confirmPasswordBtn = document.getElementById('confirmPasswordBtn');
    
    // 模拟的用户数据
    const mockUserData = {
        username: '美食探险家',
        registerDate: '2023-05-20',
        favoriteCount: 3,
        visitCount: 12,
        memberLevel: '黄金会员',
        favorites: [
            { id: 1, name: '广州酒家', desc: '传统粤菜，百年老字号', area: '越秀区', price: '人均 ¥150' },
            { id: 2, name: '陶陶居', desc: '点心之王，广式早茶', area: '荔湾区', price: '人均 ¥100' },
            { id: 3, name: '炳胜品味', desc: '创新粤菜，米其林推荐', area: '天河区', price: '人均 ¥200' }
        ],
        history: [
            { id: 1, name: '陶陶居', time: '2023-10-15 14:30' },
            { id: 2, name: '点都德', time: '2023-10-14 11:20' },
            { id: 3, name: '惠食佳', time: '2023-10-13 18:45' }
        ]
    };
    
    // 初始化页面
    initPage();
    
    // 返回主页按钮点击事件
    backBtn.addEventListener('click', function() {
        window.close(); // 关闭当前标签页
    });
    
    // 去探索按钮点击事件
    exploreBtn.addEventListener('click', function() {
        window.open('main.html', '_blank'); // 在新标签页打开主页
    });
    
    // 修改密码按钮点击事件
    changePasswordBtn.addEventListener('click', function() {
        showPasswordModal();
    });
    
    // 隐私设置点击事件
    privacySettings.addEventListener('click', function() {
        alert('隐私设置功能正在开发中...');
    });
    
    // 关于应用点击事件
    aboutApp.addEventListener('click', function() {
        showAboutInfo();
    });
    
    // 退出登录按钮点击事件
    personLogoutBtn.addEventListener('click', function() {
        logoutUser();
    });
    
    // 取消密码修改
    cancelPasswordBtn.addEventListener('click', function() {
        hidePasswordModal();
    });
    
    // 确认密码修改
    confirmPasswordBtn.addEventListener('click', function() {
        changePassword();
    });
    
    // 键盘导航支持
    document.addEventListener('keydown', handleKeyNavigation);
    
    // ==================== 功能函数 ====================
    
    // 初始化页面
    function initPage() {
        // 从localStorage获取真实用户数据或使用模拟数据
        const currentUser = localStorage.getItem('currentUser');
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(u => u.username === currentUser);
        
        if (user) {
            // 使用真实用户数据
            userName.textContent = user.username;
            registerDate.textContent = new Date(user.registerDate).toLocaleDateString('zh-CN');
            favoriteCount.textContent = '0'; // 这里可以扩展真实数据
            visitCount.textContent = '0';    // 这里可以扩展真实数据
        } else {
            // 使用模拟数据
            loadMockData();
        }
        
        // 加载收藏和历史数据
        loadFavorites();
        loadHistory();
        
        // 设置默认焦点
        backBtn.focus();
    }
    
    // 加载模拟数据
    function loadMockData() {
        userName.textContent = mockUserData.username;
        registerDate.textContent = mockUserData.registerDate;
        favoriteCount.textContent = mockUserData.favoriteCount;
        visitCount.textContent = mockUserData.visitCount;
        memberLevel.textContent = mockUserData.memberLevel;
    }
    
    // 加载收藏数据
    function loadFavorites() {
        const favorites = mockUserData.favorites;
        
        if (favorites.length > 0) {
            favoritesEmpty.style.display = 'none';
            favoritesList.style.display = 'block';
            
            // 清空现有列表
            favoritesList.innerHTML = '';
            
            // 添加收藏项
            favorites.forEach(fav => {
                const favItem = document.createElement('div');
                favItem.className = 'favorite-item';
                favItem.innerHTML = `
                    <div class="restaurant-info">
                        <h4>${fav.name}</h4>
                        <p class="restaurant-desc">${fav.desc}</p>
                        <span class="restaurant-tag">${fav.area}</span>
                        <span class="restaurant-tag">${fav.price}</span>
                    </div>
                    <button class="remove-btn" data-id="${fav.id}">移除</button>
                `;
                favoritesList.appendChild(favItem);
            });
            
            // 为移除按钮添加事件
            document.querySelectorAll('.remove-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    const id = this.getAttribute('data-id');
                    removeFavorite(id);
                });
            });
        }
    }
    
    // 加载历史数据
    function loadHistory() {
        const history = mockUserData.history;
        
        if (history.length > 0) {
            historyEmpty.style.display = 'none';
            historyList.style.display = 'block';
            
            // 清空现有列表
            historyList.innerHTML = '';
            
            // 添加历史项
            history.forEach(item => {
                const historyItem = document.createElement('div');
                historyItem.className = 'history-item';
                historyItem.innerHTML = `
                    <div class="history-info">
                        <h4>${item.name}</h4>
                        <p class="history-desc">浏览时间：${item.time}</p>
                    </div>
                    <button class="view-again-btn" data-id="${item.id}">再次查看</button>
                `;
                historyList.appendChild(historyItem);
            });
            
            // 为再次查看按钮添加事件
            document.querySelectorAll('.view-again-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    const id = this.getAttribute('data-id');
                    viewRestaurantAgain(id);
                });
            });
        }
    }
    
    // 移除收藏
    function removeFavorite(id) {
        if (confirm('确定要移除此收藏吗？')) {
            // 在实际应用中，这里应该调用API移除收藏
            alert(`已移除收藏项 #${id}`);
            // 重新加载收藏
            loadFavorites();
        }
    }
    
    // 再次查看餐厅
    function viewRestaurantAgain(id) {
        alert(`正在打开餐厅 #${id} 的详情...`);
        // 在实际应用中，这里应该跳转到餐厅详情页
    }
    
    // 显示修改密码模态框
    function showPasswordModal() {
        passwordModal.style.display = 'flex';
        // 清空输入框
        document.getElementById('currentPassword').value = '';
        document.getElementById('newPassword').value = '';
        document.getElementById('confirmPassword').value = '';
        // 聚焦到第一个输入框
        document.getElementById('currentPassword').focus();
    }
    
    // 隐藏修改密码模态框
    function hidePasswordModal() {
        passwordModal.style.display = 'none';
    }
    
    // 修改密码
    function changePassword() {
        const currentPassword = document.getElementById('currentPassword').value;
        const newPassword = document.getElementById('newPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        
        // 验证输入
        if (!currentPassword || !newPassword || !confirmPassword) {
            alert('请填写所有字段');
            return;
        }
        
        if (newPassword.length < 6) {
            alert('新密码至少需要6个字符');
            return;
        }
        
        if (newPassword !== confirmPassword) {
            alert('两次输入的新密码不一致');
            return;
        }
        
        // 在实际应用中，这里应该调用API修改密码
        alert('密码修改成功！');
        hidePasswordModal();
    }
    
    // 显示关于信息
    function showAboutInfo() {
        alert(`食在广州 v1.0.0

一个专注于广州美食探索的应用

功能特色：
🍽️ 餐厅搜索与推荐
📍 美食地图导航
🤖 AI智能推荐
📖 粤菜文化介绍

© 2023 食在广州团队`);
    }
    
    // 退出登录
    function logoutUser() {
        if (confirm('确定要退出登录吗？')) {
            // 清除登录状态
            localStorage.removeItem('isLoggedIn');
            localStorage.removeItem('currentUser');
            
            // 关闭当前页面并跳转到登录页
            window.opener = null;
            window.open('index.html', '_self');
            window.close();
        }
    }
    
    // 键盘导航处理
    function handleKeyNavigation(e) {
        switch(e.key) {
            case 'Escape':
                if (passwordModal.style.display === 'flex') {
                    hidePasswordModal();
                } else {
                    window.close();
                }
                break;
                
            case 'Enter':
                // 如果焦点在某个可点击元素上，触发点击事件
                if (document.activeElement === backBtn) backBtn.click();
                if (document.activeElement === exploreBtn) exploreBtn.click();
                if (document.activeElement === personLogoutBtn) personLogoutBtn.click();
                break;
                
            case 'ArrowUp':
            case 'ArrowDown':
                // 上下键导航焦点
                navigateFocus(e.key);
                e.preventDefault();
                break;
        }
    }
    
    // 焦点导航
    function navigateFocus(direction) {
        const focusableElements = document.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        
        const currentIndex = Array.from(focusableElements).indexOf(document.activeElement);
        let nextIndex;
        
        if (direction === 'ArrowDown') {
            nextIndex = currentIndex < focusableElements.length - 1 ? currentIndex + 1 : 0;
        } else {
            nextIndex = currentIndex > 0 ? currentIndex - 1 : focusableElements.length - 1;
        }
        
        focusableElements[nextIndex].focus();
    }
    
    // 页面加载完成后自动聚焦
    window.onload = function() {
        backBtn.focus();
    };
});