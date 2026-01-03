// chat.js - AI聊天页面交互逻辑

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 获取DOM元素
    const closeBtn = document.getElementById('closeBtn');
    const chatMessages = document.getElementById('chatMessages');
    const messageInput = document.getElementById('messageInput');
    const sendBtn = document.getElementById('sendBtn');
    const welcomeTime = document.getElementById('welcomeTime');
    
    // 设置欢迎消息的时间
    welcomeTime.textContent = getCurrentTime();
    
    // 存储对话历史
    let conversationHistory = [
        {
            role: "assistant",
            content: `您好！我是食在广州的AI智能客服，我可以为您提供：

🍽️ **餐厅推荐** - 根据您的口味推荐餐厅
📍 **美食导航** - 帮您找到最佳美食路线
💰 **优惠信息** - 提供最新餐厅优惠
🌟 **特色介绍** - 介绍粤菜文化和历史

有什么我可以帮助您的吗？`
        }
    ];
    
    // 常见问题快捷按钮
    const quickQuestions = [
        "推荐一家粤菜餐厅",
        "广州有什么必吃美食？",
        "哪里有便宜的餐厅？",
        "介绍下粤菜的历史",
        "帮我规划美食路线"
    ];
    
    // 添加快捷问题按钮
    addQuickQuestionButtons();
    
    // 关闭按钮点击事件
    closeBtn.addEventListener('click', function() {
        window.close();
    });
    
    // 发送按钮点击事件
    sendBtn.addEventListener('click', sendMessage);
    
    // 输入框按键事件
    messageInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            sendMessage();
        }
    });
    
    // 输入框输入事件，控制发送按钮状态
    messageInput.addEventListener('input', function() {
        sendBtn.disabled = !this.value.trim();
    });
    
    // 页面加载后自动聚焦输入框
    messageInput.focus();
    
    // ==================== 函数定义 ====================
    
    // 获取当前时间
    function getCurrentTime() {
        const now = new Date();
        return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    }
    
    // 添加快速问题按钮
    function addQuickQuestionButtons() {
        const quickQuestionsContainer = document.createElement('div');
        quickQuestionsContainer.className = 'quick-questions';
        quickQuestionsContainer.id = 'quickQuestions';
        
        quickQuestions.forEach(question => {
            const button = document.createElement('button');
            button.className = 'quick-question-btn';
            button.textContent = question;
            button.addEventListener('click', () => {
                messageInput.value = question;
                messageInput.focus();
                sendBtn.disabled = false;
            });
            quickQuestionsContainer.appendChild(button);
        });
        
        // 在输入区域之前插入快捷问题
        const chatInputArea = document.querySelector('.chat-input-area');
        chatInputArea.parentNode.insertBefore(quickQuestionsContainer, chatInputArea);
    }
    
    // 发送消息
    async function sendMessage() {
        const message = messageInput.value.trim();
        
        if (!message) return;
        
        // 清空输入框并禁用发送按钮
        messageInput.value = '';
        sendBtn.disabled = true;
        
        // 添加用户消息到界面
        addMessageToUI('user', message);
        
        // 添加到历史记录
        conversationHistory.push({
            role: "user",
            content: message
        });
        
        // 显示思考中的状态
        showThinkingIndicator();
        
        try {
            // 调用AI响应函数
            const aiResponse = await getAIResponse(message);
            
            // 移除思考指示器
            removeThinkingIndicator();
            
            // 添加AI回复到界面
            addMessageToUI('bot', aiResponse);
            
            // 添加到历史记录
            conversationHistory.push({
                role: "assistant",
                content: aiResponse
            });
            
        } catch (error) {
            console.error('AI响应错误:', error);
            removeThinkingIndicator();
            
            // 显示错误消息
            addMessageToUI('bot', '抱歉，我遇到了点问题。请稍后再试或联系管理员。');
            
            conversationHistory.push({
                role: "assistant",
                content: '抱歉，我遇到了点问题。请稍后再试或联系管理员。'
            });
        }
        
        // 重新启用发送按钮（如果需要的话）
        sendBtn.disabled = !messageInput.value.trim();
        messageInput.focus();
    }
    
    // 显示思考指示器
    function showThinkingIndicator() {
        const thinkingDiv = document.createElement('div');
        thinkingDiv.className = 'message bot';
        thinkingDiv.id = 'thinkingIndicator';
        thinkingDiv.innerHTML = `
            <div class="message-content">
                <div class="thinking-indicator">
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                </div>
            </div>
        `;
        chatMessages.appendChild(thinkingDiv);
        scrollToBottom();
    }
    
    // 移除思考指示器
    function removeThinkingIndicator() {
        const indicator = document.getElementById('thinkingIndicator');
        if (indicator) {
            indicator.remove();
        }
    }
    
    // 添加消息到UI
    function addMessageToUI(sender, content) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}`;
        messageDiv.innerHTML = `
            <div class="message-content">
                ${content.replace(/\n/g, '<br>')}
                <div class="message-time">${getCurrentTime()}</div>
            </div>
        `;
        chatMessages.appendChild(messageDiv);
        scrollToBottom();
    }
    
    // 滚动到底部
    function scrollToBottom() {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    // 模拟AI响应（实际使用时替换为真实的API调用）
    async function getAIResponse(userMessage) {
        // 模拟API调用延迟
        await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 500));
        
        const lowerMessage = userMessage.toLowerCase();
        
        // 根据用户消息内容返回相应回复
        if (lowerMessage.includes('推荐') || lowerMessage.includes('餐厅')) {
            return getRestaurantRecommendation(lowerMessage);
        } else if (lowerMessage.includes('地图') || lowerMessage.includes('位置') || 
                   lowerMessage.includes('在哪') || lowerMessage.includes('路线')) {
            return getLocationInfo(lowerMessage);
        } else if (lowerMessage.includes('优惠') || lowerMessage.includes('折扣') || 
                   lowerMessage.includes('便宜') || lowerMessage.includes('价格')) {
            return getDiscountInfo();
        } else if (lowerMessage.includes('粤菜') || lowerMessage.includes('历史') || 
                   lowerMessage.includes('文化') || lowerMessage.includes('特色')) {
            return getCuisineHistory();
        } else if (lowerMessage.includes('你好') || lowerMessage.includes('您好') || 
                   lowerMessage.includes('hi') || lowerMessage.includes('hello')) {
            return "您好！很高兴为您服务！我是食在广州的AI助手，可以帮您推荐餐厅、规划路线、了解粤菜文化等。有什么我可以帮助您的吗？";
        } else if (lowerMessage.includes('谢谢') || lowerMessage.includes('感谢')) {
            return "不客气！很高兴能帮助您。如果您还有其他问题，随时问我。祝您在广州用餐愉快！🍽️";
        } else {
            return getGeneralResponse();
        }
    }
    
    // 餐厅推荐回复
    function getRestaurantRecommendation(message) {
        const recommendations = {
            highEnd: "我为您推荐几家高端粤菜餐厅：\n\n1. **利苑酒家** - 米其林一星，经典粤菜\n2. **白天鹅宾馆玉堂春暖** - 环境优雅，点心一流\n3. **炳胜私厨** - 创新粤菜，私密性强\n\n人均消费：500-800元",
            midRange: "这些是性价比高的餐厅：\n\n1. **点都德** - 地道广式早茶，价格亲民\n2. **陶陶居** - 百年老字号，传统与创新结合\n3. **惠食佳** - 啫啫煲专门店，很有特色\n\n人均消费：100-200元",
            budget: "这些是学生党也能消费的餐厅：\n\n1. **银记肠粉** - 老字号肠粉店\n2. **陈添记** - 祖传爽鱼皮\n3. **达扬原味炖品** - 椰子炖鸡很出名\n\n人均消费：20-50元"
        };
        
        if (message.includes('高端') || message.includes('豪华') || message.includes('贵')) {
            return recommendations.highEnd;
        } else if (message.includes('便宜') || message.includes('学生') || message.includes('平价')) {
            return recommendations.budget;
        } else {
            return recommendations.midRange;
        }
    }
    
    // 位置信息回复
    function getLocationInfo(message) {
        const locations = {
            tianhe: "天河区是广州的现代商业中心，推荐餐厅：\n\n📍 **炳胜品味** - 天河路218号\n📍 **广州酒家** - 体育东路112号\n📍 **翠华餐厅** - 正佳广场\n\n交通：地铁1号线、3号线体育中心站",
            yuexiu: "越秀区是广州老城区，很多老字号：\n\n📍 **陶陶居** - 第十甫路20号\n📍 **莲香楼** - 第十甫路67号\n📍 **太平馆** - 北京路344号\n\n交通：地铁1号线、2号线公园前站",
            liwan: "荔湾区有最地道的西关美食：\n\n📍 **宝华面店** - 宝华路117号\n📍 **顺记冰室** - 宝华路85号\n📍 **开记甜品** - 多宝路318号\n\n交通：地铁1号线长寿路站"
        };
        
        if (message.includes('天河')) {
            return locations.tianhe;
        } else if (message.includes('越秀')) {
            return locations.yuexiu;
        } else if (message.includes('荔湾')) {
            return locations.liwan;
        } else {
            return "您想去哪个区域呢？我可以为您推荐：\n\n1. **天河区** - 现代商业中心\n2. **越秀区** - 老字号聚集\n3. **荔湾区** - 西关美食\n\n请告诉我具体区域，我为您规划路线。";
        }
    }
    
    // 优惠信息回复
    function getDiscountInfo() {
        return "当前有以下优惠活动：\n\n💰 **新用户优惠**：首次使用本平台可享受8折优惠\n💰 **周末特惠**：周五至周日，部分餐厅7-8折\n💰 **学生优惠**：凭有效学生证享受85折\n💰 **生日特权**：生日当月消费享7折优惠\n💰 **团购优惠**：3人以上同行享团购价\n\n具体优惠请以餐厅实际情况为准。";
    }
    
    // 粤菜历史回复
    function getCuisineHistory() {
        return "粤菜是中国四大菜系之一，特点鲜明：\n\n📜 **历史渊源**：起源于秦汉，成熟于明清\n📜 **口味特点**：清淡、鲜美、讲究原汁原味\n📜 **烹饪技法**：蒸、炖、煲、炒为主\n📜 **代表菜品**：白切鸡、烧鹅、清蒸鱼、老火汤\n📜 **饮食文化**：早茶文化、煲汤文化、宵夜文化\n\n您对哪方面特别感兴趣呢？";
    }
    
    // 通用回复
    function getGeneralResponse() {
        return "我理解您的问题了。作为食在广州的AI助手，我主要可以帮助您：\n\n1. 🍽️ **推荐合适的餐厅** - 根据预算、口味、位置推荐\n2. 📍 **提供美食路线规划** - 帮您规划最佳美食之旅\n3. 📜 **介绍粤菜文化和历史** - 了解广州饮食文化\n4. 💰 **查询餐厅优惠信息** - 获取最新折扣信息\n\n您可以具体说说您想要了解什么，或者想去什么样的餐厅吗？";
    }
});