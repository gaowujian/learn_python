# Python 特殊记忆 - 写给 JavaScript 开发者

本文专门整理 Python 与 JavaScript 中**不同的方法名**、**Python 独有的特性**，帮助 JS 开发者快速掌握 Python 的独特之处。

---

## 1. 语法与关键字差异

### 1.1 常用关键字对照表

| JavaScript | Python | 说明 |
|-----------|--------|------|
| `undefined` | 无 | Python 没有 undefined，未初始化的变量直接报错 |
| `null` | `None` | 空值 |
| `true` | `True` | 布尔真（首字母大写） |
| `false` | `False` | 布尔假（首字母大写） |
| `&&` | `and` | 逻辑与 |
| `\|\|` | `or` | 逻辑或 |
| `!` | `not` | 逻辑非 |
| `===` | `is` | 身份比较（不是值比较！） |
| `!==` | `is not` | 身份不等 |
| `==` | `==` | 值比较（Python 中不要用 is 比较值） |
| `for (let i of arr)` | `for item in list:` | 遍历 |
| `for (let i in obj)` | `for key in dict:` | 遍历键 |
| `function` | `def` | 定义函数 |
| `class` | `class` | 定义类（但继承语法不同） |
| `const` / `let` | 无 | Python 不需要声明变量 |
| `typeof` | `type()` | 获取类型 |
| `instanceof` | `isinstance()` | 检查实例 |
| `try {} catch (e) {}` | `try: ... except:` | 异常处理 |
| `throw` | `raise` | 抛出异常 |
| `import` | `import` / `from ... import` | 导入模块 |
| `export` | 无 | Python 不需要 export |
| `new Class()` | `Class()` | 实例化（不需要 new） |
| `this` | `self` | 类方法的第一个参数 |
| `super()` | `super()` | 调用父类（但 Python 2 写法不同） |
| `=>` | `lambda` | 匿名函数 |
| `...` | `*` / `**` | 展开运算符（参数解包） |
| `? :` | `a if condition else b` | 三元运算符（顺序不同！） |

---

## 2. 常用数据结构方法差异

### 2.1 列表 (List) vs 数组 (Array)

| 功能 | JavaScript (Array) | Python (List) | 注意 |
|------|-------------------|--------------|------|
| 末尾添加 | `push(item)` | `append(item)` | 方法名不同 |
| 末尾添加多个 | `push(...items)` / `concat(arr)` | `extend(iterable)` | Python 用 extend |
| 头部添加 | `unshift(item)` | `insert(0, item)` | Python 用 insert |
| 指定位置插入 | `splice(index, 0, item)` | `insert(index, item)` | Python 更简单 |
| 删除末尾 | `pop()` | `pop()` | 相同 |
| 删除指定索引 | `splice(index, 1)` | `pop(index)` | Python pop 可带参数 |
| 删除指定值 | 无（需 findIndex + splice） | `remove(value)` | Python 独有 |
| 删除指定索引 | `splice(index, 1)` | `del list[index]` | Python 用 del 关键字 |
| 清空 | `length = 0` / `splice(0)` | `clear()` | Python 有 clear 方法 |
| 查找索引 | `indexOf(item)` | `index(item)` | 方法名不同 |
| 查找最后索引 | `lastIndexOf(item)` | 无（需 reverse + index） | JS 独有 |
| 统计出现次数 | 无（需 reduce） | `count(item)` | Python 独有 |
| 反转 | `reverse()` | `reverse()` / `list(reversed(list))` | Python 有两种方式 |
| 排序 | `sort(compareFn)` | `sort()` / `sorted(list)` | Python sorted 返回新列表 |
| 包含检查 | `includes(item)` | `item in list` | Python 用 in 关键字 |
| 连接 | `concat(arr)` | `list1 + list2` | Python 用 + 运算符 |
| 复制 | `slice()` / `[...arr]` | `list.copy()` / `list[:]` | Python 切片很方便 |
| 填充 | `fill(value)` | 无 | JS 独有 |
| 查找元素 | `find(predicate)` | 无（需 next + generator） | JS 独有 |
| 过滤 | `filter(predicate)` | `[x for x in list if ...]` | Python 用列表推导式 |
| 映射 | `map(fn)` | `[fn(x) for x in list]` | Python 用列表推导式 |
| 长度 | `arr.length` | `len(list)` | Python 用 len() 函数 |
| 最小值 | `Math.min(...arr)` | `min(list)` | Python 用 min() 函数 |
| 最大值 | `Math.max(...arr)` | `max(list)` | Python 用 max() 函数 |
| 求和 | `arr.reduce((a,b)=>a+b, 0)` | `sum(list)` | Python 有 sum() 函数 |

