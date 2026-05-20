// JavaScript Array - 数组操作示例
// 对照 Python List 操作

// ======================================
// 1. 初始化
// ======================================
console.log("--- 1. 初始化 ---");

// 空数组
const emptyArray = [];
console.log(`空数组: ${emptyArray}`);

// 带初始值
const numbers = [1, 2, 3, 4, 5];
console.log(`带初始值: ${numbers}`);

// 使用 Array() 构造函数
const fromArray = new Array(1, 2, 3);
const fromLength = new Array(5); // 长度为5的数组，元素为 undefined
console.log(`从构造函数创建: ${fromArray}`);

// 使用 Array.from()
const fromIterable = Array.from({ length: 5 }, (_, i) => i);
console.log(`Array.from: ${fromIterable}`);

// 数组字面量（类似 Python 列表推导式）
const squares = Array.from({ length: 5 }, (_, x) => x ** 2);
console.log(`平方数组: ${squares}`);

// ======================================
// 2. 访问元素
// ======================================
console.log("\n--- 2. 访问元素 ---");

const fruits = ["apple", "banana", "cherry"];

// 正索引
console.log(`第一个元素: ${fruits[0]}`);
console.log(`第二个元素: ${fruits[1]}`);

// 负索引（JS 不支持原生负索引，需用 length）
console.log(`最后一个元素: ${fruits[fruits.length - 1]}`);
console.log(`倒数第二个: ${fruits[fruits.length - 2]}`);

// 切片（使用 slice，注意不修改原数组）
console.log(`前两个: ${fruits.slice(0, 2)}`);
console.log(`从第二个开始: ${fruits.slice(1)}`);
console.log(`每两个取一个: ${fruits.filter((_, i) => i % 2 === 0)}`);
console.log(`反转: ${[...fruits].reverse()}`); // 反转副本

// ======================================
// 3. 修改元素
// ======================================
console.log("\n--- 3. 修改元素 ---");

let nums = [1, 2, 3];
console.log(`修改前: ${nums}`);
nums[1] = 200;
console.log(`修改后: ${nums}`);

// 多个元素修改（使用 splice）
nums = [1, 2, 3, 4, 5];
nums.splice(1, 2, 200, 300); // 从索引1开始，删除2个，插入200和300
console.log(`splice修改后: ${nums}`);

// ======================================
// 4. 添加元素
// ======================================
console.log("\n--- 4. 添加元素 ---");

// push - 末尾添加单个元素（类似 append）
let lst = [1, 2, 3];
lst.push(4);
console.log(`push后: ${lst}`);

// push多个元素或 concat - 添加多个元素
lst = [1, 2, 3];
lst.push(4, 5, 6);
console.log(`push多个后: ${lst}`);

lst = [1, 2, 3];
lst = lst.concat([4, 5, 6]);
console.log(`concat后: ${lst}`);

// unshift - 开头添加
lst = [1, 2, 3];
lst.unshift(0);
console.log(`unshift后: ${lst}`);

// splice - 指定位置插入
lst = [1, 2, 3];
lst.splice(1, 0, 100); // 从索引1开始，删除0个，插入100
console.log(`splice插入后: ${lst}`);

// 扩展运算符
const lst1 = [1, 2];
const lst2 = [3, 4];
console.log(`扩展运算符: ${[...lst1, ...lst2]}`);

// ======================================
// 5. 删除元素
// ======================================
console.log("\n--- 5. 删除元素 ---");

// filter - 按值删除（创建新数组）
lst = [1, 2, 3, 2, 1];
lst = lst.filter((x) => x !== 2);
console.log(`filter删除2后: ${lst}`);

// pop - 删除最后一个元素（返回删除的元素）

lst = [1, 2, 3];
const popped = lst.pop();
console.log(`pop后: ${lst}, 删除了: ${popped}`);

// shift - 删除第一个元素
lst = [1, 2, 3];
const shifted = lst.shift();
console.log(`shift后: ${lst}, 删除了: ${shifted}`);

// splice - 按索引删除
lst = [1, 2, 3];
lst.splice(1, 1);  // 从索引1开始，删除1个
console.log(`splice删除后: ${lst}`);

// delete - 删除但保留空位（不推荐！）
lst = [1, 2, 3];
delete lst[1];
console.log(`delete后: ${lst}, 有漏洞`);  // [1, <1 empty item>, 3]

// length - 清空
lst = [1, 2, 3];
lst.length = 0;
console.log(`清空后: ${lst}`);

// ======================================
// 6. 查找和统计
// ======================================
console.log("\n--- 6. 查找和统计 ---");

lst = [1, 2, 3, 2, 1, 2];

// indexOf - 查找元素索引
console.log(`2的索引: ${lst.indexOf(2)}`);

// lastIndexOf - 查找最后一个索引
console.log(`2的最后索引: ${lst.lastIndexOf(2)}`);

