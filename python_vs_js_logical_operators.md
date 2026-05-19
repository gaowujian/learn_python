# Python 和 JavaScript 逻辑运算符对比

本文对比 Python 与 JavaScript 中常见的逻辑运算符，便于快速查阅与迁移。

## 1. 逻辑运算符对比表

| 功能 | Python | JavaScript | 说明 |
| --- | --- | --- | --- |
| 逻辑与 (AND) | `and` | `&&` | 两者为真才返回真 |
| 逻辑或 (OR) | `or` | `\|\|` | 任一为真即返回真 |
| 逻辑非 (NOT) | `not` | `!` | 取反 |

## 2. 基础逻辑运算

### 2.1 逻辑与 (AND)

Python:

```python
print(True and True)    # True
print(True and False)   # False
print(False and True)   # False
print(False and False)  # False
```

JavaScript:

```javascript
console.log(true && true);    // true
console.log(true && false);   // false
console.log(false && true);   // false
console.log(false && false);  // false
```

### 2.2 逻辑或 (OR)

Python:

```python
print(True or True)     # True
print(True or False)    # True
print(False or True)    # True
print(False or False)   # False
```

JavaScript:

```javascript
console.log(true || true);    // true
console.log(true || false);   // true
console.log(false || true);   // true
console.log(false || false);  // false
```

### 2.3 逻辑非 (NOT)

Python:

```python
print(not True)     # False
print(not False)    # True
```

JavaScript:

```javascript
console.log(!true);    // false
console.log(!false);   // true
```

## 3. 短路求值 (Short-circuit Evaluation)

两种语言都支持短路求值，但**返回值机制有重要差异**。

### 3.1 逻辑与的短路行为

Python 返回**最后一个求值的操作数**：

```python
print(0 and 5)        # 0
print(3 and 5)        # 5
print(None and "a")   # None
print("hello" and 0)  # 0
```

JavaScript 同样返回**最后一个求值的操作数**：

```javascript
console.log(0 && 5);         // 0
console.log(3 && 5);         // 5
console.log(null && "a");    // null
console.log("hello" && 0);   // 0
```

### 3.2 逻辑或的短路行为

Python 返回**第一个真值**：

```python
print(0 or 5)         # 5
print(3 or 5)         # 3
print(None or "a")    # 'a'
print("" or "hello")  # 'hello'
```

JavaScript 返回**第一个真值**：

```javascript
console.log(0 || 5);          // 5
console.log(3 || 5);          // 3
console.log(null || "a");     // 'a'
console.log("" || "hello");   // 'hello'
```

## 4. 真值与假值 (Truthy & Falsy)

### 4.1 空值/假值对照表

| 类型 | Python | JavaScript | 说明 |
| --- | --- | --- | --- |
| 布尔假 | `False` | `false` |  |
| 空值 | `None` | `null` |  |
| 未定义 | 不存在 | `undefined` | JavaScript 特有 |
| 零 | `0`, `0.0`, `0j` | `0`, `-0`, `0n` | JavaScript 有 BigInt 零 |
| 非数字 | 无 | `NaN` | JavaScript 特有 |
| 空字符串 | `""` | `""` |  |
| 空列表/数组 | `[]`（假值） | `[]`（真值） | ⚠️ **重要差异** |
| 空字典/对象 | `{}`（假值） | `{}`（真值） | ⚠️ **重要差异** |
| 空元组 | `()`（假值） | 无 | Python 特有 |
| 空集合 | `set()`（假值） | 无 | Python 特有 |
| 空范围 | `range(0)`（假值） | 无 | Python 特有 |

### 4.2 Python 的假值

以下值在 Python 中被视为 `False`：

```python
False
None
0, 0.0, 0j
"" (空字符串)
[] (空列表)
{} (空字典)
() (空元组)
set() (空集合)
range(0)
```

其他均为真值。

### 4.3 JavaScript 的假值

以下值在 JavaScript 中被视为 `false`：

```javascript
false
null
undefined
0
-0
0n
NaN
"" (空字符串)
```

其他均为真值（包括 `[]` 和 `{}`）！

## 5. 常见差异

### 5.1 运算符拼写不同

这是最直观的差异：

| 逻辑 | Python | JavaScript |
| --- | --- | --- |
| AND | `and` | `&&` |
| OR | `or` | `\|\|` |
| NOT | `not` | `!` |

### 5.2 空值处理

Python:

```python
print(not None)     # True
print(not [])       # True
print(not "")       # True
```

JavaScript:

```javascript
console.log(!null);        // true
console.log(!undefined);   // true
console.log(![]);          // true (!)
console.log(!"");          // true
```

### 5.3 数字 0 的处理

Python:

```python
print(0 and 10)    # 0
print(0 or 10)     # 10
```

JavaScript:

```javascript
console.log(0 && 10);    // 0
console.log(0 || 10);    // 10
```

## 6. 实际应用示例

### 6.1 默认值设置

Python:

```python
name = None
default_name = name or "Guest"
print(default_name)  # Guest
```

JavaScript:

```javascript
let name = null;
let defaultName = name || "Guest";
console.log(defaultName);  // Guest
```

### 6.2 条件链式判断

Python:

