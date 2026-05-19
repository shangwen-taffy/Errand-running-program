<template>
	<view class="container">
		<!-- 个人信息表单 -->
		<view class="personal-info-form">
			<view class="form-title">个人信息</view>

			<!-- 头像设置 -->
			<view class="form-item">
				<text class="label">头像</text>
				<view class="avatar-section" @tap="changeAvatar">
					<view class="avatar-wrapper">
						<image v-if="userInfo.avatar" class="avatar-image" :src="userInfo.avatar" mode="aspectFill"></image>
						<text v-else class="avatar-placeholder">👤</text>
					</view>
					<text class="avatar-tip">点击更换头像</text>
				</view>
			</view>

			<!-- 昵称设置 -->
			<view class="form-item">
				<text class="label">昵称</text>
				<view class="nickname-section" @tap="editNickname">
					<text class="nickname-text">{{ userInfo.name }}</text>
					<text class="edit-icon">→</text>
				</view>
			</view>

			<!-- 学号设置 -->
			<view class="form-item">
				<text class="label">学号</text>
				<text class="student-id">20210001</text>
			</view>
		</view>

		<!-- 昵称编辑弹窗 -->
		<view v-if="showNicknameModal" class="modal-overlay" @tap="closeNicknameModal">
			<view class="modal-content" @tap.stop>
				<view class="modal-header">
					<text class="modal-title">修改昵称</text>
				</view>
				<view class="modal-body">
					<input 
						class="modal-input" 
						v-model="newNickname" 
						placeholder="请输入新昵称" 
						@confirm="saveNickname"
						focus
					/>
				</view>
				<view class="modal-footer">
					<button class="modal-btn cancel" @tap="closeNicknameModal">取消</button>
					<button class="modal-btn confirm" @tap="saveNickname">确定</button>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			userInfo: {
				name: '武大骑手',
				avatar: ''
			},
			showNicknameModal: false,
			newNickname: ''
		};
	},
	onLoad() {
		// 从本地存储加载用户信息
		this.loadUserInfo();
	},
	methods: {
		loadUserInfo() {
			// 从本地存储获取用户信息
			const userInfo = uni.getStorageSync('userInfo');
			if (userInfo) {
				this.userInfo = userInfo;
			}
		},
		changeAvatar() {
			// 更换头像逻辑
			uni.chooseImage({
				count: 1,
				sizeType: ['compressed'],
				sourceType: ['album', 'camera'],
				success: (res) => {
					// 获取选择的图片临时路径
					const tempFilePath = res.tempFilePaths[0];
					// 更新用户信息中的头像
					this.userInfo.avatar = tempFilePath;
					// 保存到本地存储
					uni.setStorageSync('userInfo', this.userInfo);
					// 显示成功提示
					uni.showToast({
						title: '头像更换成功',
						icon: 'success'
					});
				}
			});
		},
		editNickname() {
			// 编辑昵称，显示弹窗
			this.newNickname = this.userInfo.name;
			this.showNicknameModal = true;
		},
		closeNicknameModal() {
			// 关闭昵称编辑弹窗
			this.showNicknameModal = false;
		},
		saveNickname() {
			// 保存昵称
			if (this.newNickname.trim()) {
				// 更新用户信息
				this.userInfo.name = this.newNickname.trim();
				// 保存到本地存储
				uni.setStorageSync('userInfo', this.userInfo);
				// 关闭弹窗
				this.showNicknameModal = false;
				// 显示成功提示
				uni.showToast({
					title: '昵称修改成功',
					icon: 'success'
				});
			} else {
				uni.showToast({
					title: '昵称不能为空',
					icon: 'none'
				});
			}
		}
	}
};
</script>

<style scoped>
.container {
	background-color: #f5f5f5;
	min-height: 100vh;
}

/* 个人信息表单样式 */
.personal-info-form {
	padding: 40rpx 32rpx;
	margin: 0 20rpx;
	background-color: #ffffff;
	border-radius: 24rpx;
	box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.form-title {
	font-size: 36rpx;
	font-weight: bold;
	color: #333333;
	text-align: center;
	margin-bottom: 60rpx;
	display: block;
}

/* 表单项样式 */
.form-item {
	margin-bottom: 60rpx;
}

.label {
	font-size: 28rpx;
	color: #666666;
	display: block;
	text-align: center;
	margin-bottom: 24rpx;
}

/* 头像设置样式 */
.avatar-section {
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
}

.avatar-wrapper {
	width: 160rpx;
	height: 160rpx;
	border-radius: 50%;
	background-color: #f5f5f5;
	display: flex;
	align-items: center;
	justify-content: center;
	border: 2rpx solid #e5e5e5;
	margin-bottom: 16rpx;
}

.avatar-placeholder {
	font-size: 80rpx;
	color: #999999;
}

.avatar-image {
	width: 100%;
	height: 100%;
	border-radius: 50%;
	object-fit: cover;
}

.avatar-tip {
	font-size: 24rpx;
	color: #999999;
}

/* 昵称设置样式 */
.nickname-section {
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 16rpx;
}

.nickname-text {
	font-size: 32rpx;
	color: #333333;
	font-weight: 500;
}

.edit-icon {
	font-size: 28rpx;
	color: #999999;
}

/* 学号样式 */
.student-id {
	display: block;
	text-align: center;
	font-size: 32rpx;
	color: #333333;
	font-weight: 500;
}

/* 昵称编辑弹窗样式 */
.modal-overlay {
	position: fixed;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	background-color: rgba(0, 0, 0, 0.5);
	display: flex;
	align-items: center;
	justify-content: center;
	z-index: 9999;
}

.modal-content {
	background-color: #ffffff;
	border-radius: 24rpx;
	width: 80%;
	padding: 40rpx 32rpx;
}

.modal-header {
	margin-bottom: 32rpx;
}

.modal-title {
	font-size: 32rpx;
	font-weight: 600;
	color: #333333;
	text-align: center;
	display: block;
}

.modal-body {
	margin-bottom: 40rpx;
}

.modal-input {
	width: 100%;
	height: 88rpx;
	border: 2rpx solid #e5e5e5;
	border-radius: 16rpx;
	padding: 0 24rpx;
	font-size: 28rpx;
	box-sizing: border-box;
}

.modal-footer {
	display: flex;
	gap: 20rpx;
}

.modal-btn {
	flex: 1;
	height: 88rpx;
	border-radius: 16rpx;
	font-size: 28rpx;
	font-weight: 500;
	border: none;
}

.modal-btn.cancel {
	background-color: #f5f5f5;
	color: #666666;
}

.modal-btn.confirm {
	background-color: #005f66;
	color: #ffffff;
}
</style>