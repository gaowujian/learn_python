// JavaScript 对应 Python 空容器的实现

console.log("=== 1. 空元组对应 (Empty Tuple Equivalent) ===");
// JavaScript 没有元组，用数组代替（数组是可变的）
const emptyArray = [];
console.log(`空数组: ${emptyArray}`);
console.log(`类型: ${typeof emptyArray}`);
console.log(`长度: ${emptyArray.length}`);
console.log(`是否为假值: ${!emptyArray}`); // ⚠️ 注意：JS 空数组是真值！
console.log();

console.log("=== 2. 空集合对应 (Empty Set Equivalent) ===");
const emptySet = new Set();
console.log(`空集合: ${emptySet}`);
console.log(`类型: ${typeof emptySet}`);
console.log(`长度: ${emptySet.size}`);
console.log(`是否为假值: ${!emptySet}`); // ⚠️ 注意：JS 空 Set 是真值！
console.log();

console.log("=== 3. 空范围对应 (Empty Range Equivalent) ===");
// JavaScript 没有 range，用生成器函数或空数组代替
const emptyRange = []; // 最简单的对应
console.log(`空范围 (空数组): ${emptyRange}`);
console.log(`是否为假值: ${!emptyRange}`); // ⚠️ 还是真值

// 用生成器函数模拟 range
function* range(start, end, step = 1) {
    if (end === undefined) {
        end = start;
        start = 0;
    }
    for (let i = start; i < end; i += step) {
        yield i;
    }
}

const generatorRange = range(0);
console.log(`生成器空范围: ${generatorRange}`);
console.log();

console.log("=== 4. 在条件判断中的行为 ===");
if (emptyArray) {
    console.log("空数组被视为真值 ⚠️"); // JS 中空数组是真值！
} else {
    console.log("空数组被视为假值");
}

if (emptySet) {
    console.log("空 Set 被视为真值 ⚠️"); // JS 中空 Set 是真值！
} else {
    console.log("空 Set 被视为假值");
}

// 正确的空容器判断方式
if (emptyArray.length === 0) {
    console.log("通过 length === 0 判断数组为空");
}
if (emptySet.size === 0) {
    console.log("通过 size === 0 判断 Set 为空");
}
console.log();

console.log("=== 5. 实际应用示例 ===");
// 空数组用作函数默认参数
function processItems(items = []) {
    if (items.length === 0) {
        console.log("没有需要处理的项目");
    } else {
        console.log(`处理 ${items.length} 个项目`);
    }
}

processItems();
processItems([1, 2, 3]);
console.log();

// 空 Set 用于去重
const uniqueChars = new Set();
console.log(`初始空 Set: ${uniqueChars}`);
uniqueChars.add('a');
uniqueChars.add('b');
uniqueChars.add('a');
console.log(`添加元素后: ${uniqueChars}`);
console.log();

// 空生成器模拟空范围
console.log("开始循环...");
for (const i of range(0)) {
    console.log(i); // 不会执行
}
console.log("循环结束");

console.log("\n=== 6. Python vs JavaScript 对比总结 ===");
console.log("Python 空元组/集合/范围: 都是假值");
console.log("JavaScript 空数组/Set: 都是真值，需要用 length/size 判断");
