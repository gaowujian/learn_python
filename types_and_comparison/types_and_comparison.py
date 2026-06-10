# Python 值类型与比较操作符示例

print("=== Python 数据类型 ===")
print("--- 1. 原始类型 (Immutable) ---")

# 数字
num = 42
print(f"数字: {num}, 类型: {type(num)}, id: {id(num)}")

# 字符串
text = "hello"
print(f"字符串: '{text}', 类型: {type(text)}, id: {id(text)}")

# 布尔值
flag = True
print(f"布尔值: {flag}, 类型: {type(flag)}, id: {id(flag)}")

# None
none_val = None
print(f"None: {none_val}, 类型: {type(none_val)}, id: {id(none_val)}")

print()
print("--- 2. 引用类型 (Mutable) ---")

# 列表
list1 = [1, 2, 3]
list2 = [1, 2, 3]
print(f"列表1: {list1}, id: {id(list1)}")
print(f"列表2: {list2}, id: {id(list2)}")

# 字典
dict1 = {"a": 1, "b": 2}
dict2 = {"a": 1, "b": 2}
print(f"字典1: {dict1}, id: {id(dict1)}")
print(f"字典2: {dict2}, id: {id(dict2)}")

# 集合
set1 = {1, 2, 3}
set2 = {1, 2, 3}
print(f"集合1: {set1}, id: {id(set1)}")
print(f"集合2: {set2}, id: {id(set2)}")

print()
print("--- 3. == 比较 (值相等) ---")
print(f"list1 == list2: {list1 == list2}")    # True，内容相同
print(f"dict1 == dict2: {dict1 == dict2}")    # True，内容相同
print(f"set1 == set2: {set1 == set2}")        # True，内容相同
print(f"'hello' == 'hello': {'hello' == 'hello'}")  # True
print(f"42 == 42: {42 == 42}")                # True

print()
print("--- 4. is 比较 (身份相等，同一个对象) ---")
print(f"list1 is list2: {list1 is list2}")    # False，不同对象
print(f"dict1 is dict2: {dict1 is dict2}")    # False，不同对象
print(f"set1 is set2: {set1 is set2}")        # False，不同对象

# 小整数缓存
a = 256
b = 256
print(f"a = 256, b = 256, a is b: {a is b}")  # True，小整数缓存

c = 257
d = 257
print(f"c = 257, d = 257, c is d: {c is d}")  # 可能是 False（取决于实现）

# 字符串驻留
s1 = "hello"
s2 = "hello"
print(f"s1 = 'hello', s2 = 'hello', s1 is s2: {s1 is s2}")  # True，字符串驻留

print()
print("--- 5. 可变对象的引用示例 ---")
list3 = [1, 2, 3]
list4 = list3  # 引用同一个对象
print(f"list3: {list3}, id: {id(list3)}")
print(f"list4: {list4}, id: {id(list4)}")
print(f"list3 is list4: {list3 is list4}")  # True，同一个对象

list3.append(4)
print(f"修改 list3 后:")
print(f"list3: {list3}")
print(f"list4: {list4}")  # list4 也改变了，因为是同一个对象

print()
print("--- 6. None 的比较 ---")
value = None
print(f"value == None: {value == None}")  # 可以用，但不推荐
print(f"value is None: {value is None}")  # 推荐方式

# 错误示例：用 is 比较值
num1 = 1000
num2 = 1000
print(f"num1 = 1000, num2 = 1000")
print(f"num1 == num2: {num1 == num2}")  # True
print(f"num1 is num2: {num1 is num2}")  # 可能是 False！



