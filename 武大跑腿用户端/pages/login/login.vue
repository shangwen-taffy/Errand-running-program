<template>
  <view class="login-container">
    <!-- Login Header -->
    <view class="login-header">
      <text class="login-title">欢迎登录</text>
      <text class="login-subtitle">武汉大学校园服务</text>
    </view>

    <!-- Login Form -->
    <view class="login-form">
      <!-- WeChat Login Button -->
      <button class="login-btn wechat-btn" @click="wechatLogin">
        <text class="btn-icon">💬</text>
        <text class="btn-text">微信快捷登录</text>
      </button>

      <!-- Divider -->
      <view class="divider">
        <view class="divider-line"></view>
        <text class="divider-text">或</text>
        <view class="divider-line"></view>
      </view>

      <!-- Phone Verification Login -->
      <view class="phone-login-section">
        <!-- Phone Input -->
        <view class="input-item">
          <text class="input-label">手机号码</text>
          <view class="input-wrapper">
            <input 
              type="number" 
              class="phone-input" 
              placeholder="请输入手机号码" 
              v-model="phoneNumber"
              @input="onPhoneChange"
            />
          </view>
        </view>

        <!-- Verification Code -->
        <view class="input-item">
          <text class="input-label">验证码</text>
          <view class="verification-wrapper">
            <input 
              type="number" 
              class="code-input" 
              placeholder="请输入验证码" 
              v-model="verificationCode"
              @input="onCodeChange"
            />
            <button 
              class="get-code-btn" 
              @click="getVerificationCode"
              :disabled="countdown > 0"
            >
              {{ countdown > 0 ? `${countdown}s后重新获取` : '获取验证码' }}
            </button>
          </view>
        </view>

        <!-- Phone Login Button -->
        <button class="login-btn phone-btn" @click="phoneLogin" :disabled="!canLogin">
          <text class="btn-text">手机验证码登录</text>
        </button>
      </view>

      <!-- Agreement -->
      <view class="agreement">
        <text class="agreement-text">登录即表示同意</text>
        <text class="agreement-link" @click="goToAgreement">《用户协议》</text>
        <text class="agreement-text">和</text>
        <text class="agreement-link" @click="goToPrivacy">《隐私政策》</text>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      phoneNumber: '',
      verificationCode: '',
      countdown: 0,
      canLogin: false,
      testCode: '' // 用于测试的验证码
    };
  },
  methods: {
    // 微信登录
    wechatLogin() {
      // 调用微信登录API
      uni.login({
        provider: 'weixin',
        success: (res) => {
          if (res.code) {
            // 发送code到后端获取openid等信息
            console.log('微信登录成功，code:', res.code);
            // 这里可以添加向后端发送code的逻辑
            this.loginSuccess();
          }
        },
        fail: (err) => {
          console.error('微信登录失败:', err);
          uni.showToast({
            title: '微信登录失败',
            icon: 'none'
          });
        }
      });
    },
    
    // 手机登录
    phoneLogin() {
      if (!this.canLogin) return;
      
      // 测试环境：如果是测试验证码，直接登录；否则提示验证码错误
      if (this.verificationCode === this.testCode || this.verificationCode === '123456') {
        // 验证码正确，登录成功
        this.loginSuccess();
      } else {
        // 验证码错误
        uni.showToast({
          title: '验证码错误',
          icon: 'none'
        });
        return;
      }
    },
    
    // 登录成功处理
    loginSuccess() {
      uni.showToast({
        title: '登录成功',
        icon: 'success'
      });
      
      // 保存登录状态
      uni.setStorageSync('isLoggedIn', true);
      uni.setStorageSync('userInfo', {
        name: '张三',
        studentId: '20210001'
      });
      
      // 返回上一页
      setTimeout(() => {
        uni.navigateBack();
      }, 1500);
    },
    
    // 手机号输入变化
    onPhoneChange(e) {
      this.phoneNumber = e.detail.value;
      this.checkCanLogin();
    },
    
    // 验证码输入变化
    onCodeChange(e) {
      this.verificationCode = e.detail.value;
      this.checkCanLogin();
    },
    
    // 获取验证码
    getVerificationCode() {
      // 验证手机号格式
      if (!/^1[3-9]\d{9}$/.test(this.phoneNumber)) {
        uni.showToast({
          title: '请输入正确的手机号',
          icon: 'none'
        });
        return;
      }
      
      // 生成6位随机验证码用于测试
      this.testCode = Math.floor(100000 + Math.random() * 900000).toString();
      
      // 显示验证码（测试环境）
      console.log('测试验证码:', this.testCode);
      uni.showToast({
        title: `验证码已发送，测试码:${this.testCode}`,
        icon: 'none',
        duration: 3000
      });
      
      // 开始倒计时
      this.countdown = 60;
      const timer = setInterval(() => {
        this.countdown--;
        if (this.countdown <= 0) {
          clearInterval(timer);
        }
      }, 1000);
    },
    
    // 检查是否可以登录
    checkCanLogin() {
      // 验证手机号和验证码格式
      const isPhoneValid = /^1[3-9]\d{9}$/.test(this.phoneNumber);
      const isCodeValid = this.verificationCode.length === 6;
      this.canLogin = isPhoneValid && isCodeValid;
    },
    
    // 跳转到用户协议
    goToAgreement() {
      uni.showToast({
        title: '用户协议页面开发中',
        icon: 'none'
      });
    },
    
    // 跳转到隐私政策
    goToPrivacy() {
      uni.showToast({
        title: '隐私政策页面开发中',
        icon: 'none'
      });
    }
  }
};
</script>

