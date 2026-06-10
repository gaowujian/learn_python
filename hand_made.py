var1 = 100
print(var1)

var2 = "string"
print(var2)

var3 = True
print(var3)

var4 = ["2",3,True]
print(var4)

var5 = {
    "name":"wujian"
}
print(var5)


if var1 > 1 and var3 :
    print("true")
else:
    print("false")


if var1 < 1 or len(var4) > 1:
    print("true")
else:
    print("false")

if not var3:
    print("true")
else:
    print("false")    


if 1 == 1:
    print('same')
else:
    print("others")


# ! 推荐比较
# if 10000 is 10000:
#     print('same')
# else:
#     print("others")


var6 = None 
if not var6:
    print('true')
else:
    print("false")

    
# !对于python来说是空值 对于js是非空值
var6 = [] 
if not var6:
    print('true')
else:
    print("false")

# !对于python来说是空值 对于js是非空值 
var6 = {} 
if not var6:
    print('true')
else:
    print("false")


# python 中判断是否是 None值 ， 和js中判断是否是null值比较类似  xx ==== null 用来判断是否是绝对相等

if var6 is None:
    print('true')
else:
    print("false")

if var6 is not None:
    print('true')
else:
    print("false")


# 判断数组为空 在js中 可以是用 xx.length 但是在python不是用len 还是用 not 

# python中的假值
var7 = []
# 负负得正 
if not var7:
    print("arr is empty")
else: 
    print("arr is not empty")

