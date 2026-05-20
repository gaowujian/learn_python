# Python List - 列表操作示例

# ======================================
# 1. 初始化
# ======================================
print("--- 1. 初始化 ---")

# 空列表
empty_list = []
print(f"空列表: {empty_list}")

# 带初始值
numbers = [1, 2, 3, 4, 5]
print(f"带初始值: {numbers}")

# 使用 list() 构造函数
from_list = list([1, 2, 3])
from_range = list(range(5))
print(f"从 range 创建: {from_range}")

# 列表推导式
squares = [x**2 for x in range(5)]
print(f"列表推导式: {squares}")

# ======================================
# 2. 访问元素
# ======================================
print("\n--- 2. 访问元素 ---")

fruits = ["apple", "banana", "cherry"]

# 正索引
print(f"第一个元素: {fruits[0]}")
print(f"第二个元素: {fruits[1]}")

# 负索引
print(f"最后一个元素: {fruits[-1]}")
print(f"倒数第二个: {fruits[-2]}")

# 切片
print(f"前两个: {fruits[0:2]}")
print(f"从第二个开始: {fruits[1:]}")
print(f"每两个取一个: {fruits[::2]}")
print(f"反转: {fruits[::-1]}")

# ======================================
# 3. 修改元素
# ======================================
print("\n--- 3. 修改元素 ---")

nums = [1, 2, 3]
print(f"修改前: {nums}")
nums[1] = 200
print(f"修改后: {nums}")

# 切片赋值
nums = [1, 2, 3, 4, 5]
nums[1:3] = [200, 300]
print(f"切片赋值后: {nums}")

# ======================================
# 4. 添加元素
# ======================================
print("\n--- 4. 添加元素 ---")

# append - 末尾添加单个元素
lst = [1, 2, 3]
lst.append(4)
print(f"append后: {lst}")

# extend - 添加多个元素
lst = [1, 2, 3]
lst.extend([4, 5, 6])
print(f"extend后: {lst}")

# insert - 指定位置插入
lst = [1, 2, 3]
lst.insert(1, 100)
print(f"insert后: {lst}")

# + 运算
lst1 = [1, 2]
lst2 = [3, 4]
print(f"+运算: {lst1 + lst2}")

# ======================================
# 5. 删除元素
# ======================================
print("\n--- 5. 删除元素 ---")

# remove - 按值删除（删除第一个匹配）
lst = [1, 2, 3, 2, 1]
lst.remove(2)
print(f"remove后: {lst}")

# pop - 按索引删除（返回删除的元素）
lst = [1, 2, 3]
popped = lst.pop(1)
print(f"pop后: {lst}, 删除了: {popped}")

# pop - 不带参数删除最后一个
lst = [1, 2, 3]
popped = lst.pop()
print(f"pop最后一个后: {lst}, 删除了: {popped}")

# del - 按索引删除
lst = [1, 2, 3]
del lst[1]
print(f"del后: {lst}")

# clear - 清空
lst = [1, 2, 3]
lst.clear()
print(f"clear后: {lst}")

# ======================================
# 6. 查找和统计
# ======================================
print("\n--- 6. 查找和统计 ---")

lst = [1, 2, 3, 2, 1, 2]

# index - 查找元素索引
print(f"2的索引: {lst.index(2)}")

# count - 统计出现次数
print(f"2出现的次数: {lst.count(2)}")

# in - 检查是否存在
print(f"3是否在列表中: {3 in lst}")
print(f"100是否在列表中: {100 in lst}")

# ======================================
# 7. 排序和反转
# ======================================
print("\n--- 7. 排序和反转 ---")

# sort - 原地排序
lst = [3, 1, 4, 1, 5, 9, 2, 6]
print(f"排序前: {lst}")
lst.sort()
print(f"排序后: {lst}")

# sort - 降序
lst = [3, 1, 4, 1, 5, 9, 2, 6]
lst.sort(reverse=True)
print(f"降序排序: {lst}")

# sorted - 返回新的排序后的列表
lst = [3, 1, 4, 1, 5]
new_lst = sorted(lst)
print(f"原列表: {lst}, 排序后的新列表: {new_lst}")

# reverse - 原地反转
lst = [1, 2, 3]
lst.reverse()
print(f"反转后: {lst}")

# reversed - 返回迭代器
lst = [1, 2, 3]
reversed_lst = list(reversed(lst))
print(f"reversed后: {reversed_lst}")

# ======================================
# 8. 常用属性和函数
# ======================================
print("\n--- 8. 常用属性和函数 ---")

lst = [1, 2, 3, 4, 5]
print(f"列表: {lst}")
print(f"长度: {len(lst)}")
print(f"最小值: {min(lst)}")
print(f"最大值: {max(lst)}")
print(f"总和: {sum(lst)}")

# ======================================
# 9. 复制
# ======================================
print("\n--- 9. 复制 ---")

original = [1, 2, [3, 4]]

# 浅拷贝
copy1 = original.copy()
copy2 = list(original)
copy3 = original[:]

print(f"原列表: {original}")
print(f"copy1: {copy1}")

# 修改嵌套对象会影响浅拷贝
original[2][0] = 300
print(f"修改原嵌套后: {original}")
print(f"copy1也变了: {copy1}")

# 深拷贝
import copy
original = [1, 2, [3, 4]]
deep_copy = copy.deepcopy(original)
original[2][0] = 300
print(f"深拷贝不受影响: {deep_copy}")

# ======================================
# 10. 列表作为栈和队列
# ======================================
print("\n--- 10. 列表作为栈和队列 ---")

# 栈 - LIFO
stack = []
stack.append(1)
stack.append(2)
stack.append(3)
print(f"栈: {stack}")
print(f"pop: {stack.pop()}")
print(f"pop后: {stack}")

# 队列 - FIFO（使用 deque 更高效）
from collections import deque
queue = deque([1, 2, 3])
print(f"队列: {queue}")
queue.append(4)
print(f"popleft: {queue.popleft()}")
print(f"popleft后: {queue}")

# ======================================
# 11. 列表推导式进阶
# ======================================
print("\n--- 11. 列表推导式进阶 ---")

# 条件筛选
evens = [x for x in range(10) if x % 2 == 0]
print(f"偶数: {evens}")

# 嵌套
matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
flattened = [x for row in matrix for x in row]
print(f"扁平化: {flattened}")
