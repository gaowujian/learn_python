# Python Tuple - 元组操作示例
# 元组是不可变的序列类型

# ======================================
# 1. 初始化
# ======================================
print("--- 1. 初始化 ---")

# 空元组
empty_tuple = ()
print(f"空元组: {empty_tuple}")

# 带初始值
t = (1, 2, 3)
print(f"带初始值: {t}")

# 省略括号的写法（但建议加上括号更清晰）
t2 = 1, 2, 3
print(f"省略括号: {t2}")

# 单个元素的元组（需要加上逗号）
single_element = (1,)
not_a_tuple = (1)  # 这是整数
print(f"单个元素元组: {single_element}, 类型: {type(single_element)}")
print(f"不是元组: {not_a_tuple}, 类型: {type(not_a_tuple)}")

# 使用 tuple() 构造函数
from_list = tuple([1, 2, 3])
from_string = tuple("hello")
print(f"从列表创建: {from_list}")
print(f"从字符串创建: {from_string}")

# ======================================
# 2. 访问元素
# ======================================
print("\n--- 2. 访问元素 ---")

t = (10, 20, 30, 40, 50)

# 正索引
print(f"第一个元素: {t[0]}")
print(f"第二个元素: {t[1]}")

# 负索引
print(f"最后一个元素: {t[-1]}")
print(f"倒数第二个: {t[-2]}")

# 切片
print(f"前两个: {t[0:2]}")
print(f"从第二个开始: {t[1:]}")
print(f"每两个取一个: {t[::2]}")
print(f"反转: {t[::-1]}")

# ======================================
# 3. 元组的不可变性
# ======================================
print("\n--- 3. 元组的不可变性 ---")

t = (1, 2, 3)
print(f"原元组: {t}")

# 不能修改元素
# t[0] = 100  # TypeError: 'tuple' object does not support item assignment

# 但元组中的可变元素可以修改
t2 = ([1, 2], 3)
print(f"元组中包含可变对象: {t2}")
t2[0][0] = 100
print(f"修改可变对象后: {t2}")  # 可以修改

# ======================================
# 4. 元组操作
# ======================================
print("\n--- 4. 元组操作 ---")

# 拼接
t1 = (1, 2, 3)
t2 = (4, 5, 6)
concat = t1 + t2
print(f"拼接: {concat}")

# 重复
repeated = (1, 2) * 3
print(f"重复: {repeated}")

# 解包
t3 = (1, 2, 3)
a, b, c = t3
print(f"解包: a={a}, b={b}, c={c}")

# 交换变量
x, y = 10, 20
print(f"交换前: x={x}, y={y}")
x, y = y, x
print(f"交换后: x={x}, y={y}")

# 扩展解包（Python 3+）
t4 = (1, 2, 3, 4, 5)
first, *rest, last = t4
print(f"first={first}, rest={rest}, last={last}")

# ======================================
# 5. 常用方法
# ======================================
print("\n--- 5. 常用方法 ---")

t = (1, 2, 3, 2, 1, 2)

# index - 查找元素第一次出现的索引
print(f"2的索引: {t.index(2)}")

# count - 统计元素出现次数
print(f"2出现的次数: {t.count(2)}")

# 长度
print(f"长度: {len(t)}")

# 最大/最小/总和
print(f"最大值: {max(t)}")
print(f"最小值: {min(t)}")
print(f"总和: {sum(t)}")

# in - 检查元素是否存在
print(f"3在元组中: {3 in t}")
print(f"10在元组中: {10 in t}")

# ======================================
# 6. 常用函数
# ======================================
print("\n--- 6. 常用函数 ---")

# 排序（返回新列表，元组本身不可变）
t = (3, 1, 4, 1, 5)
sorted_list = sorted(t)
print(f"排序: {sorted_list}")

# 反转（返回迭代器，元组本身不可变）
reversed_t = tuple(reversed(t))
print(f"反转: {reversed_t}")

# ======================================
# 7. 元组的常用场景
# ======================================
print("\n--- 7. 元组的常用场景 ---")

# 1. 函数返回多个值
def get_coordinates():
    return (100, 200)

x, y = get_coordinates()
print(f"函数返回多个值: x={x}, y={y}")

# 2. 作为字典的键（因为不可变）
d = {(1, 2): "A", (3, 4): "B"}
print(f"元组作为字典键: {d}")

# 3. 保护数据不被修改
CONFIG = ("host", "port", "username")
print(f"配置元组: {CONFIG}")

# 4. 同时遍历多个序列
names = ["Alice", "Bob", "Charlie"]
ages = [25, 30, 35]
print("\n同时遍历两个序列:")
for name, age in zip(names, ages):
    print(f"  {name} is {age} years old")

# ======================================
# 8. 元组 vs 列表
# ======================================
print("\n--- 8. 元组 vs 列表 ---")

# 元组：不可变、通常用于不同类型的数据、性能更好
# 列表：可变、通常用于相似类型的数据、更灵活

# 使用元组的场景
point = (10, 20)  # 坐标
color = (255, 0, 0)  # RGB颜色
date = (2024, 5, 20)  # 日期

# 使用列表的场景
items = [1, 2, 3, 4, 5]  # 可添加删除的列表
tasks = ["a", "b", "c"]  # 任务列表
