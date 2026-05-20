# Python 空元组、空集合、空范围示例

print("=== 1. 空元组 (Empty Tuple) ===")
empty_tuple = ()
print(f"空元组: {empty_tuple}")
print(f"类型: {type(empty_tuple)}")
print(f"长度: {len(empty_tuple)}")
print(f"是否为假值: {not empty_tuple}")
print()

print("=== 2. 空集合 (Empty Set) ===")
empty_set = set()
print(f"空集合: {empty_set}")
print(f"类型: {type(empty_set)}")
print(f"长度: {len(empty_set)}")
print(f"是否为假值: {not empty_set}")
print()

print("=== 3. 空范围 (Empty Range) ===")
empty_range = range(0)
print(f"空范围: {empty_range}")
print(f"类型: {type(empty_range)}")
print(f"长度: {len(empty_range)}")
print(f"是否为假值: {not empty_range}")
print()

print("=== 4. 在条件判断中的行为 ===")
if empty_tuple:
    print("空元组被视为真值")
else:
    print("空元组被视为假值")

if empty_set:
    print("空集合被视为真值")
else:
    print("空集合被视为假值")

if empty_range:
    print("空范围被视为真值")
else:
    print("空范围被视为假值")
print()

print("=== 5. 实际应用示例 ===")
# 空元组常用作函数的默认参数或不可变的空容器
def process_items(items=()):
    if not items:
        print("没有需要处理的项目")
    else:
        print(f"处理 {len(items)} 个项目")

process_items()
process_items((1, 2, 3))
print()

# 空集合用于去重的初始状态
unique_chars = set()
print(f"初始空集合: {unique_chars}")
unique_chars.add('a')
unique_chars.add('b')
unique_chars.add('a')
print(f"添加元素后: {unique_chars}")
print()

# 空范围用于循环不执行
print("开始循环...")
for i in range(0):
    print(i)  # 不会执行
print("循环结束")
