<template>
  <view class="rider-chat-container">
    <view class="chat-container">
      <!-- Chat Messages -->
      <scroll-view scroll-y="true" class="chat-messages" ref="chatScroll">
        <view 
          v-for="(message, index) in messages" 
          :key="index" 
          class="message" 
          :data-type="message.senderType"
        >
          <!-- Rider Avatar -->
          <image 
            v-if="message.senderType === 'rider'" 
            class="avatar" 
            :src="riderInfo.avatar" 
            mode="aspectFill"
          ></image>
          <!-- User Avatar -->
          <image 
            v-else 
            class="avatar" 
            :src="userInfo.avatar" 
            mode="aspectFill"
          ></image>
          <view class="message-content">
            <!-- 文本消息 -->
            <text v-if="!message.image" class="message-text">
              {{ message.senderType === 'rider' ? (message.senderName || '骑手') + '：' : '' }}{{ message.message }}
            </text>
            <!-- 图片消息 -->
            <image v-else class="message-image" :src="message.image" mode="aspectFit"></image>
            <text class="message-time">{{ formatTime(message.timestamp) }}</text>
          </view>
        </view>
      </scroll-view>
      <!-- Input Area -->
      <view class="input-area">
        <text class="image-btn" @click="chooseImage">📷</text>
        <input type="text" class="chat-input" placeholder="请输入消息" v-model="inputText" />
        <button class="send-btn" @click="sendMessage" :disabled="!inputText.trim()">发送</button>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      inputText: '',
      riderInfo: {
        name: '骑手',
        avatar: '/static/logo.png'
      },
      userInfo: {
        avatar: '/static/logo.png',
        nickname: '用户'
      },
      messages: [],
      orderId: '',
      statusUpdateInterval: null
    };
  },
  onLoad(options) {
    // 从路由参数获取订单ID和骑手名字
    this.orderId = options.id || ''
    if (options.riderName) {
      this.riderInfo.name = options.riderName
    }
    // 从本地存储获取用户信息
    const savedUserInfo = uni.getStorageSync('userInfo');
    if (savedUserInfo) {
      this.userInfo = { ...this.userInfo, ...savedUserInfo };
    }
    // 启动消息自动更新
    this.startMessageUpdate()
  },
  onReady() {
    // 初始化消息数据
    this.initMessages()
  },
  onUnload() {
    // 页面卸载时停止自动更新
    this.stopMessageUpdate()
  },
  methods: {
    initMessages() {
      // 从云对象获取聊天消息
      uni.showLoading({ title: '加载消息中...' })
      // 尝试调用云对象
      try {
        const orderCloud = uniCloud.importObject('order')
        orderCloud.getChatMessages(this.orderId)
          .then((res) => {
            uni.hideLoading()
            if (res.errCode === 0) {
              this.messages = res.data || []
              // 滚动到底部
              this.$nextTick(() => {
                if (this.$refs.chatScroll) {
                  this.$refs.chatScroll.scrollToBottom()
                }
              })
            } else {
              uni.showToast({
                title: '加载消息失败',
                icon: 'none'
              })
              // 使用模拟数据
              this.useMockData()
            }
          })
          .catch((err) => {
            uni.hideLoading()
            console.error('获取消息失败:', err)
            uni.showToast({
              title: '网络错误，使用模拟数据',
              icon: 'none'
            })
            // 使用模拟数据
            this.useMockData()
          })
      } catch (error) {
        uni.hideLoading()
        console.error('初始化云对象失败:', error)
        uni.showToast({
          title: '云服务初始化失败，使用模拟数据',
          icon: 'none'
        })
        // 使用模拟数据
        this.useMockData()
      }
    },
    // 使用模拟数据
    useMockData() {
      this.messages = [
        {
          senderId: 'rider123',
          senderName: this.riderInfo.name || '骑手',
          senderType: 'rider',
          message: '您好，我是您的骑手，正在前往取货点',
          timestamp: new Date().toISOString()
        },
        {
          senderId: 'user123',
          senderName: this.userInfo.nickname || '用户',
          senderType: 'user',
          message: '好的，麻烦您尽快',
          timestamp: new Date().toISOString()
        },
        {
          senderId: 'rider123',
          senderName: this.riderInfo.name || '骑手',
          senderType: 'rider',
          message: '已取货，正在配送',
          timestamp: new Date().toISOString()
        }
      ]
      // 滚动到底部
      this.$nextTick(() => {
        if (this.$refs.chatScroll) {
          this.$refs.chatScroll.scrollToBottom()
        }
      })
    },
    sendMessage() {
      if (!this.inputText.trim()) return;
      
      // 构建消息数据
      const messageData = {
        senderId: 'user123', // 假设用户ID
        senderName: this.userInfo.nickname || '用户', // 使用从本地存储获取的用户昵称
        senderType: 'user',
        message: this.inputText.trim()
      }

      // 发送消息到云对象
      this.sendMessageToCloud(messageData)
    },
    chooseImage() {
      // 选择图片
      uni.chooseImage({
        count: 1,
        sizeType: ['original', 'compressed'],
        sourceType: ['album', 'camera'],
        success: (res) => {
          // 上传图片到云存储
          uni.showLoading({ title: '上传图片中...' })
          uniCloud.uploadFile({
            cloudPath: `chat/${Date.now()}.jpg`,
            filePath: res.tempFilePaths[0],
            success: (uploadRes) => {
              uni.hideLoading()
              // 构建图片消息数据
              const messageData = {
                senderId: 'user123', // 假设用户ID
                senderName: this.userInfo.nickname || '用户', // 使用从本地存储获取的用户昵称
                senderType: 'user',
                image: uploadRes.fileID,
                message: '[图片]'
              }
              // 发送消息到云对象
              this.sendMessageToCloud(messageData)
            },
            fail: (err) => {
              uni.hideLoading()
              console.error('上传图片失败:', err)
              uni.showToast({
                title: '上传图片失败',
                icon: 'none'
              })
            }
          })
        },
        fail: (err) => {
          console.error('选择图片失败:', err)
          uni.showToast({
            title: '选择图片失败',
            icon: 'none'
          })
        }
      })
    },
    sendMessageToCloud(messageData) {
      // 发送消息到云对象
      uni.showLoading({ title: '发送消息中...' })
      // 尝试调用云对象
      try {
        const orderCloud = uniCloud.importObject('order')
        orderCloud.sendMessage(this.orderId, messageData)
          .then((res) => {
            uni.hideLoading()
            if (res.errCode === 0) {
              // 重新加载消息列表
              this.initMessages()
              // 清空输入框
              this.inputText = ''
            } else {
              uni.showToast({
                title: '发送消息失败',
                icon: 'none'
              })
            }
          })
          .catch((err) => {
            uni.hideLoading()
            console.error('发送消息失败:', err)
            uni.showToast({
              title: '网络错误，请稍后重试',
              icon: 'none'
            })
          })
      } catch (error) {
        uni.hideLoading()
        console.error('初始化云对象失败:', error)
        uni.showToast({
          title: '云服务初始化失败',
          icon: 'none'
        })
      }
    },
    formatTime(timestamp) {
      // 格式化时间
      if (!timestamp) return ''
      const date = new Date(timestamp)
      const hours = date.getHours().toString().padStart(2, '0')
      const minutes = date.getMinutes().toString().padStart(2, '0')
      return `${hours}:${minutes}`
    },
    startMessageUpdate() {
      // 启动消息自动更新
      this.statusUpdateInterval = setInterval(() => {
        this.initMessages()
      }, 30000) // 每30秒更新一次
    },
    stopMessageUpdate() {
      // 停止消息自动更新
      if (this.statusUpdateInterval) {
        clearInterval(this.statusUpdateInterval)
      }
    }
  }
};
</script>