```python
age = 25
is_adult = age >= 18 and age < 60
print(is_adult)  # True
```

JavaScript:

```javascript
let age = 25;
let isAdult = age >= 18 && age < 60;
console.log(isAdult);  // true
```

### 6.3 多重条件检查

Python:

```python
x = 5
if x > 0 and x < 10:
    print("x 在 0 到 10 之间")
```

JavaScript:

```javascript
let x = 5;
if (x > 0 && x < 10) {
    console.log("x 在 0 到 10 之间");
}
```

## 7. 常见陷阱

### 7.1 Python 中不要混淆 `&` 和 `and`

```python
# 正确：逻辑与
print(True and False)  # False

# 错误：位与（不是逻辑运算！）
print(True & False)    # 0（虽然结果类似，但语义不同）
```

### 7.2 JavaScript 中不要混淆 `&` 和 `&&`

```javascript
// 正确：逻辑与
console.log(true && false);  // false

// 错误：位与
console.log(true & false);   // 0
```

### 7.3 空数组的判断差异

Python:

```python
if []:
    print("不会执行")  # 空列表是 False
```

JavaScript:

```javascript
if ([]) {
    console.log("会执行！");  // 空数组是 truthy！(!)
}

// 正确判断空数组
if (arr.length === 0) {
    console.log("数组为空");
}
```

### 7.4 Python 特有的空容器：空元组、空集合、空范围

#### 空元组 (Empty Tuple)

Python:

```python
empty_tuple = ()
print(empty_tuple)      # ()
print(len(empty_tuple)) # 0
print(not empty_tuple)  # True (假值)

# 常用作函数默认参数
def process_items(items=()):
    if not items:
        print("没有需要处理的项目")
```

JavaScript 对应：

```javascript
// JavaScript 没有元组，用数组代替
const emptyArray = [];
console.log(emptyArray);      // []
console.log(emptyArray.length); // 0
console.log(!emptyArray);     // false (真值！)

// 需要用 length 判断
function processItems(items = []) {
    if (items.length === 0) {
        console.log("没有需要处理的项目");
    }
}
```

#### 空集合 (Empty Set)

Python:

```python
empty_set = set()
print(empty_set)      # set()
print(len(empty_set)) # 0
print(not empty_set)  # True (假值)

# 用于去重
unique_chars = set()
unique_chars.add('a')
unique_chars.add('a')
print(unique_chars)   # {'a'}
```

JavaScript 对应：

```javascript
const emptySet = new Set();
console.log(emptySet);      # Set {}
console.log(emptySet.size); # 0
console.log(!emptySet);     # false (真值！)

// 需要用 size 判断
const uniqueChars = new Set();
uniqueChars.add('a');
uniqueChars.add('a');
console.log(uniqueChars);   # Set { 'a' }
```

#### 空范围 (Empty Range)

Python:

```python
empty_range = range(0)
print(empty_range)      # range(0, 0)
print(len(empty_range)) # 0
print(not empty_range)  # True (假值)

# 循环不会执行
for i in range(0):
    print(i)  # 不执行
```

JavaScript 对应：

```javascript
// 方法1: 用空数组
const emptyRange = [];
for (const i of emptyRange) {
    console.log(i); // 不执行
}

// 方法2: 用生成器函数模拟 range
function* range(start, end, step = 1) {
    if (end === undefined) {
        end = start;
        start = 0;
    }
    for (let i = start; i < end; i += step) {
        yield i;
    }
}

for (const i of range(0)) {
    console.log(i); // 不执行
}
```

#### Python vs JavaScript 空容器总结表

| 空容器 | Python | JavaScript | 判断方式 |
| --- | --- | --- | --- |
| 空列表/数组 | `[]` 假值 | `[]` 真值 | Python: `if not list` <br> JS: `if (arr.length === 0)` |
| 空字典/对象 | `{}` 假值 | `{}` 真值 | Python: `if not dict` <br> JS: `if (Object.keys(obj).length === 0)` |
| 空元组 | `()` 假值 | 无对应（用数组） | - |
| 空集合 | `set()` 假值 | `new Set()` 真值 | Python: `if not set` <br> JS: `if (set.size === 0)` |
| 空范围 | `range(0)` 假值 | 无对应（用生成器） | - |

## 8. 快速记忆

- **Python 关键字风格**：`and`、`or`、`not`（单词）
- **JavaScript 符号风格**：`&&`、`||`、`!`（符号）

两种语言的短路求值逻辑非常相似，主要差异在于：
1. 运算符的写法
2. 空值和空容器的判断细节
3. JavaScript 有 `undefined`，Python 没有

## 9. 总结

| 特性 | Python | JavaScript |
| --- | --- | --- |
| 逻辑与 | `and` | `&&` |
| 逻辑或 | `or` | `\|\|` |
| 逻辑非 | `not` | `!` |
| 短路求值 | ✅ 支持 | ✅ 支持 |
| 返回操作数 | ✅ 是 | ✅ 是 |
| 假值列表 | `False`、`None`、`0`、`""`、`[]`、`{}`... | `false`、`null`、`undefined`、`0`、`NaN`、`""`... |

掌握这些，就能在两种语言间流畅切换逻辑运算了！
