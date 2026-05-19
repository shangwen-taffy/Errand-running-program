<template>
	<view class="container">
		<!-- 顶部导航栏 -->
		<view class="nav-bar">
			<view class="nav-left" @tap="goBack">
				<text class="back-icon">←</text>
			</view>
			<view class="nav-title">收益分析</view>
			<view class="nav-right"></view>
		</view>

		<!-- 收益总览 -->
		<view class="overview-section">
			<view class="overview-item">
				<text class="overview-label">今日收益</text>
				<text class="overview-value">￥86.40</text>
			</view>
			<view class="overview-item">
				<text class="overview-label">本周收益</text>
				<text class="overview-value">￥456.80</text>
			</view>
			<view class="overview-item">
				<text class="overview-label">本月收益</text>
				<text class="overview-value">￥1,865.20</text>
			</view>
		</view>

		<!-- 收益曲线图 -->
		<view class="chart-section">
			<view class="chart-header">
				<text class="chart-title">{{ chartData[activeChartTab].title }}</text>
				<view class="chart-tabs">
					<view 
						class="chart-tab" 
						:class="{ active: activeChartTab === '7天' }"
						@tap="switchChartTab('7天')"
					>7天</view>
					<view 
						class="chart-tab" 
						:class="{ active: activeChartTab === '30天' }"
						@tap="switchChartTab('30天')"
					>30天</view>
					<view 
						class="chart-tab" 
						:class="{ active: activeChartTab === '90天' }"
						@tap="switchChartTab('90天')"
					>90天</view>
				</view>
			</view>
			<view class="chart-container">
				<!-- 简易曲线图 -->
				<view class="line-chart">
					<!-- 图表背景 -->
					<view class="chart-background">
						<!-- Y轴刻度 -->
						<view class="y-axis">
							<view class="y-tick">
								<text class="tick-text">{{ activeChartTab === '7天' ? '100' : activeChartTab === '30天' ? '600' : '1600' }}</text>
							</view>
							<view class="y-tick">
								<text class="tick-text">{{ activeChartTab === '7天' ? '80' : activeChartTab === '30天' ? '450' : '1400' }}</text>
							</view>
							<view class="y-tick">
								<text class="tick-text">{{ activeChartTab === '7天' ? '60' : activeChartTab === '30天' ? '300' : '1200' }}</text>
							</view>
							<view class="y-tick">
								<text class="tick-text">{{ activeChartTab === '7天' ? '40' : activeChartTab === '30天' ? '150' : '1000' }}</text>
							</view>
							<view class="y-tick">
								<text class="tick-text">{{ activeChartTab === '7天' ? '20' : activeChartTab === '30天' ? '0' : '800' }}</text>
							</view>
							<view class="y-tick">
								<text class="tick-text">0</text>
							</view>
						</view>
						
						<!-- X轴刻度 -->
						<view class="x-axis">
							<view class="x-tick" v-for="(item, index) in chartData[activeChartTab].xAxis" :key="index">
								<text class="tick-text">{{ item }}</text>
							</view>
						</view>
						
										<!-- 曲线图 -->
						<view class="chart-lines">
							<!-- 使用Canvas实现的折线图 -->
							<view class="canvas-container">
								<canvas 
									canvas-id="lineCanvas"
									class="line-canvas"
									:style="{ width: '100%', height: '100%' }"
									id="lineCanvas"
								></canvas>
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>

		<!-- 收益明细 -->
		<view class="detail-section">
			<view class="section-title">收益明细</view>
			<view class="detail-item" v-for="item in earningsDetail" :key="item.id">
				<view class="detail-left">
					<text class="detail-type">{{ item.type }}</text>
					<text class="detail-time">{{ item.time }}</text>
				</view>
				<view class="detail-right">
					<text class="detail-amount">+{{ item.amount }}</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
			return {
				activeChartTab: '7天',
				chartData: {
					'7天': {
						title: '近7天收益趋势',
						xAxis: ['3/25', '3/26', '3/27', '3/28', '3/29', '3/30', '3/31'],
						yData: [65, 80, 72, 95, 60, 100, 85],
						path: 'M 20,135 L 70,120 L 120,128 L 170,105 L 220,140 L 270,100 L 320,115'
					},
					'30天': {
						title: '近30天收益趋势',
						xAxis: ['3/1', '3/8', '3/15', '3/22', '3/29'],
						yData: [450, 520, 480, 610, 580],
						path: 'M 20,155 L 100,148 L 180,152 L 260,139 L 340,142'
					},
					'90天': {
						title: '近90天收益趋势',
						xAxis: ['1/31', '2/15', '3/1', '3/15', '3/31'],
						yData: [1250, 1420, 1380, 1610, 1580],
						path: 'M 20,175 L 100,172 L 180,173 L 260,169 L 340,170'
					}
				},
				earningsDetail: [
					{ id: 1, type: '中通快递 · 大件代取', time: '2025-03-31 14:30', amount: '￥12.50' },
					{ id: 2, type: '霸王茶姬 · 帮我买', time: '2025-03-31 13:15', amount: '￥8.00' },
					{ id: 3, type: '京东快递 · 普通代取', time: '2025-03-31 11:45', amount: '￥6.50' },
					{ id: 4, type: '顺丰快递 · 急件', time: '2025-03-31 10:30', amount: '￥15.00' }
				]
			};
		},
	onLoad() {
			// 页面加载时绘制图表
			this.$nextTick(() => {
				this.drawLineChart();
			});
		},
		methods: {
			goBack() {
				// 返回上一页
				uni.navigateBack();
			},
			switchChartTab(tab) {
				// 切换图表时间范围
				this.activeChartTab = tab;
				// 延迟绘制图表，确保DOM已更新
				this.$nextTick(() => {
					this.drawLineChart();
				});
			},
			drawLineChart() {
				// 获取Canvas上下文
				const ctx = uni.createCanvasContext('lineCanvas', this);
				
				// 清除画布
				const width = 350; // 固定宽度
				const height = 200; // 固定高度
				
				// 获取当前图表数据
				const currentData = this.chartData[this.activeChartTab];
				const xAxis = currentData.xAxis;
				const yData = currentData.yData;
				
				// 计算数据点坐标
				const padding = 20;
				const chartWidth = width - 2 * padding;
				const chartHeight = height - 2 * padding;
				const stepX = chartWidth / (xAxis.length - 1);
				
				// 计算Y轴最大值
				const yMax = Math.max(...yData) * 1.2; // 留20%余量
				const yMin = 0;
				const stepY = chartHeight / (yMax - yMin);
				
				// 绘制折线
				ctx.beginPath();
				ctx.setStrokeStyle('#005f66');
				ctx.setLineWidth(3);
				
				yData.forEach((value, index) => {
					const x = padding + index * stepX;
					const y = height - padding - (value - yMin) * stepY;
					
					if (index === 0) {
						ctx.moveTo(x, y);
					} else {
						ctx.lineTo(x, y);
					}
				});
				
				ctx.stroke();
				
				// 绘制数据点
				yData.forEach((value, index) => {
					const x = padding + index * stepX;
					const y = height - padding - (value - yMin) * stepY;
					
					// 绘制点
					ctx.beginPath();
					ctx.setFillStyle('#005f66');
					ctx.arc(x, y, 5, 0, 2 * Math.PI);
					ctx.fill();
				});
				
				// 绘制完成，渲染到画布
				ctx.draw();
			}
		}
};
</script>

