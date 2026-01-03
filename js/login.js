// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 获取DOM元素
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const loginBtn = document.getElementById('loginBtn');
    const showRegisterBtn = document.getElementById('showRegisterBtn');
    const completeRegisterBtn = document.getElementById('completeRegisterBtn');
    const backToLogin = document.getElementById('backToLogin');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const regUsernameInput = document.getElementById('regUsername');
    const regPasswordInput = document.getElementById('regPassword');
    const regConfirmPasswordInput = document.getElementById('regConfirmPassword');
    const showPasswordCheckbox = document.getElementById('showPassword');
    const rememberMeCheckbox = document.getElementById('rememberMe');
    const forgotPasswordLink = document.getElementById('forgotPassword');
    
    // 错误/成功提示容器
    const loginError = document.createElement('div');
    loginError.className = 'error-message';
    loginForm.insertBefore(loginError, usernameInput);
    
    const registerError = document.createElement('div');
    registerError.className = 'error-message';
    registerForm.insertBefore(registerError, regUsernameInput);
    
    const registerSuccess = document.createElement('div');
    registerSuccess.className = 'success-message';
    registerForm.insertBefore(registerSuccess, regUsernameInput);
    
    // 初始化本地存储（模拟数据库）
    initializeLocalStorage();
    
    // 加载记住的密码
    loadRememberedPassword();
    
    // 显示注册表单
    showRegisterBtn.addEventListener('click', function() {
        loginForm.style.display = 'none';
        registerForm.style.display = 'block';
        clearMessages();
    });
    
    // 返回登录表单
    backToLogin.addEventListener('click', function(e) {
        e.preventDefault();
        registerForm.style.display = 'none';
        loginForm.style.display = 'block';
        clearMessages();
    });
    
    // 显示/隐藏密码功能
    showPasswordCheckbox.addEventListener('change', function() {
        const type = this.checked ? 'text' : 'password';
        regPasswordInput.type = type;
        regConfirmPasswordInput.type = type;
    });
    
    // 登录功能
    loginBtn.addEventListener('click', function() {
        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();
        
        // 验证输入
        if (!username || !password) {
            showMessage(loginError, '请输入账户和密码');
            return;
        }
        
        // 从本地存储获取用户数据
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(u => u.username === username && u.password === password);
        
        if (user) {
            // 登录成功
            if (rememberMeCheckbox.checked) {
                localStorage.setItem('rememberedUser', JSON.stringify({
                    username: username,
                    password: password,
                    timestamp: Date.now()
                }));
            } else {
                localStorage.removeItem('rememberedUser');
            }
            
            // 设置登录状态
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('currentUser', username);
            
            // 跳转到主页面
            window.location.href = 'main.html';
        } else {
            showMessage(loginError, '账户或密码错误');
        }
    });
    
    // 注册功能
    completeRegisterBtn.addEventListener('click', function() {
        const username = regUsernameInput.value.trim();
        const password = regPasswordInput.value.trim();
        const confirmPassword = regConfirmPasswordInput.value.trim();
        
        // 验证输入
        if (!username || !password || !confirmPassword) {
            showMessage(registerError, '请填写所有字段');
            return;
        }
        
        if (username.length < 3) {
            showMessage(registerError, '账户名至少需要3个字符');
            return;
        }
        
        if (password.length < 6) {
            showMessage(registerError, '密码至少需要6个字符');
            return;
        }
        
        if (password !== confirmPassword) {
            showMessage(registerError, '两次输入的密码不一致');
            return;
        }
        
        // 检查用户是否已存在
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const userExists = users.some(u => u.username === username);
        
        if (userExists) {
            showMessage(registerError, '该账户名已存在');
            return;
        }
        
        // 保存新用户
        users.push({
            username: username,
            password: password,
            registerDate: new Date().toISOString()
        });
        
        localStorage.setItem('users', JSON.stringify(users));
        
        // 显示成功消息
        showMessage(registerSuccess, '注册成功！正在返回登录页面...');
        
        // 清空注册表单
        regUsernameInput.value = '';
        regPasswordInput.value = '';
        regConfirmPasswordInput.value = '';
        
        // 3秒后返回登录页面
        setTimeout(() => {
            registerForm.style.display = 'none';
            loginForm.style.display = 'block';
            
            // 自动填充注册的用户名
            usernameInput.value = username;
            passwordInput.value = '';
            usernameInput.focus();
            
            clearMessages();
        }, 2000);
    });
    
    // 忘记密码功能
    forgotPasswordLink.addEventListener('click', function(e) {
        e.preventDefault();
        alert('请联系系统管理员重置密码！\n模拟数据：用户名: admin, 密码: 123456');
    });
    
    // 按Enter键登录
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            if (loginForm.style.display !== 'none') {
                loginBtn.click();
            } else if (registerForm.style.display !== 'none') {
                completeRegisterBtn.click();
            }
        }
    });
    
    // 辅助函数
    function initializeLocalStorage() {
        if (!localStorage.getItem('users')) {
            // 初始化一些测试用户
            const initialUsers = [
                { username: 'admin', password: '123456', registerDate: new Date().toISOString() },
                { username: 'user1', password: '123456', registerDate: new Date().toISOString() },
                { username: 'test', password: 'test123', registerDate: new Date().toISOString() }
            ];
            localStorage.setItem('users', JSON.stringify(initialUsers));
        }
    }
    
    function loadRememberedPassword() {
        const remembered = JSON.parse(localStorage.getItem('rememberedUser'));
        if (remembered && Date.now() - remembered.timestamp < 30 * 24 * 60 * 60 * 1000) {
            usernameInput.value = remembered.username || '';
            passwordInput.value = remembered.password || '';
            rememberMeCheckbox.checked = true;
        }
    }
    
    function showMessage(element, message) {
        element.textContent = message;
        element.style.display = 'block';
    }
    
    function clearMessages() {
        loginError.style.display = 'none';
        registerError.style.display = 'none';
        registerSuccess.style.display = 'none';
    }
});