#### Python List 特有操作

```python
# 负索引
lst = [1, 2, 3, 4, 5]
print(lst[-1])  # 5 (最后一个元素)
print(lst[-2])  # 4 (倒数第二个)

# 切片（Slice）- Python 超级强大！
print(lst[1:3])    # [2, 3] (索引1到2)
print(lst[:3])     # [1, 2, 3] (前3个)
print(lst[2:])     # [3, 4, 5] (从索引2开始)
print(lst[::2])    # [1, 3, 5] (步长2)
print(lst[::-1])   # [5, 4, 3, 2, 1] (反转)

# 切片赋值
lst[1:3] = [20, 30]
print(lst)  # [1, 20, 30, 4, 5]

# 列表推导式
squares = [x**2 for x in range(5)]  # [0, 1, 4, 9, 16]
evens = [x for x in range(10) if x % 2 == 0]  # [0, 2, 4, 6, 8]
```

#### JS Array 特有操作（Python 没有的）

```javascript
// 解构赋值
const [a, b, ...rest] = [1, 2, 3, 4, 5];

// map/filter/reduce
const doubled = arr.map(x => x * 2);
const filtered = arr.filter(x => x > 2);
const sum = arr.reduce((acc, x) => acc + x, 0);

// find/findIndex
const found = arr.find(x => x > 2);
const index = arr.findIndex(x => x > 2);

// flat/flatMap
const nested = [[1, 2], [3, 4]];
const flattened = nested.flat();
```

---

### 2.2 字典 (Dict) vs 对象 (Object)

| 功能 | JavaScript (Object) | Python (Dict) | 注意 |
|------|---------------------|--------------|------|
| 创建空 | `{}` | `{}` / `dict()` | 相同 |
| 访问值 | `obj.key` / `obj['key']` | `dict['key']` | Python 推荐用 `[]` |
| 安全访问 | `obj?.key` / `obj['key'] ?? default` | `dict.get('key', default)` | Python 用 get() |
| 获取或设置默认 | 无 | `dict.setdefault('key', default)` | Python 独有 |
| 删除键 | `delete obj.key` | `del dict['key']` / `dict.pop('key')` | Python 有两种方式 |
| 检查键存在 | `'key' in obj` | `'key' in dict` | 相同 |
| 获取所有键 | `Object.keys(obj)` | `dict.keys()` | Python 返回视图对象 |
| 获取所有值 | `Object.values(obj)` | `dict.values()` | Python 返回视图对象 |
| 获取所有键值对 | `Object.entries(obj)` | `dict.items()` | Python 返回视图对象 |
| 合并 | `{...obj1, ...obj2}` / `Object.assign()` | `{**dict1, **dict2}` / `dict1.update(dict2)` | Python 有两种方式 |
| 清空 | 无（需重新赋值 `{}`） | `dict.clear()` | Python 独有 |
| 复制 | `{...obj}` | `dict.copy()` | 相同 |
| 长度 | `Object.keys(obj).length` | `len(dict)` | Python 用 len() |

#### Python Dict 特有操作

```python
# 字典推导式
squares = {x: x**2 for x in range(5)}  # {0: 0, 1: 1, 2: 4, 3: 9, 4: 16}

# fromkeys - 从键列表创建
keys = ['a', 'b', 'c']
dict_from_keys = dict.fromkeys(keys, 0)  # {'a': 0, 'b': 0, 'c': 0}

# pop() - 删除并返回值（可带默认值）
value = dict.pop('key', 'not found')

# popitem() - 删除最后添加的键值对（Python 3.7+）
last_item = dict.popitem()

# 遍历
for key in dict:           # 遍历键
for value in dict.values():  # 遍历值
for key, value in dict.items():  # 遍历键值对

# Python 3.9+ 合并运算符
dict3 = dict1 | dict2
```

#### Python 特殊字典类型（collections 模块）

```python
from collections import defaultdict, Counter, OrderedDict

# defaultdict - 自动设置默认值
dd = defaultdict(int)
dd['a'] += 1  # 不需要先检查键是否存在

# Counter - 计数器
text = "abracadabra"
counter = Counter(text)
print(counter)  # {'a': 5, 'b': 2, 'r': 2, 'c': 1, 'd': 1}
print(counter.most_common(2))  # [('a', 5), ('b', 2)]

# OrderedDict - 保持插入顺序（Python 3.7+ 普通字典也保持）
```

---

### 2.3 字符串 (String)