<style scoped>
.container {
	background-color: #f8fafb;
	min-height: 100vh;
	padding-bottom: 20rpx;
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

.back-icon {
	font-size: 36rpx;
	color: #191c1d;
}

.nav-title {
	font-size: 32rpx;
	font-weight: 600;
	color: #191c1d;
}

/* 收益总览样式 */
.overview-section {
	display: flex;
	justify-content: space-around;
	background-color: #ffffff;
	padding: 24rpx 0;
	margin: 16rpx 0;
	box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.overview-item {
	text-align: center;
}

.overview-label {
	font-size: 22rpx;
	color: #3f484a;
	display: block;
	margin-bottom: 8rpx;
}

.overview-value {
	font-size: 32rpx;
	font-weight: bold;
	color: #005f66;
}

/* 图表部分样式 */
.chart-section {
	background-color: #ffffff;
	margin: 16rpx 0;
	padding: 24rpx 16rpx;
	box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.chart-header {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 24rpx;
}

.chart-title {
	font-size: 28rpx;
	font-weight: 600;
	color: #191c1d;
}

.chart-tabs {
	display: flex;
	gap: 16rpx;
}

.chart-tab {
	padding: 8rpx 16rpx;
	border-radius: 20rpx;
	font-size: 20rpx;
	color: #3f484a;
	background-color: #f2f4f5;
}

.chart-tab.active {
	background-color: #005f66;
	color: #ffffff;
}

.chart-container {
	height: 250rpx;
	position: relative;
}

.chart-background {
	position: relative;
	height: 100%;
}

.y-axis {
	position: absolute;
	left: 0;
	top: 0;
	height: 100%;
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	padding-right: 16rpx;
	width: 60rpx;
}

.y-tick {
	height: 1rpx;
	background-color: #e1e3e4;
	width: 100%;
	position: relative;
}

.x-axis {
	position: absolute;
	bottom: 0;
	left: 60rpx;
	right: 0;
	height: 40rpx;
	display: flex;
	justify-content: space-between;
	align-items: flex-end;
	padding-left: 10rpx;
}

.x-tick {
	width: 40rpx;
	text-align: center;
}

.tick-text {
	font-size: 16rpx;
	color: #3f484a;
}

.chart-lines {
	position: absolute;
	left: 60rpx;
	top: 0;
	right: 0;
	height: calc(100% - 40rpx);
	display: flex;
	align-items: center;
	justify-content: center;
}

.line-svg {
	width: 100%;
	height: 100%;
}

/* 收益明细样式 */
.detail-section {
	background-color: #ffffff;
	margin: 16rpx 0;
	padding: 24rpx 16rpx;
	box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.section-title {
	font-size: 28rpx;
	font-weight: 600;
	color: #191c1d;
	margin-bottom: 16rpx;
}

.detail-item {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 20rpx 0;
	border-bottom: 1rpx solid #e1e3e4;
}

.detail-item:last-child {
	border-bottom: none;
}

.detail-left {
	display: flex;
	flex-direction: column;
}

.detail-type {
	font-size: 26rpx;
	font-weight: 600;
	color: #191c1d;
	margin-bottom: 4rpx;
}

.detail-time {
	font-size: 20rpx;
	color: #3f484a;
}

.detail-amount {
	font-size: 28rpx;
	font-weight: bold;
	color: #005f66;
}
</style>