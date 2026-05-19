module.exports = {
	// 关闭uni-app开发模式下的日志回显功能，解决WebSocket关闭代码1006错误
	configureWebpack: {
		plugins: []
	},
	// 配置uni-app的构建选项
	transpileDependencies: true,
	// 关闭日志回显
	chainWebpack: (config) => {
		// 移除开发环境下的日志回显插件
		config.plugins.delete('uni-console')
	},
	// 解决WebSocket关闭代码1006错误
	devServer: {
		hot: false,
		liveReload: false,
		watchOptions: {
			poll: true
		},
		// 禁用WebSocket
		sockHost: 'localhost',
		sockPort: 8080,
		sockPath: '/sockjs-node'
	}
}
