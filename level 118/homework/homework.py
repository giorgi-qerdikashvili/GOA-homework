# def palindrome_chain_length(n):
#     num = 0
#     while n != int(str(n)[::-1]):
#         num += 1
#         n += int(str(n)[::-1])
#     return num

# def most_frequent_item_count(co):
#     og = []
#     if co:
#         for i in co:
#             count = co.count(i)
#             print(count,og)
#             og.append(count)
#     else:
#         return 0
#     return max(og)

# def closest_multiple_10(i):
    # return round(i / 10) * 10
# 
# def create_phone_number(n):
    # return '(' +str(n[0]) + str(n[1]) + str(n[2]) + ') ' + str(n[3]) + str(n[4]) + str(n[5]) +'-'+ str(n[6])+str(n[7])+str(n[8])+str(n[9])

# def array_diff(a, b):
#     l1 = []
#     for i in a:
#         if i not in b:
#             l1.append(i)
#     return l1

# def spin_words(sent):
#     l1 = []
#     l2 = []
#     l3 = ''
#     word = ''
#     for i in sent:
#         if i != ' ':
#             word += i
#         else:
#             l1.append(word)
#             word = ''
#     if word:
#         l1.append(word)
#     for i in l1:
#         if len(i) >=5:
#             l2.append(i[::-1])
#         else:
#             l2.append(i)
#     for i in l2:
#         l3 += i + ' '
#     return l3[:-1]

# def digital_root(n):
#     while len(str(n)) != 1:
#         l1 = []
#         for i in str(n):
#             l1.append(int(i))
#         n = sum(l1)
#     return n
# def to_camel_case(text):
#     if text:
#         l1 = []
#         word = ''
#         for i in text:
#             if i not in '_-':
#                 word += i
#             else:
#                 l1.append(word)
#                 word = ''
#         l1.append(word)
#         new = l1[0]
#         print(l1,new)
#         for i in range(1,len(l1)):
#             new += l1[i].capitalize()
#         return new
        
#     else:
#         return text
# def is_pangram(st):
#     st = st.lower()
#     for i in 'abcdefghijklmnopqrstuvwxyz':
#         if i not in st:
#             return False
#     return True

# def high(x):
#     x = x.split()
#     hsw =''
#     hs=0
#     for w in x:
#         score = 0
#         for i in w:
#             score += 'abcdefghijklmnopqrstuvwxyz'.index(i)+1
#         if score > hs:
#             hs = score
#             hsw = w
#     return hsw

# def pig_it(text):
#     l1 =[]
#     word=''
#     for i in text:
#         if i != ' ':
#             word += i
#         else:
#             l1.append(word)
#             word = ''
#     if word:
#         l1.append(word)
#     l2 = []
#     for i in l1:
#         if i not in '!?':
#             l2.append(i[1:] + i[0] + 'ay')
#         else:
#             l2.append(i)
#     fin = ''
#     for i in l2:
#         fin += i + " "
#     return fin[:-1]