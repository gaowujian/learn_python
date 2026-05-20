// JavaScript Tuple 类似实现
// JavaScript 没有原生的元组类型，通常用数组或对象来模拟

// ======================================
// 1. 使用数组模拟元组
// ======================================
console.log("--- 1. 使用数组模拟元组 ---");

// 空元组
const emptyTuple = [];
console.log(`空元组:`, emptyTuple);

// 带初始值
const t = [1, 2, 3];
console.log(`带初始值:`, t);

// 单个元素
const singleElement = [1];
console.log(`单个元素:`, singleElement);

// ======================================
// 2. 访问元素
// ======================================
console.log("\n--- 2. 访问元素 ---");

const arr = [10, 20, 30, 40, 50];

// 正索引
console.log(`第一个元素: ${arr[0]}`);
console.log(`第二个元素: ${arr[1]}`);

// 负索引（需要手动计算）
console.log(`最后一个元素: ${arr[arr.length - 1]}`);
console.log(`倒数第二个: ${arr[arr.length - 2]}`);

// 切片
console.log(`前两个:`, arr.slice(0, 2));
console.log(`从第二个开始:`, arr.slice(1));
console.log(`每两个取一个:`, arr.filter((_, i) => i % 2 === 0));
console.log(`反转:`, [...arr].reverse());

// ======================================
// 3. 使用 Object.freeze 创建不可变数组
// ======================================
console.log("\n--- 3. 使用 Object.freeze 创建不可变数组 ---");

const frozen = Object.freeze([1, 2, 3]);
console.log(`冻结数组:`, frozen);

// 不能修改
// frozen[0] = 100;  // 严格模式下会报错，非严格模式下静默失败
console.log(`尝试修改后:`, frozen);

// 但数组中的对象仍然可以修改
const withMutable = Object.freeze([{ x: 1 }, { x: 2 }]);
console.log(`包含可变对象:`, withMutable);
withMutable[0].x = 100;
console.log(`修改内部对象:`, withMutable);  // 可以修改

// ======================================
// 4. 模拟元组操作
// ======================================
console.log("\n--- 4. 模拟元组操作 ---");

// 拼接
const t1 = [1, 2, 3];
const t2 = [4, 5, 6];
const concat = [...t1, ...t2];
console.log(`拼接:`, concat);

// 重复
const repeated = Array(3).fill([1, 2]).flat();
console.log(`重复:`, repeated);

// 解包
const [a, b, c] = [1, 2, 3];
console.log(`解包: a=${a}, b=${b}, c=${c}`);

// 交换变量
let x = 10, y = 20;
console.log(`交换前: x=${x}, y=${y}`);
[x, y] = [y, x];
console.log(`交换后: x=${x}, y=${y}`);

// 扩展解包
const t4 = [1, 2, 3, 4, 5];
const [first, ...rest] = t4;
const last = t4[t4.length - 1];
console.log(`first=${first}, rest=`, rest, `last=${last}`);

// ======================================
// 5. 使用对象作为元组（更语义化）
// ======================================
console.log("\n--- 5. 使用对象作为元组 ---");

// 坐标点
const point = { x: 10, y: 20 };
console.log(`坐标点:`, point);

// 解包
const { x: px, y: py } = point;
console.log(`解包坐标: x=${px}, y=${py}`);

// 日期
const date = { year: 2024, month: 5, day: 20 };
console.log(`日期:`, date);

// RGB颜色
const color = { r: 255, g: 0, b: 0 };
console.log(`颜色:`, color);

// ======================================
// 6. TypeScript 中的元组（如果使用 TypeScript）
// ======================================
console.log("\n--- 6. TypeScript 中的元组 ---");
console.log("TypeScript 有原生的元组类型:");
console.log("const t: [number, string] = [1, 'hello'];");
console.log("TypeScript 元组有固定长度和类型的支持");

// ======================================
// 7. 常用场景
// ======================================
console.log("\n--- 7. 常用场景 ---");

// 1. 函数返回多个值（使用数组）
function getCoordinates() {
    return [100, 200];
}
const [cx, cy] = getCoordinates();
console.log(`函数返回多个值: x=${cx}, y=${cy}`);

// 2. 使用对象作为返回值（更清晰）
function getPosition() {
    return { lat: 40.7128, lng: -74.0060 };
}
const { lat, lng } = getPosition();
console.log(`函数返回对象: lat=${lat}, lng=${lng}`);

// 3. 同时遍历多个序列
const names = ["Alice", "Bob", "Charlie"];
const ages = [25, 30, 35];
console.log("\n同时遍历两个序列:");
for (let i = 0; i < names.length; i++) {
    console.log(`  ${names[i]} is ${ages[i]} years old`);
}

// 使用 zip（需要自己实现）
function zip(arr1, arr2) {
    const result = [];
    const length = Math.min(arr1.length, arr2.length);
    for (let i = 0; i < length; i++) {
        result.push([arr1[i], arr2[i]]);
    }
    return result;
}
console.log("\n使用自定义 zip:");
zip(names, ages).forEach(([name, age]) => {
    console.log(`  ${name} is ${age} years old`);
});

// ======================================
// 8. 真正的不可变元组（使用 Object.freeze）
// ======================================
console.log("\n--- 8. 真正的不可变元组 ---");

const config = Object.freeze(["host", "port", "username"]);
console.log(`配置:`, config);

// 深度冻结
function deepFreeze(obj) {
    const propNames = Object.getOwnPropertyNames(obj);
    propNames.forEach(name => {
        const prop = obj[name];
        if (typeof prop === "object" && prop !== null) {
            deepFreeze(prop);
        }
    });
    return Object.freeze(obj);
}

const deepConfig = deepFreeze([{ db: "name" }, "port"]);
console.log(`深度冻结:`, deepConfig);

// ======================================
// 9. 数组 vs 模拟元组
// ======================================
console.log("\n--- 9. 数组 vs 模拟元组 ---");

// JavaScript 中没有原生元组，通常:
// - 使用数组表示固定长度的有序数据
// - 使用 Object.freeze 让数组不可变
// - 使用对象表示有命名字段的数据

const arrayTuple = [1, "hello", true];  // 位置重要
const objectTuple = { id: 1, name: "hello", active: true };  // 字段名重要

console.log(`数组元组:`, arrayTuple);
console.log(`对象元组:`, objectTuple);
