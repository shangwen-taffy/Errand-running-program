<template>
	<view class="container">
		<!-- 身份认证表单 -->
		<view class="auth-form">
			<view class="form-title">身份认证</view>

			<!-- 姓名输入 -->
			<view class="form-item">
				<text class="label">姓名</text>
				<input 
					class="input" 
					v-model="authForm.name" 
					placeholder="请输入真实姓名" 
					placeholder-class="placeholder-text"
				/>
			</view>

			<!-- 校园卡学号输入 -->
			<view class="form-item">
				<text class="label">校园卡学号</text>
				<input 
					class="input" 
					v-model="authForm.studentId" 
					placeholder="请输入校园卡学号" 
					placeholder-class="placeholder-text"
					type="number"
					maxlength="13"
				/>
				<text v-if="error.studentId" class="error-text">{{ error.studentId }}</text>
			</view>

			<!-- 提交按钮 -->
			<button class="submit-btn" @tap="submitAuth">提交认证</button>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			authForm: {
				name: '',
				studentId: ''
			},
			error: {
				studentId: ''
			}
		};
	},
	methods: {
		goBack() {
			// 返回上一页
			uni.navigateBack();
		},
		validateForm() {
			// 重置错误信息
			this.error.studentId = '';
			
			// 验证学号必须为13位数字
			if (this.authForm.studentId) {
				const studentIdRegex = /^\d{13}$/;
				if (!studentIdRegex.test(this.authForm.studentId)) {
					this.error.studentId = '学号必须为13位数字';
					return false;
				}
			}
			
			return true;
		},
		submitAuth() {
			// 表单验证
			if (!this.validateForm()) {
				return;
			}
			
			// 验证姓名是否输入
			if (!this.authForm.name.trim()) {
				uni.showToast({
					title: '请输入真实姓名',
					icon: 'none'
				});
				return;
			}
			
			// 验证学号是否输入
			if (!this.authForm.studentId) {
				uni.showToast({
					title: '请输入校园卡学号',
					icon: 'none'
				});
				return;
			}
			
			// 模拟提交认证
			uni.showLoading({
				title: '提交中...'
			});
			
			// 模拟网络请求延迟
			setTimeout(() => {
				uni.hideLoading();
				
				// 显示提交成功
				uni.showToast({
					title: '认证提交成功',
					icon: 'success'
				});
				
				// 保存认证信息到本地存储
				uni.setStorageSync('authInfo', this.authForm);
				
				// 返回上一页
				setTimeout(() => {
					uni.navigateBack();
				}, 1500);
			}, 1500);
		}
	}
};
</script>

<style scoped>
.container {
	background-color: #f5f5f5;
	min-height: 100vh;
}



/* 身份认证表单样式 */
.auth-form {
	padding: 40rpx 32rpx;
	background-color: #ffffff;
	border-radius: 24rpx;
	margin: 0 32rpx;
	box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.05);
}

.form-title {
	font-size: 36rpx;
	font-weight: bold;
	color: #333333;
	text-align: center;
	margin-bottom: 40rpx;
	display: block;
}

/* 表单项样式 */
.form-item {
	margin-bottom: 32rpx;
}

.label {
	font-size: 28rpx;
	color: #333333;
	display: block;
	margin-bottom: 12rpx;
}

.input {
	width: 100%;
	height: 88rpx;
	border: 2rpx solid #e5e5e5;
	border-radius: 16rpx;
	padding: 0 24rpx;
	font-size: 28rpx;
	box-sizing: border-box;
	background-color: #f9f9f9;
}

.placeholder-text {
	color: #999999;
}

.error-text {
	font-size: 22rpx;
	color: #ff4d4f;
	margin-top: 8rpx;
	display: block;
}

/* 提交按钮样式 */
.submit-btn {
	width: 100%;
	height: 96rpx;
	background-color: #52666a;
	color: #ffffff;
	border-radius: 16rpx;
	font-size: 32rpx;
	font-weight: 600;
	border: none;
	margin-top: 20rpx;
}
</style>