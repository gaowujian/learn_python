# Python vs JavaScript 数据结构对照

这个目录包含了 Python 和 JavaScript 中常见数据结构的对照实现和示例。

## 文件列表

### 通用数据结构

| Python | JavaScript | 说明 |
|--------|------------|------|
| [list_array.py](./list_array.py) | [list_array.js](./list_array.js) | 列表 / 数组 |
| [dict_map.py](./dict_map.py) | [dict_map.js](./dict_map.js) | 字典 / Map (对象) |
| [set.py](./set.py) | [set.js](./set.js) | 集合 / Set |

### 语言特有数据结构

| Python | JavaScript | 说明 |
|--------|------------|------|
| [tuple.py](./tuple.py) | [tuple.js](./tuple.js) | 元组 (Python 特有，JS 用数组/对象模拟) |

## 快速对照

### 数据结构对应关系

```
Python          JavaScript
------          ----------
list      <---> Array
dict      <---> Map / Object
set       <---> Set
tuple     <---> 数组 (使用 Object.freeze)
```

### 常见操作对照

#### 1. 列表/数组 (List/Array)

| 操作 | Python | JavaScript |
|------|--------|------------|
| 创建空 | `[]` | `[]` |
| 从索引访问 | `lst[0]` | `arr[0]` |
| 从末尾访问 | `lst[-1]` | `arr[arr.length - 1]` |
| 切片 | `lst[1:3]` | `arr.slice(1, 3)` |
| 添加元素 | `lst.append(x)` | `arr.push(x)` |
| 插入元素 | `lst.insert(i, x)` | `arr.splice(i, 0, x)` |
| 删除元素 | `del lst[i]` | `arr.splice(i, 1)` |
| 移除元素 | `lst.remove(x)` | `arr = arr.filter(a => a !== x)` |
| 弹出最后 | `lst.pop()` | `arr.pop()` |
| 弹出指定 | `lst.pop(i)` | `arr.splice(i, 1)[0]` |
| 查找索引 | `lst.index(x)` | `arr.indexOf(x)` |
| 统计次数 | `lst.count(x)` | `arr.reduce((c, a) => a === x ? c + 1 : c, 0)` |
| 反转 | `lst.reverse()` | `arr.reverse()` |
| 排序 | `lst.sort()` | `arr.sort((a, b) => a - b)` |
| 长度 | `len(lst)` | `arr.length` |
| 列表推导 | `[x*2 for x in lst]` | `arr.map(x => x * 2)` |
| 过滤 | `[x for x in lst if x > 0]` | `arr.filter(x => x > 0)` |

#### 2. 字典/映射 (Dict/Map)

| 操作 | Python (dict) | JavaScript (Map) | JavaScript (Object) |
|------|---------------|------------------|-------------------|
| 创建空 | `{}` | `new Map()` | `{}` |
| 访问 | `d[key]` | `map.get(key)` | `obj[key]` |
| 安全访问 | `d.get(key, default)` | `map.get(key) ?? default` | `obj[key] ?? default` |
| 添加/修改 | `d[key] = value` | `map.set(key, value)` | `obj[key] = value` |
| 删除 | `del d[key]` | `map.delete(key)` | `delete obj[key]` |
| 检查键 | `key in d` | `map.has(key)` | `key in obj` |
| 获取键 | `d.keys()` | `map.keys()` | `Object.keys(obj)` |
| 获取值 | `d.values()` | `map.values()` | `Object.values(obj)` |
| 获取键值对 | `d.items()` | `map.entries()` | `Object.entries(obj)` |
| 长度 | `len(d)` | `map.size` | `Object.keys(obj).length` |

#### 3. 集合 (Set)

| 操作 | Python | JavaScript |
|------|--------|------------|
| 创建空 | `set()` | `new Set()` |
| 从列表创建 | `set([1, 2, 3])` | `new Set([1, 2, 3])` |
| 添加元素 | `s.add(x)` | `s.add(x)` |
| 删除元素 | `s.remove(x)` | `s.delete(x)` |
| 包含检查 | `x in s` | `s.has(x)` |
| 长度 | `len(s)` | `s.size` |
| 并集 | `a \| b` | `new Set([...a, ...b])` |
| 交集 | `a & b` | `new Set([...a].filter(x => b.has(x)))` |
| 差集 | `a - b` | `new Set([...a].filter(x => !b.has(x)))` |

#### 4. 元组 (Tuple)

| 操作 | Python | JavaScript |
|------|--------|------------|
| 创建 | `t = (1, 2, 3)` | `t = [1, 2, 3]` 或 `Object.freeze([1, 2, 3])` |
| 解包 | `a, b, c = t` | `const [a, b, c] = t` |
| 交换 | `x, y = y, x` | `[x, y] = [y, x]` |
| 不可变 | 原生支持 | 使用 `Object.freeze()` |

## 运行示例

### 运行 Python 示例

```bash
python data_structures/list_array.py
python data_structures/dict_map.py
python data_structures/set.py
python data_structures/tuple.py
```

### 运行 JavaScript 示例

```bash
node data_structures/list_array.js
node data_structures/dict_map.js
node data_structures/set.js
node data_structures/tuple.js
```

## 相关文档

- [值类型与比较操作符](../python_vs_js_types_and_comparison.md)
- [逻辑运算符](../python_vs_js_logical_operators.md)
- [字符串方法](../python_vs_js_string_methods.md)
