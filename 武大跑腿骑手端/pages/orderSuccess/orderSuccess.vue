<template>
	<view class="container">
		<!-- 成功图标 -->
		<view class="success-icon">
			<text class="checkmark">✓</text>
		</view>

		<!-- 成功标题 -->
		<text class="success-title">抢单成功</text>

		<!-- 成功描述 -->
		<text class="success-desc">您已成功抢到该订单，请尽快前往取货地点取货</text>

		<!-- 订单信息卡片 -->
		<view class="order-card">
			<view class="order-header">
				<text class="order-type">中通快递 · 大件代取</text>
				<text class="order-status">进行中</text>
			</view>
			<view class="order-price">
				<text class="price-label">预估收益</text>
				<text class="price-value">￥12.5</text>
			</view>
		</view>

		<!-- 操作按钮 -->
		<view class="action-buttons">
			<button class="action-btn view-order" @tap="viewOrder">查看订单</button>
			<button class="action-btn start-delivery" @tap="startDelivery">开始配送</button>
		</view>

		<!-- 倒计时提示 -->
		<view class="countdown">
			<text class="countdown-text">请在</text>
			<text class="countdown-time">30:00</text>
			<text class="countdown-text">内完成配送</text>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				orderId: '',
				countdown: 1800, // 30分钟，单位秒
				timer: null
			}
		},
		onLoad(options) {
			// 从路由参数获取订单ID
			this.orderId = options.id || ''
			// 开始倒计时
			this.startCountdown()
			// 更新订单状态为进行中
			this.updateOrderStatus()
		},
		onUnload() {
			// 页面卸载时清除定时器
			if (this.timer) {
				clearInterval(this.timer)
			}
		},
		methods: {
			startCountdown() {
				// 开始倒计时
				this.timer = setInterval(() => {
					this.countdown--
					if (this.countdown <= 0) {
						// 倒计时结束
						clearInterval(this.timer)
						uni.showToast({
							title: '配送超时',
							icon: 'none'
						})
					}
				}, 1000)
			},
			formatTime(seconds) {
				// 格式化时间为 mm:ss 格式
				const mins = Math.floor(seconds / 60).toString().padStart(2, '0')
				const secs = (seconds % 60).toString().padStart(2, '0')
				return `${mins}:${secs}`
			},
			updateOrderStatus() {
			// 调用云对象更新订单状态
			uni.showLoading({ title: '更新订单状态中...' });
			const orderCloud = uniCloud.importObject('getorder');
			orderCloud.updateOrderStatus(this.orderId, 'accepted')
				.then((res) => {
					uni.hideLoading();
					if (res.errCode === 0) {
						// 订单状态更新成功
					} else {
						uni.showToast({
							title: res.errMsg || '更新订单状态失败',
							icon: 'none'
						});
					}
				})
				.catch((err) => {
					uni.hideLoading();
					console.error('调用云对象失败:', err);
					uni.showToast({
						title: '网络错误，请稍后重试',
						icon: 'none'
					});
				});
		},
			viewOrder() {
				// 跳转到订单详情页
				uni.navigateTo({
					url: `/pages/orderDetail/orderDetail?id=${this.orderId}`
				})
			},
			startDelivery() {
				// 开始配送，跳转到进行中页面
				uni.switchTab({
					url: '/pages/order/order'
				})
			}
		}
	}
</script>

<style scoped>
	.container {
		padding: 0 32rpx;
		background-color: #f8fafb;
		min-height: 100vh;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}

	/* 成功图标样式 */
	.success-icon {
		width: 160rpx;
		height: 160rpx;
		background-color: rgba(0, 95, 102, 0.1);
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		margin-bottom: 32rpx;
	}

	.checkmark {
		font-size: 80rpx;
		color: #005f66;
		font-weight: bold;
	}

	/* 成功标题样式 */
	.success-title {
		font-size: 48rpx;
		font-weight: bold;
		color: #191c1d;
		margin-bottom: 16rpx;
	}

	/* 成功描述样式 */
	.success-desc {
		font-size: 28rpx;
		color: #3f484a;
		text-align: center;
		line-height: 1.5;
		margin-bottom: 48rpx;
		padding: 0 32rpx;
	}

	/* 订单卡片样式 */
	.order-card {
		background-color: #ffffff;
		border-radius: 24rpx;
		padding: 32rpx;
		width: 100%;
		box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
		margin-bottom: 48rpx;
	}

	.order-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 24rpx;
	}

	.order-type {
		font-size: 28rpx;
		font-weight: 600;
		color: #191c1d;
	}

	.order-status {
		font-size: 24rpx;
		color: #005f66;
		background-color: rgba(0, 95, 102, 0.1);
		padding: 4rpx 16rpx;
		border-radius: 20rpx;
	}

	.order-price {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding-top: 20rpx;
		border-top: 1rpx solid #e1e3e4;
	}

	.price-label {
		font-size: 24rpx;
		color: #3f484a;
	}

	.price-value {
		font-size: 40rpx;
		font-weight: bold;
		color: #005f66;
	}

	/* 操作按钮样式 */
	.action-buttons {
		display: flex;
		flex-direction: column;
		gap: 16rpx;
		width: 100%;
		margin-bottom: 48rpx;
	}

	.action-btn {
		padding: 24rpx 0;
		border-radius: 50rpx;
		font-size: 28rpx;
		font-weight: bold;
		transition: all 0.3s ease;
		border: none;
	}

	.action-btn.view-order {
		background-color: #f2f4f5;
		color: #3f484a;
	}

	.action-btn.start-delivery {
		background-color: #005f66;
		color: #ffffff;
		box-shadow: 0 4rpx 16rpx rgba(0, 95, 102, 0.2);
	}

	/* 倒计时样式 */
	.countdown {
		display: flex;
		align-items: center;
		gap: 8rpx;
	}

	.countdown-text {
		font-size: 24rpx;
		color: #3f484a;
	}

	.countdown-time {
		font-size: 32rpx;
		font-weight: bold;
		color: #005f66;
	}
</style>