| 功能 | JavaScript | Python | 注意 |
|------|-----------|--------|------|
| 转大写 | `toUpperCase()` | `upper()` | 方法名不同 |
| 转小写 | `toLowerCase()` | `lower()` | 方法名不同 |
| 去除首尾空白 | `trim()` | `strip()` | 方法名不同 |
| 去除左边空白 | `trimStart()` / `trimLeft()` | `lstrip()` | 方法名不同 |
| 去除右边空白 | `trimEnd()` / `trimRight()` | `rstrip()` | 方法名不同 |
| 分割字符串 | `split(sep)` | `split(sep)` | 相同 |
| 连接字符串 | `join(separator)` | `separator.join(list)` | 调用者相反！ |
| 替换 | `replace(old, new)` | `replace(old, new)` | 相同 |
| 替换全部 | `replaceAll(old, new)` / `replace(/old/g, new)` | `replace(old, new, count)` | Python replace 默认全部替换 |
| 查找子串 | `indexOf(sub)` / `search(regex)` | `find(sub)` / `index(sub)` | Python find 返回 -1，index 报错 |
| 查找最后出现 | `lastIndexOf(sub)` | `rfind(sub)` / `rindex(sub)` | 方法名不同 |
| 检查开头 | `startsWith(prefix)` | `startswith(prefix)` | 相同 |
| 检查结尾 | `endsWith(suffix)` | `endswith(suffix)` | 相同 |
| 重复 | `repeat(n)` | `string * n` | Python 用 * 运算符 |
| 填充左边 | `padStart(width, char)` | `zfill(width)` / `rjust(width, char)` | Python 有更多选择 |
| 填充右边 | `padEnd(width, char)` | `ljust(width, char)` | 方法名不同 |
| 居中 | 无 | `center(width, char)` | Python 独有 |
| 检查是否全是字母 | 无 | `isalpha()` | Python 独有 |
| 检查是否全是数字 | 无 | `isdigit()` | Python 独有 |
| 检查是否全是空白 | 无 | `isspace()` | Python 独有 |
| 标题化 | 无 | `title()` | Python 独有（每个单词首字母大写） |
| 首字母大写 | 无 | `capitalize()` | Python 独有 |
| 长度 | `str.length` | `len(str)` | Python 用 len() 函数 |

#### Python String 特有操作

```python
# 多行字符串（三引号）
multi_line = """
这是第一行
这是第二行
这是第三行
"""

# f-string (Python 3.6+) - 超级方便！
name = "Alice"
age = 30
greeting = f"Hello, {name}! You are {age} years old."
print(greeting)  # Hello, Alice! You are 30 years old.

# format() 方法
greeting = "Hello, {}! You are {} years old.".format(name, age)
greeting = "Hello, {0}! You are {1} years old.".format(name, age)
greeting = "Hello, {name}! You are {age} years old.".format(name=name, age=age)

# 字符串乘法
print("-" * 50)  # --------------------------------------------------

# 字符串方法
"hello world".title()      # "Hello World"
"hello world".capitalize() # "Hello world"
"123".isdigit()            # True
"abc".isalpha()            # True
"   ".isspace()            # True
"hello".center(20, "*")    # "*******hello********"
```

---

## 3. Python 独有的数据结构

### 3.1 元组 (Tuple)

Python 特有：不可变的序列

```python
# 创建
t = (1, 2, 3)
t = 1, 2, 3  # 括号可选
single = (1,)  # 单个元素需要逗号
empty = ()

# 操作
print(t[0])      # 1 (索引访问)
print(t[1:3])    # (2, 3) (切片)
print(len(t))    # 3
print(2 in t)    # True

# 元组解包
a, b, c = (1, 2, 3)
print(a, b, c)  # 1 2 3

# 交换变量（Python 特有！）
x, y = 1, 2
x, y = y, x
print(x, y)  # 2 1

# 元组常用作：
# 1. 函数返回多个值
def get_coords():
    return (10, 20)
x, y = get_coords()

# 2. 字典的键（必须是不可变的）
d = {(1, 2): "point"}

# 3. 保护数据不被修改
```

### 3.2 集合 (Set)

无序、不重复的元素集合

```python
# 创建
s = {1, 2, 3}
s = set([1, 2, 3, 2, 1])  # {1, 2, 3} (自动去重)
empty = set()  # 注意：{} 是空字典，不是空集合

# 常用操作
s.add(4)           # 添加元素
s.remove(2)        # 删除元素（不存在报错）
s.discard(2)       # 删除元素（不存在不报错）
s.pop()            # 随机删除并返回元素
s.clear()          # 清空

# 集合运算
a = {1, 2, 3, 4}
b = {3, 4, 5, 6}

print(a | b)  # {1, 2, 3, 4, 5, 6} (并集)
print(a & b)  # {3, 4} (交集)
print(a - b)  # {1, 2} (差集)
print(a ^ b)  # {1, 2, 5, 6} (对称差)

# 成员检查（非常高效！）
print(3 in a)  # True

# 集合推导式
s = {x**2 for x in range(5)}  # {0, 1, 4, 9, 16}
```

