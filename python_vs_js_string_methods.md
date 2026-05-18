# Python 和 JavaScript 字符串方法对比

本文对比 Python 与 JavaScript 中常见的字符串操作，便于快速查阅与迁移。

## 1. 字符串特性

| 项目 | Python | JavaScript |
| --- | --- | --- |
| 是否可变 | 不可变 | 不可变 |
| 常用引号 | `'`、`"`、`'''`、`"""` | `'`、`"`、`` ` `` |
| 模板字符串 | `f"Hello {name}"` | `` `Hello ${name}` `` |
| 多行字符串 | `'''text'''` / `"""text"""` | `` `text` `` |

## 2. 常见方法对比

| 功能 | Python | JavaScript | 示例说明 |
| --- | --- | --- | --- |
| 长度 | `len(s)` | `s.length` | Python 用函数；JS 用属性 |
| 转大写 | `s.upper()` | `s.toUpperCase()` | 都返回新字符串 |
| 转小写 | `s.lower()` | `s.toLowerCase()` | 用法相近 |
| 去首尾空格 | `s.strip()` | `s.trim()` | Python 还支持 `lstrip()`、`rstrip()` |
| 替换 | `s.replace(old, new)` | `s.replace(old, new)` | JS 默认只替换第一个匹配项（字符串参数时） |
| 全部替换 | `s.replace(old, new)` | `s.replaceAll(old, new)` | Python 默认全替换；JS 需 `replaceAll()` 或正则 `/g` |
| 查找位置 | `s.find(sub)` | `s.indexOf(sub)` | Python 找不到返回 `-1`；JS `indexOf` 也返回 `-1` |
| 严格查找 | `s.index(sub)` | `s.indexOf(sub)` / `s.index()` 无 | Python 找不到会报错 |
| 是否包含 | `sub in s` | `s.includes(sub)` | Python 常用 `in` |
| 是否以...开头 | `s.startswith(prefix)` | `s.startsWith(prefix)` | 方法名非常接近 |
| 是否以...结尾 | `s.endswith(suffix)` | `s.endsWith(suffix)` | 方法名非常接近 |
| 分割 | `s.split(',')` | `s.split(',')` | 用法基本一致 |
| 拼接数组 | `','.join(arr)` | `arr.join(',')` | 调用对象不同 |
| 截取 | `s[start:end]` | `s.slice(start, end)` | Python 常用切片 |
| 截取单字符 | `s[i]` | `s[i]` | 都可按索引取字符 |
| 反转 | `s[::-1]` | `s.split('').reverse().join('')` | Python 更简洁 |
| 计数 | `s.count('a')` | 无直接等价 | JS 常用正则或循环 |
| 填充 | `s.zfill(5)` / `s.rjust()` | `s.padStart()` / `s.padEnd()` | 语义略有差异 |

## 3. 代码示例对比

### 3.1 大小写转换

```python
s = "Hello World"
print(s.upper())   # HELLO WORLD
print(s.lower())   # hello world
```

```javascript
const s = "Hello World";
console.log(s.toUpperCase()); // HELLO WORLD
console.log(s.toLowerCase()); // hello world
```

### 3.2 去空格

```python
s = "  hello  "
print(s.strip())
```

```javascript
const s = "  hello  ";
console.log(s.trim());
```

### 3.3 替换

```python
s = "a-b-c-b"
print(s.replace("b", "x"))  # a-x-c-x
```

```javascript
const s = "a-b-c-b";
console.log(s.replace("b", "x"));    // a-x-c-b
console.log(s.replaceAll("b", "x")); // a-x-c-x
```

### 3.4 查找与包含

```python
s = "javascript"
print(s.find("script"))       # 4
print("script" in s)          # True
print(s.startswith("java"))   # True
```

```javascript
const s = "javascript";
console.log(s.indexOf("script"));   // 4
console.log(s.includes("script"));  // true
console.log(s.startsWith("java"));  // true
```

### 3.5 分割与拼接

```python
s = "a,b,c"
arr = s.split(",")
print(arr)                # ['a', 'b', 'c']
print("-".join(arr))      # a-b-c
```

```javascript
const s = "a,b,c";
const arr = s.split(",");
console.log(arr);           // ['a', 'b', 'c']
console.log(arr.join("-")); // a-b-c
```

### 3.6 截取

```python
s = "abcdef"
print(s[1:4])   # bcd
print(s[-3:])   # def
```

```javascript
const s = "abcdef";
console.log(s.slice(1, 4)); // bcd
console.log(s.slice(-3));   // def
```

## 4. 重要差异

### 4.1 Python 的 `replace` 默认全部替换

Python:

```python
"aaa".replace("a", "b")
# 结果: 'bbb'
```

JavaScript:

```javascript
"aaa".replace("a", "b")
// 结果: 'baa'
```

### 4.2 Python 更强调切片

Python 中很多字符串处理都可以通过切片完成：

```python
s = "abcdef"
print(s[:3])
print(s[::2])
print(s[::-1])
```

JavaScript 没有完全等价的切片语法，一般使用 `slice()`。

### 4.3 拼接方式不同

- Python：`"-".join(list)`
- JavaScript：`list.join("-")`

这是两种语言中非常容易写反的地方。

### 4.4 Python 的查找方式更丰富

- `find()`：找不到返回 `-1`
- `index()`：找不到直接报错
- `in`：判断是否包含

JavaScript 通常使用：

- `indexOf()`
- `includes()`

## 5. 快速记忆

可以这样记：

- **Python 更像“工具型语言”**：切片、`join`、`in` 很常用。
- **JavaScript 更像“对象方法型语言”**：大量通过字符串实例方法处理，例如 `trim()`、`includes()`、`slice()`。

## 6. 总结

如果你已经会 Python，再看 JavaScript 字符串：

1. 大多数基础能力都有对应方法。
2. 最大差异在于：**切片、replace 行为、join 调用位置**。
3. Python 写法往往更简洁；JavaScript 在前端场景里更常结合正则一起使用。

如果你已经会 JavaScript，再看 Python 字符串：

1. 优先记住 `strip()`、`startswith()`、`endswith()`、`replace()`、`split()`。
2. 重点掌握切片 `s[a:b:c]`。
3. 记住拼接是 `sep.join(list)`，不是 `list.join(sep)`。
