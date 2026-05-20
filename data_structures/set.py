# Python Set - 集合操作示例

# ======================================
# 1. 初始化
# ======================================
print("--- 1. 初始化 ---")

# 空集合（注意不能用{}，那是空字典）
empty_set = set()
print(f"空集合: {empty_set}")

# 带初始值
numbers = {1, 2, 3, 2, 1}  # 自动去重
print(f"带初始值（自动去重）: {numbers}")

# 使用 set() 构造函数
from_list = set([1, 2, 3, 2, 1])
from_string = set("hello")
print(f"从列表创建: {from_list}")
print(f"从字符串创建: {from_string}")

# 集合推导式
squares = {x**2 for x in range(5)}
print(f"集合推导式: {squares}")

# ======================================
# 2. 添加元素
# ======================================
print("\n--- 2. 添加元素 ---")

s = {1, 2, 3}

# add - 添加单个元素
s.add(4)
print(f"add后: {s}")

# add 已存在的元素，不会有任何变化
s.add(3)
print(f"add已存在的元素: {s}")

# update - 批量添加
s.update([5, 6, 7])
print(f"update后: {s}")

# update 可以同时添加多个可迭代对象
s.update([8, 9], {10, 11}, (12, 13))
print(f"update多个: {s}")

# ======================================
# 3. 删除元素
# ======================================
print("\n--- 3. 删除元素 ---")

s = {1, 2, 3, 4, 5}

# remove - 移除指定元素（不存在会报错）
s.remove(3)
print(f"remove后: {s}")

# discard - 移除指定元素（不存在不会报错）
s.discard(4)
s.discard(100)  # 不会报错
print(f"discard后: {s}")

# pop - 随机移除并返回一个元素
s = {1, 2, 3}
popped = s.pop()
print(f"pop后: {s}, 移除了: {popped}")

# clear - 清空
s = {1, 2, 3}
s.clear()
print(f"clear后: {s}")

# ======================================
# 4. 检查元素
# ======================================
print("\n--- 4. 检查元素 ---")

s = {1, 2, 3, 4, 5}

# in - 检查元素是否存在
print(f"3在集合中: {3 in s}")
print(f"10在集合中: {10 in s}")

# not in
print(f"10不在集合中: {10 not in s}")

# ======================================
# 5. 集合运算
# ======================================
print("\n--- 5. 集合运算 ---")

set1 = {1, 2, 3, 4}
set2 = {3, 4, 5, 6}

# 并集 - union |
union = set1.union(set2)
union2 = set1 | set2
print(f"并集: {union}")

# 交集 - intersection &
intersection = set1.intersection(set2)
intersection2 = set1 & set2
print(f"交集: {intersection}")

# 差集 - difference -
difference = set1.difference(set2)
difference2 = set1 - set2
print(f"差集(set1-set2): {difference}")

# 对称差集 - symmetric_difference ^
symmetric = set1.symmetric_difference(set2)
symmetric2 = set1 ^ set2
print(f"对称差集: {symmetric}")

# ======================================
# 6. 子集/超集
# ======================================
print("\n--- 6. 子集/超集 ---")

a = {1, 2, 3}
b = {1, 2, 3, 4, 5}

# 子集 - issubset <=
print(f"a是b的子集: {a.issubset(b)}")
print(f"a <= b: {a <= b}")

# 真子集 - <
print(f"a是b的真子集: {a < b}")

# 超集 - issuperset >=
print(f"b是a的超集: {b.issuperset(a)}")
print(f"b >= a: {b >= a}")

# 真超集 - >
print(f"b是a的真超集: {b > a}")

# 不相交 - isdisjoint
c = {6, 7, 8}
print(f"a和c不相交: {a.isdisjoint(c)}")

# ======================================
# 7. 常用属性和方法
# ======================================
print("\n--- 7. 常用属性和方法 ---")

s = {1, 2, 3, 4, 5}
print(f"集合: {s}")
print(f"长度: {len(s)}")

# 复制
copy = s.copy()
print(f"复制: {copy}")

# ======================================
# 8. 集合推导式进阶
# ======================================
print("\n--- 8. 集合推导式进阶 ---")

# 条件筛选
evens = {x for x in range(10) if x % 2 == 0}
print(f"偶数: {evens}")

# 转换
words = ["hello", "world", "hello"]
unique_lengths = {len(word) for word in words}
print(f"唯一长度: {unique_lengths}")

# ======================================
# 9. 特殊集合类型
# ======================================
print("\n--- 9. 特殊集合类型 ---")

from collections import Counter

# Counter - 计数器（虽然不是集合，但经常和集合一起使用）
text = "abracadabra"
counter = Counter(text)
print(f"Counter: {counter}")
print(f"Counter转集合: {set(counter)}")
