print(123)

def test(x,y):
    return x+y

print("test(1,2)=",test(1,2))


is_success = False
print("is_success=",is_success)

is_student = True
print("is_student=",is_student)


scores = [True,False,True]
print("scores=",sum(scores))

print("scores=",float(1.000))
print("scores=",int(1.000))


a = None

print("a=",a)


text = 'hello'
print("text=",text[1:3])
print("text=",text[1:])
print("text=",text[:1])


print(text.upper())
print(text.lower())

print(text.find("l"))
print(text.count("l"))

print(text[::-1])

print(text.zfill(10))
print(text.rjust(10,"0"))



a = []
if a:
    print("a is not empty")
else:
    print("a is empty")