### 3.3 范围 (Range)

Python 特有：惰性序列

```python
# 创建
r = range(5)        # 0, 1, 2, 3, 4
r = range(1, 5)     # 1, 2, 3, 4
r = range(1, 10, 2) # 1, 3, 5, 7, 9

# 使用
for i in range(5):
    print(i)

# 转换为列表
lst = list(range(5))  # [0, 1, 2, 3, 4]

# range 很节省内存，因为它不存储所有元素
```

---

## 4. 函数与控制流差异

### 4.1 函数定义

```javascript
// JavaScript
function add(a, b) {
    return a + b;
}

// 箭头函数
const add = (a, b) => a + b;
```

```python
# Python
def add(a, b):
    return a + b

# lambda 函数（只能有一个表达式）
add = lambda a, b: a + b
```

### 4.2 参数传递

```python
# 默认参数
def greet(name="Guest"):
    print(f"Hello, {name}!")

# 关键字参数（位置可以任意）
def describe_pet(name, animal_type="dog", age=None):
    pass

describe_pet(name="Fido", age=3, animal_type="cat")

# 可变参数
def sum_all(*args):
    return sum(args)

sum_all(1, 2, 3, 4)  # 10

# 关键字可变参数
def print_info(**kwargs):
    for key, value in kwargs.items():
        print(f"{key}: {value}")

print_info(name="Alice", age=30)

# 参数解包
nums = [1, 2, 3]
sum_all(*nums)  # 等价于 sum_all(1, 2, 3)

info = {"name": "Alice", "age": 30}
print_info(**info)  # 等价于 print_info(name="Alice", age=30)
```

### 4.3 三元运算符（重要！顺序完全不同）

```javascript
// JavaScript
const result = condition ? valueIfTrue : valueIfFalse;
```

```python
# Python
result = valueIfTrue if condition else valueIfFalse
```

### 4.4 异常处理

```javascript
// JavaScript
try {
    // 代码
} catch (error) {
    // 处理异常
} finally {
    // 总是执行
}
```

```python
# Python
try:
    # 代码
except ValueError as e:
    # 处理特定异常
except (TypeError, KeyError):
    # 处理多个异常
except Exception as e:
    # 处理所有异常
else:
    # 没有异常时执行
finally:
    # 总是执行
```

### 4.5 上下文管理器（Python 独有！with 语句）

```python
# 自动管理资源
with open("file.txt", "r") as f:
    content = f.read()
# 文件自动关闭，不需要 f.close()

# 多个上下文
with open("file1.txt") as f1, open("file2.txt") as f2:
    pass
```

---

## 5. Python 独有的特性

### 5.1 列表/字典/集合推导式

```python
# 列表推导式
squares = [x**2 for x in range(10)]
evens = [x for x in range(10) if x % 2 == 0]

# 字典推导式
square_dict = {x: x**2 for x in range(5)}

# 集合推导式
unique_squares = {x**2 for x in range(-5, 6)}

# 嵌套推导式
matrix = [[1, 2, 3], [4, 5, 6]]
flattened = [x for row in matrix for x in row]
```

### 5.2 生成器表达式

```python
# 生成器表达式 - 节省内存
gen = (x**2 for x in range(10))  # 注意是圆括号，不是方括号

# 可以迭代
for num in gen:
    print(num)

# 或者转换为列表
lst = list(gen)
```

### 5.3 装饰器（Python 独有！）

```python
# 装饰器 - 修改函数行为
def my_decorator(func):
    def wrapper():
        print("Before function")
        func()
        print("After function")
    return wrapper

@my_decorator
def say_hello():
    print("Hello!")

say_hello()
# 输出:
# Before function
# Hello!
# After function
```

### 5.4 属性访问器（@property）

```python
class Circle:
    def __init__(self, radius):
        self._radius = radius
    
    @property
    def radius(self):
        return self._radius
    
    @radius.setter
    def radius(self, value):
        if value <= 0:
            raise ValueError("Radius must be positive")
        self._radius = value
    
    @property
    def area(self):
        return 3.14159 * self._radius ** 2

c = Circle(5)
print(c.radius)  # 5 (像属性访问，不是方法调用)
print(c.area)    # 78.53975 (只读属性)
c.radius = 10    # 调用 setter
```

### 5.5 多重继承（Python 支持，JS 不支持）

