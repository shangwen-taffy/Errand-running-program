// 云对象教程: https://uniapp.dcloud.net.cn/uniCloud/cloud-obj
// jsdoc语法提示教程：https://ask.dcloud.net.cn/docs/#//ask.dcloud.net.cn/article/129
module.exports = {
	_before: function () { // 通用预处理器

	},
	/**
	 * 获取待接单订单
	 * @returns {object} 返回待接单订单列表
	 */
	async getPendingOrders() {
		try {
			const db = uniCloud.database();
			const orderCollection = db.collection('order');
			
			// 查询状态为 pending 的订单，按创建时间倒序排列
			const res = await orderCollection.where({
				status: 'pending'
			}).orderBy('createdAt', 'desc').get();
			
			return {
				errCode: 0,
				errMsg: '获取订单成功',
				data: res.data
			};
		} catch (error) {
			console.error('获取订单失败:', error);
			return {
				errCode: 1,
				errMsg: '获取订单失败'
			};
		}
	},
	/**
	 * 获取所有订单
	 * @returns {object} 返回所有订单列表
	 */
	async getAllOrders() {
		try {
			const db = uniCloud.database();
			const orderCollection = db.collection('order');
			
			// 查询所有订单，按创建时间倒序排列
			const res = await orderCollection.orderBy('createdAt', 'desc').get();
			
			return {
				errCode: 0,
				errMsg: '获取订单成功',
				data: res.data
			};
		} catch (error) {
			console.error('获取订单失败:', error);
			return {
				errCode: 1,
				errMsg: '获取订单失败'
			};
		}
	},
	/**
	 * 获取订单详情
	 * @param {string} orderId 订单ID
	 * @returns {object} 返回订单详情
	 */
	async getOrderDetail(orderId) {
		try {
			const db = uniCloud.database();
			const orderCollection = db.collection('order');
			
			const res = await orderCollection.doc(orderId).get();
			
			if (res.data.length === 0) {
				return {
					errCode: 1,
					errMsg: '订单不存在'
				};
			}
			
			return {
				errCode: 0,
				errMsg: '获取订单详情成功',
				data: res.data[0]
			};
		} catch (error) {
			console.error('获取订单详情失败:', error);
			return {
				errCode: 1,
				errMsg: '获取订单详情失败'
			};
		}
	},
	/**
	 * 更新订单状态
	 * @param {string} orderId 订单ID
	 * @param {string} status 新状态
	 * @returns {object} 返回更新结果
	 */
	async updateOrderStatus(orderId, status) {
		try {
			const db = uniCloud.database();
			const orderCollection = db.collection('order');
			
			// 先检查订单是否存在
			const order = await orderCollection.doc(orderId).get();
			if (order.data.length === 0) {
				return {
					errCode: 1,
					errMsg: '订单不存在'
				};
			}
			
			// 更新订单状态
			const res = await orderCollection.doc(orderId).update({
				status: status,
				updatedAt: new Date()
			});
			
			return {
				errCode: 0,
				errMsg: '更新订单状态成功'
			};
		} catch (error) {
			console.error('更新订单状态失败:', error);
			return {
				errCode: 1,
				errMsg: '更新订单状态失败'
			};
		}
	},
	/**
	 * 发送消息
	 * @param {string} orderId 订单ID
	 * @param {object} messageData 消息数据
	 * @returns {object} 返回发送结果
	 */
	async sendMessage(orderId, messageData) {
		try {
			const db = uniCloud.database();
			const orderCollection = db.collection('order');
			
			// 先检查订单是否存在
			const order = await orderCollection.doc(orderId).get();
			if (order.data.length === 0) {
				return {
					errCode: 1,
					errMsg: '订单不存在'
				};
			}
			
			// 构建消息对象
			const message = {
				senderId: messageData.senderId,
				senderName: messageData.senderName,
				senderType: messageData.senderType,
				message: messageData.message,
				timestamp: new Date()
			};
			
			// 更新订单的聊天消息
			const res = await orderCollection.doc(orderId).update({
				chatMessages: db.command.push(message),
				updatedAt: new Date()
			});
			
			return {
				errCode: 0,
				errMsg: '发送消息成功'
			};
		} catch (error) {
			console.error('发送消息失败:', error);
			return {
				errCode: 1,
				errMsg: '发送消息失败'
			};
		}
	},
	/**
	 * 获取聊天消息
	 * @param {string} orderId 订单ID
	 * @returns {object} 返回聊天消息列表
	 */
	async getChatMessages(orderId) {
		try {
			const db = uniCloud.database();
			const orderCollection = db.collection('order');
			
			// 先检查订单是否存在
			const order = await orderCollection.doc(orderId).get();
			if (order.data.length === 0) {
				return {
					errCode: 1,
					errMsg: '订单不存在'
				};
			}
			
			return {
				errCode: 0,
				errMsg: '获取消息成功',
				data: order.data[0].chatMessages || []
			};
		} catch (error) {
			console.error('获取消息失败:', error);
			return {
				errCode: 1,
				errMsg: '获取消息失败'
			};
		}
	}
}