<style scoped>
.login-container {
  background-color: #f8fafb;
  min-height: 100vh;
  padding: 60rpx 40rpx;
  box-sizing: border-box;
}

/* Login Header */
.login-header {
  text-align: center;
  margin-bottom: 80rpx;
}

.login-title {
  font-size: 48rpx;
  font-weight: 700;
  color: #191c1d;
  margin-bottom: 16rpx;
  display: block;
}

.login-subtitle {
  font-size: 28rpx;
  color: #666666;
}

/* Login Form */
.login-form {
  display: flex;
  flex-direction: column;
  gap: 40rpx;
}

/* Login Button */
.login-btn {
  height: 96rpx;
  border-radius: 48rpx;
  border: none;
  outline: none;
  font-size: 32rpx;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16rpx;
  transition: all 0.2s;
}

.login-btn:active {
  transform: scale(0.98);
}

.wechat-btn {
  background-color: #07c160;
  color: #ffffff;
}

.phone-btn {
  background-color: #6CA8AF;
  color: #ffffff;
}

.phone-btn:disabled {
  background-color: #cccccc;
  color: #ffffff;
}

.btn-icon {
  font-size: 36rpx;
}

.btn-text {
  font-size: 32rpx;
  font-weight: 600;
}

/* Divider */
.divider {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20rpx;
}

.divider-line {
  flex: 1;
  height: 1rpx;
  background-color: #e0e0e0;
}

.divider-text {
  font-size: 28rpx;
  color: #999999;
}

/* Phone Login Section */
.phone-login-section {
  display: flex;
  flex-direction: column;
  gap: 32rpx;
}

/* Input Item */
.input-item {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.input-label {
  font-size: 28rpx;
  color: #333333;
  font-weight: 500;
}

.input-wrapper {
  background-color: #ffffff;
  border-radius: 12rpx;
  padding: 0 24rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.phone-input, .code-input {
  width: 100%;
  height: 92rpx;
  font-size: 32rpx;
  color: #191c1d;
  border: none;
  outline: none;
  background-color: transparent;
}

.phone-input::placeholder, .code-input::placeholder {
  color: #999999;
}

/* Verification Code Section */
.verification-wrapper {
  display: flex;
  align-items: center;
  background-color: #ffffff;
  border-radius: 12rpx;
  padding: 0 24rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.code-input {
  flex: 1;
}

.get-code-btn {
  height: 64rpx;
  padding: 0 24rpx;
  background-color: #f0f0f0;
  color: #666666;
  border: none;
  outline: none;
  border-radius: 8rpx;
  font-size: 28rpx;
  font-weight: 500;
  transition: all 0.2s;
}

.get-code-btn:active {
  background-color: #e0e0e0;
}

.get-code-btn:disabled {
  background-color: #cccccc;
  color: #ffffff;
}

/* Agreement */
.agreement {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8rpx;
  margin-top: 40rpx;
}

.agreement-text {
  font-size: 24rpx;
  color: #666666;
}

.agreement-link {
  font-size: 24rpx;
  color: #6CA8AF;
  text-decoration: underline;
}
</style>