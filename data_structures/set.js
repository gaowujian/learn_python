// JavaScript Set - 集合操作示例
// 对照 Python Set 操作

// ======================================
// 1. 初始化
// ======================================
console.log("--- 1. 初始化 ---");

// 空集合
const emptySet = new Set();
console.log(`空集合:`, emptySet);

// 带初始值（自动去重）
const numbers = new Set([1, 2, 3, 2, 1]);
console.log(`带初始值（自动去重）:`, numbers);

// 从字符串创建
const fromString = new Set("hello");
console.log(`从字符串创建:`, fromString);

// ======================================
// 2. 添加元素
// ======================================
console.log("\n--- 2. 添加元素 ---");

let s = new Set([1, 2, 3]);

// add - 添加单个元素（链式调用）
s.add(4);
console.log(`add后:`, s);

// add 已存在的元素，不会有任何变化
s.add(3);
console.log(`add已存在的元素:`, s);

// 链式调用
s.add(5).add(6).add(7);
console.log(`链式add后:`, s);

// 批量添加（手动循环或扩展）
const toAdd = [8, 9, 10];
toAdd.forEach(x => s.add(x));
console.log(`批量add后:`, s);

// ======================================
// 3. 删除元素
// ======================================
console.log("\n--- 3. 删除元素 ---");

s = new Set([1, 2, 3, 4, 5]);

// delete - 移除指定元素，返回是否成功
const deleted = s.delete(3);
console.log(`delete后:`, s, `删除成功: ${deleted}`);

// delete 不存在的元素
const notDeleted = s.delete(100);
console.log(`delete不存在的元素: ${notDeleted}`);

// clear - 清空
s.clear();
console.log(`clear后:`, s);

// ======================================
// 4. 检查元素
// ======================================
console.log("\n--- 4. 检查元素 ---");

s = new Set([1, 2, 3, 4, 5]);

// has - 检查元素是否存在
console.log(`3在集合中: ${s.has(3)}`);
console.log(`10在集合中: ${s.has(10)}`);

// ======================================
// 5. 集合运算
// ======================================
console.log("\n--- 5. 集合运算 ---");

const set1 = new Set([1, 2, 3, 4]);
const set2 = new Set([3, 4, 5, 6]);

// 并集
const union = new Set([...set1, ...set2]);
console.log(`并集:`, union);

// 交集
const intersection = new Set([...set1].filter(x => set2.has(x)));
console.log(`交集:`, intersection);

// 差集 (set1 - set2)
const difference = new Set([...set1].filter(x => !set2.has(x)));
console.log(`差集(set1-set2):`, difference);

// 对称差集
const symmetric = new Set(
    [...set1].filter(x => !set2.has(x))
    .concat([...set2].filter(x => !set1.has(x)))
);
console.log(`对称差集:`, symmetric);

// ======================================
// 6. 子集/超集
// ======================================
console.log("\n--- 6. 子集/超集 ---");

const a = new Set([1, 2, 3]);
const b = new Set([1, 2, 3, 4, 5]);
const c = new Set([6, 7, 8]);

// 子集检查
const isSubset = [...a].every(x => b.has(x));
console.log(`a是b的子集: ${isSubset}`);

// 超集检查
const isSuperset = [...a].every(x => b.has(x));
console.log(`b是a的超集: ${isSuperset}`);

// 不相交
const isDisjoint = ![...a].some(x => c.has(x));
console.log(`a和c不相交: ${isDisjoint}`);

// ======================================
// 7. 常用属性和方法
// ======================================
console.log("\n--- 7. 常用属性和方法 ---");

s = new Set([1, 2, 3, 4, 5]);
console.log(`集合:`, s);
console.log(`大小: ${s.size}`);

// keys/values/entries (Map兼容)
console.log(`keys:`, [...s.keys()]);
console.log(`values:`, [...s.values()]);
console.log(`entries:`, [...s.entries()]);

// 复制
const copy = new Set(s);
console.log(`复制:`, copy);

// ======================================
// 8. 迭代
// ======================================
console.log("\n--- 8. 迭代 ---");

s = new Set([1, 2, 3]);

// for...of
console.log("for...of:");
for (const item of s) {
    console.log(`  ${item}`);
}

// forEach
console.log("forEach:");
s.forEach(item => console.log(`  ${item}`));

// 扩展为数组
const arr = [...s];
console.log(`转为数组:`, arr);

// ======================================
// 9. 常用转换
// ======================================
console.log("\n--- 9. 常用转换 ---");

// 数组去重
const withDuplicates = [1, 2, 3, 2, 1, 4, 5];
const unique = [...new Set(withDuplicates)];
console.log(`数组去重:`, unique);

// 取两个数组的交集
const arr1 = [1, 2, 3, 4];
const arr2 = [3, 4, 5, 6];
const arrIntersection = [...new Set(arr1)].filter(x => new Set(arr2).has(x));
console.log(`数组交集:`, arrIntersection);

// 取两个数组的并集
const arrUnion = [...new Set([...arr1, ...arr2])];
console.log(`数组并集:`, arrUnion);

// ======================================
// 10. 特殊 Set 类型
// ======================================
console.log("\n--- 10. 特殊 Set 类型 ---");

// WeakSet - 元素必须是对象，对象被垃圾回收时自动删除
const ws = new WeakSet();
const someObj = { id: 1 };
ws.add(someObj);
console.log(`WeakSet有对象: ${ws.has(someObj)}`);