// includes - 检查是否存在
console.log(`3是否在数组中: ${lst.includes(3)}`);
console.log(`100是否在数组中: ${lst.includes(100)}`);

// find - 查找第一个符合条件的元素
console.log(`找到大于2的元素: ${lst.find(x => x > 2)}`);

// findIndex - 查找第一个符合条件的索引
console.log(`大于2的索引: ${lst.findIndex(x => x > 2)}`);

// 统计 - 用 reduce
const count = lst.reduce((acc, val) => val === 2 ? acc + 1 : acc, 0);
console.log(`2出现的次数: ${count}`);

// ======================================
// 7. 排序和反转
// ======================================
console.log("\n--- 7. 排序和反转 ---");

// sort - 原地排序（注意默认是字符串排序！）
lst = [3, 1, 4, 1, 5, 9, 2, 6];
console.log(`排序前: ${lst}`);
lst.sort((a, b) => a - b);  // 数字排序需要比较函数
console.log(`排序后: ${lst}`);

// sort - 降序
lst = [3, 1, 4, 1, 5, 9, 2, 6];
lst.sort((a, b) => b - a);
console.log(`降序排序: ${lst}`);

// 不修改原数组的排序
lst = [3, 1, 4, 1, 5];
const newLst = [...lst].sort((a, b) => a - b);
console.log(`原数组: ${lst}, 排序后的新数组: ${newLst}`);

// reverse - 原地反转
lst = [1, 2, 3];
lst.reverse();
console.log(`反转后: ${lst}`);

// 不修改原数组的反转
lst = [1, 2, 3];
const reversed = [...lst].reverse();
console.log(`反转副本: ${reversed}`);

// ======================================
// 8. 常用属性和函数
// ======================================
console.log("\n--- 8. 常用属性和函数 ---");

lst = [1, 2, 3, 4, 5];
console.log(`数组: ${lst}`);
console.log(`长度: ${lst.length}`);
console.log(`最小值: ${Math.min(...lst)}`);
console.log(`最大值: ${Math.max(...lst)}`);
console.log(`总和: ${lst.reduce((acc, val) => acc + val, 0)}`);

// ======================================
// 9. 复制
// ======================================
console.log("\n--- 9. 复制 ---");

const original = [1, 2, [3, 4]];

// 浅拷贝
const copy1 = [...original];          // 展开运算符
const copy2 = original.slice();       // slice
const copy3 = Array.from(original);   // Array.from

console.log(`原数组: ${original}`);
console.log(`copy1: ${copy1}`);

// 修改嵌套对象会影响浅拷贝
original[2][0] = 300;
console.log(`修改原嵌套后: ${original}`);
console.log(`copy1也变了: ${copy1}`);

// 深拷贝（使用 JSON，注意不能处理函数/undefined）
let newOriginal = [1, 2, [3, 4]];
const deepCopy = JSON.parse(JSON.stringify(newOriginal));
newOriginal[2][0] = 300;
console.log(`深拷贝不受影响: ${deepCopy}`);

// 使用 structuredClone（现代浏览器/Node.js）
newOriginal = [1, 2, [3, 4]];
const deepClone = structuredClone(newOriginal);
newOriginal[2][0] = 300;
console.log(`structuredClone不受影响: ${deepClone}`);

// ======================================
// 10. 数组作为栈和队列
// ======================================
console.log("\n--- 10. 数组作为栈和队列 ---");

// 栈 - LIFO
const stack = [];
stack.push(1);
stack.push(2);
stack.push(3);
console.log(`栈: ${stack}`);
console.log(`pop: ${stack.pop()}`);
console.log(`pop后: ${stack}`);

// 队列 - FIFO
const queue = [1, 2, 3];
console.log(`队列: ${queue}`);
queue.push(4);
console.log(`shift: ${queue.shift()}`);
console.log(`shift后: ${queue}`);

// 更高效的队列方式（无内置，用数组模拟）

// ======================================
// 11. 数组方法进阶
// ======================================
console.log("\n--- 11. 数组方法进阶 ---");

// map - 映射
const doubled = [1, 2, 3].map(x => x * 2);
console.log(`双倍: ${doubled}`);

// filter - 筛选
const evens = [1, 2, 3, 4, 5].filter(x => x % 2 === 0);
console.log(`偶数: ${evens}`);

// reduce - 累加
const sum = [1, 2, 3, 4, 5].reduce((acc, val) => acc + val, 0);
console.log(`总和: ${sum}`);

// 扁平化
const matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
const flattened = matrix.flat();
console.log(`扁平化: ${flattened}`);

// flatMap
const mappedFlattened = matrix.flatMap(row => row.map(x => x * 2));
console.log(`flatMap: ${mappedFlattened}`);

// forEach - 遍历
console.log(`forEach遍历:`);
[1, 2, 3].forEach(x => console.log(x));
