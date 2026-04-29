def square(X):
    return X*2
def main():
    for i in range(50):
        print(square(i))
        if i == 25:
            print("Halfway there!") 
            

if __name__ == "__main__":
    main()


