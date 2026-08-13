def get_data():
    with open('names.txt', 'r') as file:
        names = file.read().splitlines()
        
        for i,name in enumerate(names):
            print(name)
    return names