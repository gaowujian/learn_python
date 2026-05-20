// JavaScript Map/Object - 映射操作示例
// 对照 Python Dictionary 操作

// ======================================
// 1. 初始化
// ======================================
console.log("--- 1. 初始化 ---");

// 空 Map
const emptyMap = new Map();
console.log(`空 Map: ${emptyMap}`);

// 带初始值
const person = new Map([["name", "Alice"], ["age", 30], ["city", "New York"]]);
console.log(`带初始值的 Map:`, person);

// 从对象创建 Map
const obj = { name: "Bob", age: 25 };
const fromObject = new Map(Object.entries(obj));
console.log(`从对象创建:`, fromObject);

// 也可以用普通对象（Object）
const personObj = { name: "Alice", age: 30, city: "New York" };
console.log(`普通对象:`, personObj);

// ======================================
// 2. 访问元素
// ======================================
console.log("\n--- 2. 访问元素 ---");

// Map 方式
const personMap = new Map([["name", "Alice"], ["age", 30]]);
console.log(`name (get): ${personMap.get("name")}`);
console.log(`age (get): ${personMap.get("age")}`);

// Object 方式
const personObj2 = { name: "Alice", age: 30 };
console.log(`name (点): ${personObj2.name}`);
console.log(`age (括号): ${personObj2["age"]}`);

// 安全访问（键不存在时不会报错）
console.log(`gender (get): ${personMap.get("gender") ?? "unknown"}`);
console.log(`gender (可选链): ${personObj2.gender ?? "unknown"}`);

// ======================================
// 3. 添加/修改元素
// ======================================
console.log("\n--- 3. 添加/修改元素 ---");

// Map 方式
let pMap = new Map([["name", "Alice"]]);
pMap.set("age", 30);
console.log(`Map添加age后:`, pMap);
pMap.set("age", 31);  // 修改
console.log(`Map修改age后:`, pMap);

// 批量设置（链式调用）
pMap.set("city", "New York").set("email", "alice@example.com");
console.log(`Map批量后:`, pMap);

// Object 方式
let pObj = { name: "Alice" };
pObj.age = 30;
console.log(`Object添加age后:`, pObj);
pObj.age = 31;
console.log(`Object修改age后:`, pObj);

// Object 批量添加
pObj = { ...pObj, city: "New York", email: "alice@example.com" };
console.log(`Object批量后:`, pObj);

// ======================================
// 4. 删除元素
// ======================================
console.log("\n--- 4. 删除元素 ---");

// Map 方式
pMap = new Map([["name", "Alice"], ["age", 30], ["city", "New York"]]);
const hadAge = pMap.delete("age");
console.log(`Map删除age后:`, pMap, `删除成功: ${hadAge}`);

// Map 删除不存在的键
const hadUnknown = pMap.delete("unknown");
console.log(`删除不存在的键: ${hadUnknown}`);

// Map clear
pMap.clear();
console.log(`Map clear后:`, pMap);

// Object 方式
pObj = { name: "Alice", age: 30, city: "New York" };
delete pObj.age;
console.log(`Object删除age后:`, pObj);

// Object 清空
pObj = { name: "Alice", age: 30 };
Object.keys(pObj).forEach(key => delete pObj[key]);
console.log(`Object清空后:`, pObj);

// ======================================
// 5. 检查键
// ======================================
console.log("\n--- 5. 检查键 ---");

// Map 方式
pMap = new Map([["name", "Alice"], ["age", 30]]);
console.log(`'name'在Map中: ${pMap.has("name")}`);
console.log(`'gender'在Map中: ${pMap.has("gender")}`);

// Object 方式
pObj = { name: "Alice", age: 30 };
console.log(`'name'在Object中: ${"name" in pObj}`);
console.log(`'gender'在Object中: ${"gender" in pObj}`);
console.log(`hasOwnProperty: ${pObj.hasOwnProperty("name")}`);

// ======================================
// 6. 键、值、键值对
// ======================================
console.log("\n--- 6. 键、值、键值对 ---");

// Map 方式
pMap = new Map([["name", "Alice"], ["age", 30], ["city", "New York"]]);

// keys() - 键迭代器
console.log(`Map键:`, Array.from(pMap.keys()));

// values() - 值迭代器
console.log(`Map值:`, Array.from(pMap.values()));

// entries() - 键值对迭代器
console.log(`Map键值对:`, Array.from(pMap.entries()));

// 遍历
console.log("\nMap遍历:");
for (const [key, value] of pMap) {
    console.log(`  ${key}: ${value}`);
}

// Object 方式
pObj = { name: "Alice", age: 30, city: "New York" };

console.log(`Object键:`, Object.keys(pObj));
console.log(`Object值:`, Object.values(pObj));
console.log(`Object键值对:`, Object.entries(pObj));

