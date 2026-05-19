// JavaScript 值类型与比较操作符示例

console.log("=== JavaScript 数据类型 ===");
console.log("--- 1. 原始类型 (Primitive) ---");

// 数字
let num = 42;
console.log(`数字: ${num}, 类型: ${typeof num}`);

// 字符串
let text = "hello";
console.log(`字符串: '${text}', 类型: ${typeof text}`);

// 布尔值
let flag = true;
console.log(`布尔值: ${flag}, 类型: ${typeof flag}`);

// null
let nullVal = null;
console.log(`null: ${nullVal}, 类型: ${typeof nullVal}`); // 注意：typeof null 返回 'object'

// undefined
let undefinedVal;
console.log(`undefined: ${undefinedVal}, 类型: ${typeof undefinedVal}`);

// Symbol
let sym = Symbol("desc");
console.log(`Symbol: ${String(sym)}, 类型: ${typeof sym}`);

// BigInt
let bigInt = 123n;
console.log(`BigInt: ${bigInt}, 类型: ${typeof bigInt}`);

console.log();
console.log("--- 2. 引用类型 (Object) ---");

// 数组
let arr1 = [1, 2, 3];
let arr2 = [1, 2, 3];
console.log(`数组1: ${arr1}, 类型: ${typeof arr1}`);
console.log(`数组2: ${arr2}, 类型: ${typeof arr2}`);

// 对象
let obj1 = {a: 1, b: 2};
let obj2 = {a: 1, b: 2};
console.log(`对象1: ${JSON.stringify(obj1)}, 类型: ${typeof obj1}`);
console.log(`对象2: ${JSON.stringify(obj2)}, 类型: ${typeof obj2}`);

// Set
let set1 = new Set([1, 2, 3]);
let set2 = new Set([1, 2, 3]);
console.log(`Set1: ${set1}, 类型: ${typeof set1}`);
console.log(`Set2: ${set2}, 类型: ${typeof set2}`);

console.log();
console.log("--- 3. == 比较 (抽象相等，会类型转换) ---");
console.log(`42 == '42': ${42 == '42'}`);              // true，类型转换
console.log(`true == 1: ${true == 1}`);                // true，类型转换
console.log(`false == 0: ${false == 0}`);              // true，类型转换
console.log(`null == undefined: ${null == undefined}`); // true，特殊情况
console.log(`'' == 0: ${'' == 0}`);                    // true，类型转换

// 数组/对象比较（引用比较）
console.log(`arr1 == arr2: ${arr1 == arr2}`);          // false，不同对象
console.log(`obj1 == obj2: ${obj1 == obj2}`);          // false，不同对象

console.log();
console.log("--- 4. === 比较 (严格相等，不类型转换) ---");
console.log(`42 === '42': ${42 === '42'}`);            // false，类型不同
console.log(`true === 1: ${true === 1}`);              // false，类型不同
console.log(`false === 0: ${false === 0}`);            // false，类型不同
console.log(`null === undefined: ${null === undefined}`); // false，类型不同
console.log(`'' === 0: ${'' === 0}`);                  // false，类型不同

// 数组/对象比较（引用比较）
console.log(`arr1 === arr2: ${arr1 === arr2}`);        // false，不同对象
console.log(`obj1 === obj2: ${obj1 === obj2}`);        // false，不同对象

console.log();
console.log("--- 5. 原始类型值比较 ---");
console.log(`'hello' === 'hello': ${'hello' === 'hello'}`);  // true
console.log(`42 === 42: ${42 === 42}`);                        // true
console.log(`true === true: ${true === true}`);                // true
console.log(`null === null: ${null === null}`);                // true
console.log(`undefined === undefined: ${undefined === undefined}`); // true

console.log();
console.log("--- 6. 可变对象的引用示例 ---");
let arr3 = [1, 2, 3];
let arr4 = arr3; // 引用同一个对象
console.log(`arr3: ${arr3}`);
console.log(`arr4: ${arr4}`);
console.log(`arr3 === arr4: ${arr3 === arr4}`); // true，同一个对象

arr3.push(4);
console.log(`修改 arr3 后:`);
console.log(`arr3: ${arr3}`);
console.log(`arr4: ${arr4}`); // arr4 也改变了，因为是同一个对象

console.log();
console.log("--- 7. null 和 undefined 的比较 ---");
let value = null;
console.log(`value == null: ${value == null}`);      // true
console.log(`value === null: ${value === null}`);    // true
console.log(`value == undefined: ${value == undefined}`); // true
console.log(`value === undefined: ${value === undefined}`); // false

console.log();
console.log("--- 8. 推荐用法 ---");
console.log("✅ 总是使用 === 和 !== 进行比较");
console.log("❌ 避免使用 == 和 !=，因为类型转换会导致意外结果");

// 示例：容易出错的情况
console.log("\n容易出错的 == 比较:");
console.log(`'0' == 0: ${'0' == 0}`);                  // true
console.log(`0 == '': ${0 == ''}`);                    // true
console.log(`'0' == '': ${'0' == ''}`);                // false (!)
console.log(`false == 'false': ${false == 'false'}`);  // false
console.log(`false == '0': ${false == '0'}`);          // true
