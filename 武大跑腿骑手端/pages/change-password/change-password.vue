<template>
	<view class="container">
		<!-- 修改密码表单 -->
		<view class="password-form">
			<!-- 旧密码输入 -->
			<view class="form-item">
				<text class="label">旧密码</text>
				<input 
					class="input" 
					v-model="passwordForm.oldPassword" 
					placeholder="请输入旧密码" 
					placeholder-class="placeholder-text"
					type="password"
				/>
			</view>

			<!-- 新密码输入 -->
			<view class="form-item">
				<text class="label">新密码</text>
				<input 
					class="input" 
					v-model="passwordForm.newPassword" 
					placeholder="请输入新密码" 
					placeholder-class="placeholder-text"
					type="password"
				/>
				<text class="hint-text">密码长度不少于6位</text>
			</view>

			<!-- 确认新密码 -->
			<view class="form-item">
				<text class="label">确认新密码</text>
				<input 
					class="input" 
					v-model="passwordForm.confirmPassword" 
					placeholder="请再次输入新密码" 
					placeholder-class="placeholder-text"
					type="password"
				/>
			</view>

			<!-- 提交按钮 -->
			<button class="submit-btn" @tap="submitChange">确认修改</button>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			passwordForm: {
				oldPassword: '',
				newPassword: '',
				confirmPassword: ''
			}
		};
	},
	methods: {
		submitChange() {
			// 验证表单
			if (!this.passwordForm.oldPassword) {
				uni.showToast({
					title: '请输入旧密码',
					icon: 'none'
				});
				return;
			}

			if (!this.passwordForm.newPassword) {
				uni.showToast({
					title: '请输入新密码',
					icon: 'none'
				});
				return;
			}

			if (this.passwordForm.newPassword.length < 6) {
				uni.showToast({
					title: '密码长度不少于6位',
					icon: 'none'
				});
				return;
			}

			if (this.passwordForm.newPassword !== this.passwordForm.confirmPassword) {
				uni.showToast({
					title: '两次输入的密码不一致',
					icon: 'none'
				});
				return;
			}

			// 模拟修改密码
			uni.showLoading({
				title: '修改中...'
			});

			setTimeout(() => {
				uni.hideLoading();
				uni.showToast({
					title: '密码修改成功',
					icon: 'success'
				});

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

/* 修改密码表单样式 */
.password-form {
	background-color: #ffffff;
	border-radius: 24rpx;
	padding: 40rpx 32rpx;
	margin: 30rpx 20rpx;
	box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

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

	.hint-text {
		font-size: 22rpx;
		color: #999999;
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
	