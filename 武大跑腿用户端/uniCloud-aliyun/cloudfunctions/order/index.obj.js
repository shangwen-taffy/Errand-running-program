// 云对象教程: https://uniapp.dcloud.net.cn/uniCloud/cloud-obj
// jsdoc语法提示教程：https://ask.dcloud.net.cn/docs/#//ask.dcloud.net.cn/article/129
module.exports = {
	_before: function () { // 通用预处理器

	},
	/**
	 * 添加订单
	 * @param {object} orderData 订单数据
	 * @returns {object} 返回结果
	 */
	async addOrder(orderData) {
		// 参数校验
		if (!orderData) {
			return {
				errCode: 'PARAM_IS_NULL',
				errMsg: '订单数据不能为空'
			}
		}
		
		if (!orderData.type) {
			return {
				errCode: 'TYPE_IS_NULL',
				errMsg: '订单类型不能为空'
			}
		}
		
		if (!orderData.userName || !orderData.studentId) {
			return {
				errCode: 'USER_INFO_IS_NULL',
				errMsg: '用户信息不能为空'
			}
		}
		
		if (!orderData.price) {
			return {
				errCode: 'PRICE_IS_NULL',
				errMsg: '预期出价不能为空'
			}
		}
		
		// 验证不同类型订单的必要字段
		switch (orderData.type) {
			case 'express':
				if (!orderData.expressInfo || !orderData.expressInfo.trackingNumber || !orderData.expressInfo.company || 
				    !orderData.expressInfo.pickupLocation || !orderData.expressInfo.deliveryLocation) {
					return {
						errCode: 'EXPRESS_INFO_IS_NULL',
						errMsg: '快递信息不完整'
					}
				}
				break;
			case 'food':
				if (!orderData.foodInfo || !orderData.foodInfo.platform || !orderData.foodInfo.pickupLocation || 
				    !orderData.foodInfo.deliveryLocation) {
					return {
						errCode: 'FOOD_INFO_IS_NULL',
						errMsg: '外卖信息不完整'
					}
				}
				break;
			case 'queue':
				if (!orderData.queueInfo || !orderData.queueInfo.queueType || !orderData.queueInfo.queueLocation || 
				    !orderData.queueInfo.queueTime) {
					return {
						errCode: 'QUEUE_INFO_IS_NULL',
						errMsg: '排队信息不完整'
					}
				}
				break;
			case 'buy':
				if (!orderData.buyInfo || !orderData.buyInfo.buyLocation || !orderData.buyInfo.itemDescription || 
				    !orderData.buyInfo.budget || !orderData.buyInfo.deliveryLocation) {
					return {
						errCode: 'BUY_INFO_IS_NULL',
						errMsg: '帮买信息不完整'
					}
				}
				break;
			default:
				return {
					errCode: 'INVALID_TYPE',
					errMsg: '无效的订单类型'
				}
		}
		
		// 生成订单号
		const generateOrderNo = () => {
			const timestamp = Date.now().toString();
			const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
			return `ORD-${timestamp}-${random}`;
		};
		
		// 构建订单对象
		const order = {
			orderNo: generateOrderNo(),
			type: orderData.type,
			userId: orderData.userId || 'unknown',
			userName: orderData.userName,
			studentId: orderData.studentId,
			price: orderData.price,
			status: 'pending',
			createdAt: new Date(),
			remarks: orderData.remarks || ''
		};
		
		// 添加对应类型的详细信息
		if (orderData.type === 'express' && orderData.expressInfo) {
			order.expressInfo = orderData.expressInfo;
		} else if (orderData.type === 'food' && orderData.foodInfo) {
			order.foodInfo = orderData.foodInfo;
		} else if (orderData.type === 'queue' && orderData.queueInfo) {
			order.queueInfo = orderData.queueInfo;
		} else if (orderData.type === 'buy' && orderData.buyInfo) {
			order.buyInfo = orderData.buyInfo;
		}
		
		try {
			// 插入订单到数据库
			const db = uniCloud.database();
			const res = await db.collection('order').add(order);
			
			return {
				errCode: 0,
				errMsg: 'success',
				data: {
					orderId: res.id
				}
			};
		} catch (error) {
			console.error('添加订单失败:', error);
			return {
				errCode: 'DB_ERROR',
				errMsg: '添加订单失败'
			};
		}
	},
	/**
	 * 更新订单状态
	 * @param {string} orderId 订单ID
	 * @param {string} status 新状态
	 * @returns {object} 返回结果
	 */
	async updateOrderStatus(orderId, status, riderInfo = {}) {
		// 参数校验
		if (!orderId) {
			return {
				errCode: 'ORDER_ID_IS_NULL',
				errMsg: '订单ID不能为空'
			}
		}
		
		if (!status) {
			return {
				errCode: 'STATUS_IS_NULL',
				errMsg: '订单状态不能为空'
			}
		}
		
		// 验证状态是否有效
		const validStatuses = ['pending', 'accepted', 'delivered', 'completed', 'paid', 'cancelled'];
		if (!validStatuses.includes(status)) {
			return {
				errCode: 'INVALID_STATUS',
				errMsg: '无效的订单状态'
			}
		}
		
		try {
			// 构建更新对象
			const updateData = {
				status: status,
				updatedAt: new Date()
			};
			
			// 如果是接单状态，添加骑手信息
			if (status === 'accepted' && riderInfo) {
				if (riderInfo.riderId) updateData.riderId = riderInfo.riderId;
				if (riderInfo.riderName) updateData.riderName = riderInfo.riderName;
				if (riderInfo.riderStudentId) updateData.riderStudentId = riderInfo.riderStudentId;
			}
			
			// 更新订单状态
			const db = uniCloud.database();
			const res = await db.collection('order').doc(orderId).update(updateData);
			
			return {
				errCode: 0,
				errMsg: '更新订单状态成功'
			};
		} catch (error) {
			console.error('更新订单状态失败:', error);
			return {
				errCode: 'DB_ERROR',
				errMsg: '更新订单状态失败'
			};
		}
	},
	/**
	 * 获取用户的订单列表
	 * @returns {object} 返回结果
	 */
	async getUserOrders() {
		try {
			const db = uniCloud.database();
			const res = await db.collection('order')
				.orderBy('createdAt', 'desc')
				.get();
			
			return {
				errCode: 0,
				errMsg: '获取订单列表成功',
				data: res.data
			};
		} catch (error) {
			console.error('获取订单列表失败:', error);
			return {
				errCode: 'DB_ERROR',
				errMsg: '获取订单列表失败'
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
					errCode: 'ORDER_NOT_FOUND',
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
				errCode: 'DB_ERROR',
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
					errCode: 'ORDER_NOT_FOUND',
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
				errCode: 'DB_ERROR',
				errMsg: '获取消息失败'
			};
		}
	}
}
