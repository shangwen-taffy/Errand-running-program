<template>
	<view class="container">
		<!-- 顶部导航栏 -->
		<view class="nav-bar">
			<view class="nav-left" @tap="goBack">
				<text class="back-icon">←</text>
			</view>
			<view class="nav-center">
				<text class="nav-title">{{ userName || '用户' }}</text>
				<text class="nav-subtitle">{{ orderStatus || '正在配送' }}</text>
			</view>
			<view class="nav-right" @tap="showOrderDetail">
				<text class="detail-icon">📋</text>
			</view>
		</view>

		<!-- 聊天消息列表 -->
		<scroll-view class="message-scroll" scroll-y="true" :scroll-into-view="scrollToView" scroll-with-animation>
			<view class="message-list">
				<!-- 系统消息 -->
				<view class="system-message">
					<text class="system-text">{{ todayDate }}</text>
				</view>

				<!-- 消息列表 -->
				<view 
					v-for="(message, index) in messages" 
					:key="index" 
					class="message-item" 
					:class="message.senderType === 'rider' ? 'mine' : 'other'"
				>
					<view class="message-avatar">
						<text class="avatar-icon">{{ message.senderType === 'rider' ? '🛵' : '👤' }}</text>
					</view>
					<view class="message-content">
						<!-- 文本消息 -->
						<text v-if="!message.image" class="message-text">{{ message.message }}</text>
						<!-- 图片消息 -->
						<image v-else class="message-image" :src="message.image" mode="aspectFit"></image>
						<text class="message-time">{{ formatTime(message.timestamp) }}</text>
					</view>
				</view>

				<!-- 空视图用于滚动到底部 -->
				<view :id="scrollBottomId"></view>
			</view>
		</scroll-view>

		<!-- 输入区域 -->
		<view class="input-section">
			<view class="input-container">
				<text class="image-btn" @tap="chooseImage">📷</text>
				<input type="text" class="input" placeholder="输入消息..." v-model="inputText" @input="onInput" />
				<button class="send-btn" @tap="sendMessage" :disabled="!inputText.trim()">
					<text class="send-icon">发送</text>
				</button>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			inputText: '',
			messages: [],
			scrollToView: '',
			scrollBottomId: 'scroll-bottom',
			orderId: '',
			userName: '',
			orderStatus: '',
			riderInfo: {
				name: '骑手',
				avatar: '/static/logo.png'
			},
			statusUpdateInterval: null
		};
	},
	onLoad(options) {
		// 从路由参数获取订单ID和用户名
		this.orderId = options.id || ''
		this.userName = options.userName || ''
		// 从本地存储获取骑手信息
		const savedUserInfo = uni.getStorageSync('userInfo');
		if (savedUserInfo) {
			this.riderInfo = { ...this.riderInfo, ...savedUserInfo };
		}
		// 初始化消息数据
		this.initMessages()
		// 启动消息自动更新
		this.startMessageUpdate()
	},
	onShow() {
		// 页面显示时滚动到底部
		this.scrollToBottom()
	},
	onUnload() {
		// 页面卸载时停止自动更新
		this.stopMessageUpdate()
	},
	computed: {
		todayDate() {
			const date = new Date()
			return date.toLocaleDateString('zh-CN', { month: 'long', day: 'numeric' })
		}
	},
	methods: {
		initMessages() {
			// 从云对象获取聊天消息
			uni.showLoading({ title: '加载消息中...' })
			// 尝试调用云对象
			try {
				const orderCloud = uniCloud.importObject('getorder')
				orderCloud.getChatMessages(this.orderId)
					.then((res) => {
						uni.hideLoading()
						if (res.errCode === 0) {
							this.messages = res.data || []
							this.scrollToBottom()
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
					senderId: 'user123',
					senderName: this.userName || '用户',
					senderType: 'user',
					message: '您好，我是您的用户，麻烦尽快取件',
					timestamp: new Date().toISOString()
				},
				{
					senderId: 'rider123',
					senderName: this.riderInfo.name || '骑手',
					senderType: 'rider',
					message: '好的，我正在前往取货点',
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
			this.scrollToBottom()
		},
		scrollToBottom() {
			// 滚动到底部
			this.$nextTick(() => {
				this.scrollToView = this.scrollBottomId
			})
		},
		onInput(e) {
			// 输入事件
			this.inputText = e.detail.value
		},
		sendMessage() {
			// 发送消息
			if (!this.inputText.trim()) return

			// 构建消息数据
			const messageData = {
				senderId: 'rider123', // 假设骑手ID
				senderName: this.riderInfo.name || '骑手', // 使用从本地存储获取的骑手名字
				senderType: 'rider',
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
								senderId: 'rider123', // 假设骑手ID
								senderName: this.riderInfo.name || '骑手', // 使用从本地存储获取的骑手名字
								senderType: 'rider',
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
				const orderCloud = uniCloud.importObject('getorder')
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
			return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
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
		},
		goBack() {
			// 返回上一页
			uni.navigateBack()
		},
		showOrderDetail() {
			// 显示订单详情
			uni.navigateTo({
				url: `/pages/orderDetail/orderDetail?id=${this.orderId}`
			})
		}
	}
}
</script>

<style scoped>
	.container {
		background-color: #f8fafb;
		min-height: 100vh;
	}

	/* 顶部导航栏样式 */
	.nav-bar {
		display: flex;
		justify-content: space-between;
		align-items: center;
		height: 88rpx;
		padding: 0 16rpx;
		background-color: #ffffff;
		box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
		position: sticky;
		top: 0;
		z-index: 999;
	}

	.nav-left, .nav-right {
		width: 60rpx;
		text-align: center;
	}

	.back-icon, .detail-icon {
		font-size: 32rpx;
		color: #191c1d;
	}

	.nav-center {
		flex: 1;
		text-align: center;
	}

	.nav-title {
		font-size: 32rpx;
		font-weight: 600;
		color: #191c1d;
		display: block;
	}

	.nav-subtitle {
		font-size: 22rpx;
		color: #005f66;
		display: block;
		margin-top: 4rpx;
	}

	/* 聊天消息滚动区域 */
	.message-scroll {
		flex: 1;
		padding: 20rpx 16rpx;
		height: calc(100vh - 88rpx - 100rpx);
	}

	.message-list {
		gap: 20rpx;
		display: flex;
		flex-direction: column;
	}

	/* 系统消息 */
	.system-message {
		display: flex;
		justify-content: center;
		margin: 16rpx 0;
	}

	.system-text {
		background-color: #ffffff;
		padding: 8rpx 20rpx;
		border-radius: 20rpx;
		font-size: 20rpx;
		color: #3f484a;
		box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
	}

	/* 消息项样式 */
	.message-item {
		display: flex;
		align-items: flex-start;
		gap: 16rpx;
	}

	.message-item.other {
		flex-direction: row;
	}

	.message-item.mine {
		flex-direction: row-reverse;
	}

	/* 消息头像 */
	.message-avatar {
		width: 64rpx;
		height: 64rpx;
		border-radius: 50%;
		display: flex;
		justify-content: center;
		align-items: center;
		background-color: #ffffff;
		border: 2rpx solid rgba(0, 95, 102, 0.1);
		flex-shrink: 0;
	}

	.avatar-icon {
		font-size: 32rpx;
	}

	/* 消息内容 */
	.message-content {
		max-width: 70%;
		gap: 8rpx;
		display: flex;
		flex-direction: column;
	}

	.message-item.other .message-content {
		align-items: flex-start;
	}

	.message-item.mine .message-content {
		align-items: flex-end;
	}

	/* 消息文本 */
	.message-text {
		padding: 16rpx 20rpx;
		border-radius: 24rpx;
		font-size: 24rpx;
		line-height: 36rpx;
		word-wrap: break-word;
	}

	.message-item.other .message-text {
		background-color: #ffffff;
		color: #191c1d;
		box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
		border-bottom-left-radius: 8rpx;
	}

	.message-item.mine .message-text {
		background-color: #005f66;
		color: #ffffff;
		box-shadow: 0 2rpx 8rpx rgba(0, 95, 102, 0.2);
		border-bottom-right-radius: 8rpx;
	}

	/* 图片消息样式 */
	.message-image {
		width: 200rpx;
		height: 200rpx;
		border-radius: 16rpx;
		box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
	}

	.message-item.other .message-image {
		border-bottom-left-radius: 8rpx;
	}

	.message-item.mine .message-image {
		border-bottom-right-radius: 8rpx;
	}

	/* 消息时间 */
	.message-time {
		font-size: 20rpx;
		color: #3f484a;
	}

	/* 输入区域样式 */
	.input-section {
		background-color: #ffffff;
		padding: 16rpx;
		box-shadow: 0 -4rpx 16rpx rgba(0, 0, 0, 0.05);
		position: fixed;
		bottom: 0;
		left: 0;
		right: 0;
	}

	.input-container {
		display: flex;
		align-items: center;
		gap: 16rpx;
		background-color: #f2f4f5;
		border-radius: 50rpx;
		padding: 8rpx 16rpx;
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
		background-color: rgba(0, 95, 102, 0.1);
	}

	.input {
		flex: 1;
		padding: 16rpx 0;
		font-size: 24rpx;
		color: #191c1d;
		background-color: transparent;
		border: none;
		outline: none;
	}

	.input::placeholder {
		color: #3f484a;
	}

	/* 发送按钮 */
	.send-btn {
		background-color: #005f66;
		color: #ffffff;
		padding: 16rpx 32rpx;
		border-radius: 50rpx;
		font-size: 24rpx;
		font-weight: bold;
		border: none;
		transition: all 0.3s ease;
	}

	.send-btn:disabled {
		background-color: #bec8c9;
		color: #ffffff;
	}
</style>