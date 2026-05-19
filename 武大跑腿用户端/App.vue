<script>
	// App入口文件
	export default {
		onLaunch: function() {
			console.log('App Launch')
		},
		onShow: function() {
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		}
	}
</script>

<style>
	/*每个页面公共css */
	/* 触发重新编译 */
page {
	background-color: #D5EBE1;
	font-size: 16px;
	font-weight: 500;
}

/* 全局导航栏样式 */
.uni-nav-bar {
	background-color: #D5EBE1 !important;
	color: #6CA8AF !important;
}

/* 全局文字样式 */
text {
	font-weight: 500;
}

/* 全局标题样式 */
.title {
	font-weight: 600;
}

/* TabBar 文字样式 */
.tabbar {
	font-size: 16px !important;
}

.tabbar-item {
	font-size: 16px !important;
}

.tabbar-item text {
	font-size: 16px !important;
	font-weight: bold !important;
}

/* 微信小程序原生tabBar样式覆盖 */
.wx-tabbar {
	font-size: 16px !important;
}

.wx-tabbar-item {
	font-size: 16px !important;
}

.wx-tabbar-item text {
	font-size: 16px !important;
	font-weight: bold !important;
}

/* 全局按钮样式 */
button {
}
</style>