```python
class A:
    def method_a(self):
        pass

class B:
    def method_b(self):
        pass

class C(A, B):  # 同时继承 A 和 B
    pass
```

### 5.6 魔术方法（Magic Methods / Dunder Methods）

```python
class MyClass:
    def __init__(self, value):
        self.value = value
    
    def __str__(self):
        return f"MyClass({self.value})"
    
    def __repr__(self):
        return f"MyClass({self.value})"
    
    def __len__(self):
        return len(self.value)
    
    def __getitem__(self, key):
        return self.value[key]
    
    def __add__(self, other):
        return MyClass(self.value + other.value)

a = MyClass(10)
b = MyClass(20)
print(a + b)  # MyClass(30)
```

---

## 6. 常见陷阱（JS 开发者容易出错的地方）

### 6.1 is vs ==

```python
# 错误！不要用 is 比较值
a = 1000
b = 1000
print(a == b)   # True (值相等)
print(a is b)   # False (不是同一个对象，除非是小整数缓存)

# 正确用法
value = None
if value is None:  # 推荐用 is 比较 None
    pass
```

### 6.2 可变对象作为默认参数

```python
# 错误！默认参数只在函数定义时计算一次
def bad_append(item, lst=[]):
    lst.append(item)
    return lst

print(bad_append(1))  # [1]
print(bad_append(2))  # [1, 2] (问题！)

# 正确做法
def good_append(item, lst=None):
    if lst is None:
        lst = []
    lst.append(item)
    return lst
```

### 6.3 缩进很重要！

```python
# Python 用缩进表示代码块，不是大括号
if condition:
    print("这是 if 块")
    print("这也是 if 块")
print("这不是 if 块")
```

### 6.4 字典键必须是不可变的

```python
# 错误！列表不能作为字典键
d = {[1, 2]: "value"}  # TypeError: unhashable type: 'list'

# 正确！用元组
d = {(1, 2): "value"}
```

### 6.5 整数除法

```python
# Python 3
print(5 / 2)   # 2.5 (浮点除法)
print(5 // 2)  # 2 (整数除法，向下取整)

# JavaScript
console.log(5 / 2);  // 2.5
console.log(Math.floor(5 / 2));  // 2
```

---

## 7. 快速记忆卡片

### 7.1 最容易搞混的方法名

| JS 方法 | Python 方法 |
|---------|------------|
| `push()` | `append()` |
| `unshift()` | `insert(0, ...)` |
| `indexOf()` | `index()` |
| `includes()` | `in` |
| `toUpperCase()` | `upper()` |
| `toLowerCase()` | `lower()` |
| `trim()` | `strip()` |
| `Object.keys()` | `dict.keys()` |
| `Object.values()` | `dict.values()` |
| `Object.entries()` | `dict.items()` |

### 7.2 Python 独有关键字/函数

- `None` (不是 null 或 undefined)
- `True` / `False` (首字母大写)
- `and` / `or` / `not` (不是 &&/||/!)
- `is` / `is not` (身份比较)
- `in` (成员检查，比 includes 更强大)
- `def` (定义函数)
- `lambda` (匿名函数)
- `del` (删除变量/元素)
- `pass` (空操作)
- `elif` (不是 else if)
- `try-except` (不是 try-catch)
- `raise` (不是 throw)
- `with` (上下文管理器)
- `yield` (生成器)
- `global` / `nonlocal` (作用域)
- `len()` (不是 .length)
- `range()` (不是 Array.from)
- `enumerate()` (同时获取索引和值)
- `zip()` (同时遍历多个序列)

### 7.3 Python 特有语法糖

- **f-string**: `f"Hello {name}"`
- **列表推导式**: `[x**2 for x in range(10)]`
- **字典推导式**: `{x: x**2 for x in range(10)}`
- **集合推导式**: `{x**2 for x in range(10)}`
- **解包**: `a, b = [1, 2]` / `func(*args, **kwargs)`
- **切片**: `list[1:5:2]`
- **负索引**: `list[-1]`
- **装饰器**: `@decorator`
- **上下文管理器**: `with open(...) as f:`
- **三元运算符**: `x if condition else y`

---

## 8. 总结

作为 JS 开发者，学习 Python 时重点关注：

1. **方法名差异**：append/push, upper/toUpperCase 等
2. **Python 特有数据结构**：tuple, set, range
3. **Python 特有语法**：推导式、切片、装饰器、上下文管理器
4. **关键字不同**：and/or/not, is/in, None/True/False
5. **重要陷阱**：is vs ==, 默认参数、整数除法

多练习，多对比，很快就能熟练掌握！
