<template>
  <view class="service-center-container">
    <view class="chat-container">
      <!-- Chat Messages -->
      <scroll-view scroll-y="true" class="chat-messages" ref="chatScroll">
        <!-- System Message -->
        <view class="message system">
          <text class="message-text">您好！欢迎使用武汉大学校园服务客服，有什么可以帮助您的？</text>
          <text class="message-time">09:30</text>
        </view>
        <!-- User Message -->
        <view class="message user">
          <text class="message-text">我想咨询一下取快递的服务范围</text>
          <text class="message-time">09:31</text>
        </view>
        <!-- System Reply -->
        <view class="message system">
          <text class="message-text">您好，我们的取快递服务覆盖武汉大学所有校区，包括文理学部、工学部、信息学部、医学部等。</text>
          <text class="message-time">09:32</text>
        </view>
      </scroll-view>
      <!-- Input Area -->
      <view class="input-area">
        <input type="text" class="chat-input" placeholder="请输入您的问题" v-model="inputText" />
        <button class="send-btn" @click="sendMessage">发送</button>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      inputText: '',
      messages: [
        {
          type: 'system',
          text: '您好！欢迎使用武汉大学校园服务客服，有什么可以帮助您的？',
          time: '09:30'
        },
        {
          type: 'user',
          text: '我想咨询一下取快递的服务范围',
          time: '09:31'
        },
        {
          type: 'system',
          text: '您好，我们的取快递服务覆盖武汉大学所有校区，包括文理学部、工学部、信息学部、医学部等。',
          time: '09:32'
        }
      ]
    };
  },
  methods: {
    sendMessage() {
      if (!this.inputText.trim()) return;
      
      // 添加用户消息
      const newMessage = {
        type: 'user',
        text: this.inputText,
        time: this.getCurrentTime()
      };
      this.messages.push(newMessage);
      this.inputText = '';
      
      // 滚动到底部
      this.$nextTick(() => {
        this.$refs.chatScroll.scrollToBottom();
      });
      
      // 模拟系统回复
      setTimeout(() => {
        const replyMessage = {
          type: 'system',
          text: '感谢您的咨询，我正在为您处理中...',
          time: this.getCurrentTime()
        };
        this.messages.push(replyMessage);
        this.$nextTick(() => {
          this.$refs.chatScroll.scrollToBottom();
        });
      }, 1000);
    },
    getCurrentTime() {
      const now = new Date();
      const hours = now.getHours().toString().padStart(2, '0');
      const minutes = now.getMinutes().toString().padStart(2, '0');
      return `${hours}:${minutes}`;
    }
  }
};
</script>

<style scoped>
.service-center-container {
  background-color: #f8fafb;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.chat-container {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.chat-messages {
  flex: 1;
  padding: 20rpx;
  overflow-y: auto;
}

.message {
  margin-bottom: 20rpx;
  display: flex;
  flex-direction: column;
}

.message.system {
  align-items: flex-start;
}

.message.user {
  align-items: flex-end;
}

.message-text {
  max-width: 70%;
  padding: 16rpx 24rpx;
  border-radius: 16rpx;
  font-size: 28rpx;
  line-height: 40rpx;
}

.message.system .message-text {
  background-color: #ffffff;
  color: #191c1d;
  border-bottom-left-radius: 4rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.message.user .message-text {
  background-color: #004954;
  color: #ffffff;
  border-bottom-right-radius: 4rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 73, 84, 0.1);
}

.message-time {
  font-size: 20rpx;
  color: #999999;
  margin-top: 8rpx;
  padding: 0 8rpx;
}

.input-area {
  display: flex;
  align-items: center;
  padding: 20rpx;
  background-color: #ffffff;
  box-shadow: 0 -2rpx 16rpx rgba(0, 0, 0, 0.05);
  gap: 16rpx;
}

.chat-input {
  flex: 1;
  height: 80rpx;
  background-color: #f5f5f5;
  border-radius: 40rpx;
  padding: 0 24rpx;
  font-size: 28rpx;
  color: #333333;
  border: none;
  outline: none;
  box-sizing: border-box;
}

.send-btn {
  background-color: #004954;
  color: #ffffff;
  font-size: 28rpx;
  font-weight: 600;
  padding: 16rpx 32rpx;
  border-radius: 40rpx;
  border: none;
  outline: none;
  transition: all 0.2s;
}

.send-btn:active {
  transform: scale(0.98);
  background-color: #006271;
}
</style>