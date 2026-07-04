password = input("Enter your password: ")
length = len(password)

if length < 8:
    print("weak password")
else:
    has_upper = False
    has_digit = False
    has_symbol = False 
    
    for char in password:
        if char.isupper():
            has_upper = True
        elif char.isdigit():
            has_digit = True
        elif not char.isalnum():
            has_symbol = True
            
    score = 0
    if has_upper:
        score += 1
    if has_digit:
        score += 1
    if has_symbol:
        score += 1
        
    if score == 3:
        print("Strong Password")
    elif score == 2:
        print("Medium Password")
    else:
        print("Weak Password")        
        
            
                                    
    
      