console.log("\nObject遍历:");
for (const [key, value] of Object.entries(pObj)) {
    console.log(`  ${key}: ${value}`);
}

// ======================================
// 7. 常用属性和方法
// ======================================
console.log("\n--- 7. 常用属性和方法 ---");

console.log(`Map大小: ${pMap.size}`);
console.log(`Object键数: ${Object.keys(pObj).length}`);

// ======================================
// 8. 复制
// ======================================
console.log("\n--- 8. 复制 ---");

// Map 方式
const originalMap = new Map([["a", 1], ["b", [2, 3]]]);

// 浅拷贝
const copyMap1 = new Map(originalMap);
console.log(`原Map:`, originalMap);
console.log(`copyMap1:`, copyMap1);

// 修改嵌套对象会影响浅拷贝
originalMap.get("b")[0] = 200;
console.log(`修改原嵌套后:`, originalMap);
console.log(`copyMap1也变了:`, copyMap1);

// 深拷贝
let newOriginal = new Map([["a", 1], ["b", [2, 3]]]);
const deepCopyMap = new Map(JSON.parse(JSON.stringify(Array.from(newOriginal))));
newOriginal.get("b")[0] = 200;
console.log(`深拷贝不受影响:`, deepCopyMap);

// Object 方式
const originalObj = { a: 1, b: [2, 3] };

// 浅拷贝
const copyObj1 = { ...originalObj };
const copyObj2 = Object.assign({}, originalObj);
console.log(`原Object:`, originalObj);
console.log(`copyObj1:`, copyObj1);

originalObj.b[0] = 200;
console.log(`修改原嵌套后:`, originalObj);
console.log(`copyObj1也变了:`, copyObj1);

// 深拷贝
newOriginal = { a: 1, b: [2, 3] };
const deepCopyObj = structuredClone(newOriginal);
newOriginal.b[0] = 200;
console.log(`structuredClone不受影响:`, deepCopyObj);

// ======================================
// 9. 合并
// ======================================
console.log("\n--- 9. 合并 ---");

// Map 方式
const map1 = new Map([["a", 1], ["b", 2]]);
const map2 = new Map([["c", 3], ["d", 4]]);

const mergedMap = new Map([...map1, ...map2]);
console.log(`Map合并:`, mergedMap);

// 有冲突时，后面的覆盖前面的
const map3 = new Map([["a", 100], ["c", 3]]);
const mergedMap2 = new Map([...map1, ...map3]);
console.log(`冲突时后面覆盖:`, mergedMap2);

// Object 方式
const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };

const mergedObj = { ...obj1, ...obj2 };
console.log(`Object合并:`, mergedObj);

const obj3 = { a: 100, c: 3 };
const mergedObj2 = { ...obj1, ...obj3 };
console.log(`Object冲突时后面覆盖:`, mergedObj2);

// ======================================
// 10. Map vs Object 对比
// ======================================
console.log("\n--- 10. Map vs Object 对比 ---");

// Map 的键可以是任意类型
const mixedMap = new Map([
    [1, "number"],
    ["key", "string"],
    [true, "boolean"],
    [{ a: 1 }, "object"],
    [() => {}, "function"]
]);
console.log(`Map支持任意类型键:`, mixedMap);

// Object 的键会被转换为字符串
const mixedObj = {
    1: "number",
    key: "string",
    true: "boolean"
};
console.log(`Object键被转换为字符串:`, mixedObj);
console.log(`Object键类型:`, Object.keys(mixedObj).map(k => typeof k));

// 迭代顺序
// Map: 按插入顺序
// Object: ES6+ 按创建顺序（字符串按插入顺序，数字按升序）

// ======================================
// 11. 常用对象操作
// ======================================
console.log("\n--- 11. 常用对象操作 ---");

// Object 解构
const { name, age } = { name: "Alice", age: 30, city: "NY" };
console.log(`解构: name=${name}, age=${age}`);

// Object 可选链和空值合并
const user = { profile: { name: "Bob" } };
console.log(`可选链: ${user?.profile?.name}`);
console.log(`空值合并: ${user?.profile?.age ?? 18}`);

// Object.freeze - 冻结（浅冻结）
const frozen = Object.freeze({ a: 1 });
// frozen.a = 2; // 严格模式下会报错
console.log(`冻结对象:`, frozen);

// Object.seal - 密封
const sealed = Object.seal({ a: 1 });
sealed.a = 2;  // 可以修改已有属性
// delete sealed.a; // 不能删除
console.log(`密封对象:`, sealed);

// ======================================
// 12. 特殊 Map 类型
// ======================================
console.log("\n--- 12. 特殊 Map 类型 ---");

// WeakMap - 键必须是对象，键被垃圾回收时自动删除
const wm = new WeakMap();
const someObj = { id: 1 };
wm.set(someObj, "data");
console.log(`WeakMap值: ${wm.get(someObj)}`);
