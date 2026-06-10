# JavaScript → Python 空值判断速查表

本文档帮助熟悉 JavaScript 的开发者快速过渡到 Python，重点对比两者在"空值判断"上的写法差异。

---

## 一、核心思路对比

### JavaScript

`if(!xx)` 把以下值当作"空"：
- `null`、`undefined`
- `0`、`NaN`
- `""`（空字符串）
- `false`

**注意：** `[]`（空数组）和 `{}`（空对象）在 JS 中是 **真值**！

### Python

`if not x` 把以下值当作"空"：
- `None`
- `False`
- `0`、`0.0`
- `""`（空字符串）
- `[]`、`()`、`{}`、`set()`（所有空容器）

**注意：** `[]`（空列表）和 `{}`（空字典）在 Python 中是 **假值**！
`NaN` 在 Python 中是 **真值**。

---

## 二、假值真值表对比

| 值 | JavaScript `!x` | Python `not x` | 差异 |
|-----|----------------|---------------|------|
| `null` / `None` | `true` | `True` | ✅ 一致 |
| `undefined` | `true` | — (不存在) | — |
| `0` | `true` | `True` | ✅ 一致 |
| `0.0` | `true` | `True` | ✅ 一致 |
| `NaN` / `math.nan` | `true` | **`False`** | ⚠️ **不同！** |
| `""` / `''` | `true` | `True` | ✅ 一致 |
| `false` / `False` | `true` | `True` | ✅ 一致 |
| `[]` (空数组/列表) | **`false`** | **`True`** | ⚠️ **不同！** |
| `{}` (空对象/字典) | **`false`** | **`True`** | ⚠️ **不同！** |

---

## 三、JS 写法 → Python 写法速查表

| 意图 | JavaScript | Python |
|------|-----------|--------|
| 判断空/假值 | `if (!x) {}` | `if not x:` |
| 判断有值 | `if (x) {}` | `if x:` |
| 严格判断 null/None | `if (x === null)` | `if x is None:` |
| 判断不是 null/None | `if (x !== null)` | `if x is not None:` |
| 判断 null 或 undefined | `if (x == null)` | `if x is None:` (Python 无 undefined) |
| 判断空字符串 | `if (!x)` 或 `if (x === '')` | `if not x:` 或 `if x == ''` |
| 判断空数组/列表 | `if (!arr.length)` | `if not arr:` |
| 判断空对象/字典 | `if (!Object.keys(obj).length)` | `if not obj:` |
| 判断 0 | `if (x === 0)` | `if x == 0:` |
| 判断 NaN | `if (Number.isNaN(x))` | `if math.isnan(x):` |

---

## 四、按场景的 Python 最佳实践

### 1. 判断是否为 None

```python
# ✅ 推荐：身份检查，不可重载，绝对可靠
if x is None:
    print("是 None")

# ✅ 判断不是 None
if x is not None:
    print("不是 None")

# ❌ 不要用 == None（可能被 __eq__ 重载欺骗）
if x == None:   # 不推荐
    pass
```

### 2. 判断字符串是否为空

```python
s = ""

# ✅ 推荐：简洁（但 0、False、None 也会进入）
if not s:
    print("字符串是空的")

# ✅ 更严格：只判断空字符串
if s == "":
    print("字符串是空的")
```

### 3. 判断列表/字典/集合是否为空

```python
# ✅ Python 最地道的写法
my_list = []
if not my_list:       # 等价于 if len(my_list) == 0
    print("列表是空的")

my_dict = {}
if not my_dict:       # 判断空字典
    print("字典是空的")

my_set = set()
if not my_set:        # 判断空集合
    print("集合是空的")

# 🟡 也可以工作，但不够 Pythonic
if len(my_list) == 0:
    pass
```

### 4. 判断是否为"假值"（通用）

```python
# None、False、0、0.0、''、[]、{}、()、set() 都会进入
if not value:
    print("是空的")

# 反过来说，只有"有意义的值"才会进入
if value:
    print("有值")
```

### 5. 区分 None 和空字符串（表单/API 场景）

```python
# 常见于表单、API 请求参数处理
name = request.get("name")   # 可能是 None 或字符串

if name is None:             # 字段没传
    print("请填写名字")
elif name == "":             # 传了但为空字符串
    print("名字不能为空")
else:
    print("OK")
```

### 6. 带默认值取值

```python
# JS: const name = data.name ?? '默认名'
name = data.get("name", "默认名")

# JS: const value = x || 'fallback'
# Python 等价写法
value = x if x else "fallback"
```

---

## 五、从 JS 转到 Python 最容易踩的坑

### 坑 1：空数组 `[]` 在 Python 中是假值

```javascript
// JavaScript
if ([]) { /* 会执行！空数组是真值 */ }
if (!arr.length) { /* JS 需要这样判断空数组 */ }
```

```python
# Python
if []:           # 不会执行！空列表是假值
    pass
if not items:    # ✅ Python 推荐：直接用 not 判断空列表
    print("空的")
```

### 坑 2：NaN 在 Python 中是真值

```javascript
// JavaScript
if (NaN) { /* 不会执行！NaN 是假值 */ }
```

```python
# Python
import math
if math.nan:     # 会执行！NaN 在 Python 中是真值！
    print("注意 NaN 在 Python 中是 True")

# 判断 NaN 需要专门的函数
if math.isnan(x):
    print("是 NaN")
```

### 坑 3：None 的判断必须用 `is`，不能用 `==`

```python
# is 检查的是内存地址（身份），== 检查的是值相等
# == 可以被 __eq__ 方法重载，is 不可以

class FakeNone:
    def __eq__(self, other):
        return other is None

fake = FakeNone()
fake == None    # True ⚠️（被欺骗了）
fake is None    # False ✅（永远可靠）
```

---

## 六、三元运算符对比

| 意图 | JavaScript | Python |
|------|-----------|--------|
| 条件取值 | `const v = x ? x : 'default'` | `v = x if x else 'default'` |
| 空值合并 | `const v = x ?? 'default'` | `v = x if x is not None else 'default'` |
| 或运算取值 | `const v = x || 'default'` | `v = x or 'default'` |
| 与运算取值 | `const v = x && x.name` | `v = x.name if x else None` |

---

## 七、一句话总结

- **JS 判空**：`if(!x)`，但空数组/空对象是真值，需要特殊处理
- **Python 判空**：`if not x:`，空列表/空字典直接就是假值，写起来更简洁
- **只想判断 None**：永远用 `if x is None:`，不要用 `==`
- **想模仿 JS 的 `x == null`**（同时处理 null 和 undefined）：Python 没有 undefined，用 `if x is None:` 即可