<style scoped>
.rider-chat-container {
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
  padding: 20rpx 50rpx 20rpx 30rpx;
  overflow-y: auto;
}

.message {
  margin-bottom: 20rpx;
  display: flex;
  align-items: flex-start;
}

.message[data-type="rider"] {
  flex-direction: row;
}

.message[data-type="user"] {
  flex-direction: row-reverse;
}

.avatar {
  width: 56rpx;
  height: 56rpx;
  border-radius: 50%;
  margin-right: 16rpx;
  flex-shrink: 0;
}

.message[data-type="user"] .avatar {
  margin-right: 0;
  margin-left: 16rpx;
}

.message-content {
  display: flex;
  flex-direction: column;
  max-width: 70%;
}

.message[data-type="rider"] .message-content {
  align-items: flex-start;
}

.message[data-type="user"] .message-content {
  align-items: flex-end;
}

.message-text {
  padding: 16rpx 24rpx;
  border-radius: 16rpx;
  font-size: 28rpx;
  line-height: 40rpx;
}

.message[data-type="rider"] .message-text {
  background-color: #ffffff;
  color: #191c1d;
  border-bottom-left-radius: 4rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.message[data-type="user"] .message-text {
  background-color: #6CA8AF;
  color: #ffffff;
  border-bottom-right-radius: 4rpx;
  box-shadow: 0 2rpx 8rpx rgba(108, 168, 175, 0.1);
}

/* 图片消息样式 */
.message-image {
  width: 200rpx;
  height: 200rpx;
  border-radius: 16rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.message[data-type="rider"] .message-image {
  border-bottom-left-radius: 4rpx;
}

.message[data-type="user"] .message-image {
  border-bottom-right-radius: 4rpx;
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

/* 图片选择按钮 */
.image-btn {
  font-size: 32rpx;
  cursor: pointer;
  padding: 8rpx;
  border-radius: 50%;
  transition: all 0.3s ease;
}

.image-btn:active {
  background-color: rgba(108, 168, 175, 0.1);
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
  background-color: #6CA8AF;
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
  background-color: #5A98A0;
}
</style>