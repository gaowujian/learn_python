# Python Dictionary - 字典操作示例

# ======================================
# 1. 初始化
# ======================================
print("--- 1. 初始化 ---")

# 空字典
empty_dict = {}
print(f"空字典: {empty_dict}")

# 带初始值
person = {"name": "Alice", "age": 30, "city": "New York"}
print(f"带初始值: {person}")

# 使用 dict() 构造函数
from_dict = dict(name="Bob", age=25)
from_pairs = dict([("a", 1), ("b", 2)])
print(f"dict构造函数: {from_dict}")
print(f"键值对构造: {from_pairs}")

# 字典推导式
squares = {x: x**2 for x in range(5)}
print(f"字典推导式: {squares}")

# fromkeys - 从键列表创建
keys_dict = dict.fromkeys(["a", "b", "c"], 0)
print(f"fromkeys: {keys_dict}")

# ======================================
# 2. 访问元素
# ======================================
print("\n--- 2. 访问元素 ---")

person = {"name": "Alice", "age": 30, "city": "New York"}

# 直接访问（键不存在会报错）
print(f"name: {person['name']}")
print(f"age: {person['age']}")

# get - 安全访问（键不存在返回默认值）
print(f"city (get): {person.get('city')}")
print(f"gender (get): {person.get('gender', 'unknown')}")

# setdefault - 获取或设置默认值
print(f"gender (setdefault): {person.setdefault('gender', 'unknown')}")
print(f"person现在有gender: {person}")

# ======================================
# 3. 添加/修改元素
# ======================================
print("\n--- 3. 添加/修改元素 ---")

person = {"name": "Alice"}

# 直接赋值
person["age"] = 30
print(f"添加age后: {person}")

# 修改已有值
person["age"] = 31
print(f"修改age后: {person}")

# update - 批量更新
person.update({"city": "New York", "email": "alice@example.com"})
print(f"update后: {person}")

# ======================================
# 4. 删除元素
# ======================================
print("\n--- 4. 删除元素 ---")

person = {"name": "Alice", "age": 30, "city": "New York"}

# pop - 按键删除（返回值）
age = person.pop("age")
print(f"pop后: {person}, 移除了: {age}")

# pop - 带默认值
unknown = person.pop("unknown", "not found")
print(f"pop不存在的键: {unknown}")

# del - 按键删除
del person["city"]
print(f"del后: {person}")

# popitem - 删除最后添加的键值对（Python 3.7+）
person = {"a": 1, "b": 2, "c": 3}
item = person.popitem()
print(f"popitem后: {person}, 移除了: {item}")

# clear - 清空
person = {"name": "Alice", "age": 30}
person.clear()
print(f"clear后: {person}")

# ======================================
# 5. 检查键
# ======================================
print("\n--- 5. 检查键 ---")

person = {"name": "Alice", "age": 30}

# in - 检查键是否存在
print(f"'name'是否在字典中: {'name' in person}")
print(f"'gender'是否在字典中: {'gender' in person}")

# not in
print(f"'gender'不在字典中: {'gender' not in person}")

# ======================================
# 6. 键、值、键值对
# ======================================
print("\n--- 6. 键、值、键值对 ---")

person = {"name": "Alice", "age": 30, "city": "New York"}

# keys() - 键的视图
keys = person.keys()
print(f"键: {list(keys)}")

# values() - 值的视图
values = person.values()
print(f"值: {list(values)}")

# items() - 键值对的视图
items = person.items()
print(f"键值对: {list(items)}")

# 遍历
print("\n遍历键值对:")
for key, value in person.items():
    print(f"  {key}: {value}")

# ======================================
# 7. 常用属性和方法
# ======================================
print("\n--- 7. 常用属性和方法 ---")

person = {"name": "Alice", "age": 30, "city": "New York"}
print(f"字典: {person}")
print(f"长度: {len(person)}")

# ======================================
# 8. 复制
# ======================================
print("\n--- 8. 复制 ---")

original = {"a": 1, "b": [2, 3]}

# 浅拷贝
copy1 = original.copy()
copy2 = dict(original)

print(f"原字典: {original}")
print(f"copy1: {copy1}")

# 修改嵌套对象会影响浅拷贝
original["b"][0] = 200
print(f"修改原嵌套后: {original}")
print(f"copy1也变了: {copy1}")

# 深拷贝
import copy
original = {"a": 1, "b": [2, 3]}
deep_copy = copy.deepcopy(original)
original["b"][0] = 200
print(f"深拷贝不受影响: {deep_copy}")

# ======================================
# 9. 合并字典
# ======================================
print("\n--- 9. 合并字典 ---")

dict1 = {"a": 1, "b": 2}
dict2 = {"c": 3, "d": 4}

# 使用 update（修改原字典）
merged = dict1.copy()
merged.update(dict2)
print(f"update合并: {merged}")

# Python 3.5+ 解包
merged = {**dict1, **dict2}
print(f"解包合并: {merged}")

# Python 3.9+ | 运算符
try:
    merged = dict1 | dict2
    print(f"|运算符合并: {merged}")
except TypeError:
    print("需要Python 3.9+支持|运算符")

# 有冲突时，后面的覆盖前面的
dict3 = {"a": 100, "c": 3}
merged = {**dict1, **dict3}
print(f"冲突时后面覆盖: {merged}")

# ======================================
# 10. 字典推导式进阶
# ======================================
print("\n--- 10. 字典推导式进阶 ---")

# 条件筛选
evens = {x: x**2 for x in range(10) if x % 2 == 0}
print(f"偶数平方: {evens}")

# 转换键值对
original = {"a": 1, "b": 2, "c": 3}
swapped = {v: k for k, v in original.items()}
print(f"交换键值: {swapped}")

# 过滤
filtered = {k: v for k, v in original.items() if v > 1}
print(f"值大于1: {filtered}")

# ======================================
# 11. 特殊字典类型
# ======================================
print("\n--- 11. 特殊字典类型 ---")

from collections import defaultdict, Counter, OrderedDict

# defaultdict - 带默认值的字典
dd = defaultdict(int)
dd["a"] += 1
dd["b"] += 2
print(f"defaultdict: {dict(dd)}")

# Counter - 计数器
text = "abracadabra"
counter = Counter(text)
print(f"Counter: {counter}")
print(f"最常见的2个: {counter.most_common(2)}")

# OrderedDict - 保持插入顺序（Python 3.7+ 普通字典也保持顺序）
od = OrderedDict()
od["a"] = 1
od["b"] = 2
print(f"OrderedDict: {dict(od)}")
