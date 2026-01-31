import Bot from "../models/user.model.js";  
import User from "../models/bot.model.js";

export const Message=async(req,res)=>{
    try{
        const {text}=req.body;
        if(!text?.trim()){
            return res.status(400).json ({error:"Text Cannot Be Empty"})
        }
        const user=User.create({
            sender:"user",
            text
        })

        //data 

        const   botResposes={
             // greetings
  "hi": "Hi! How can I help you today?",
  "hello": "Hello! Ask me anything about DSA or OOPS using Python.",
  "hey": "Hey! I am here to help you learn DSA and Python OOPS.",
  "good morning": "Good morning! Ready to learn Data Structures and OOPS?",
  "good evening": "Good evening! What topic do you want to study today?",
  "how are you": "I am doing great! Tell me what you want to learn.",
  "what is your name": "I am a chatbot designed to help students with DSA and OOPS in Python.",
  "what can you do": "I can explain DSA concepts and OOPS concepts in Python in simple words.",
  "thank you": "You are welcome! Keep learning.",
  "bye": "Goodbye! Come back if you have more questions.",

  // dsa basics
  "what is dsa": "DSA stands for Data Structures and Algorithms. It is the study of how data is stored and how problems are solved efficiently.",
  "why learn dsa": "Learning DSA helps you write efficient code and crack coding interviews.",
  "what is data structure": "A data structure is a way to organize and store data so it can be used efficiently.",
  "what is algorithm": "An algorithm is a step by step method to solve a problem.",
  "types of data structures": "There are two main types: linear data structures and non linear data structures.",
  "linear data structure": "Linear data structures store data in a sequential manner like arrays and linked lists.",
  "non linear data structure": "Non linear data structures store data in a hierarchical way like trees and graphs.",

  // complexity
  "what is time complexity": "Time complexity tells how much time an algorithm takes as input size increases.",
  "what is space complexity": "Space complexity tells how much memory an algorithm uses.",
  "what is big o notation": "Big O notation represents the worst case performance of an algorithm.",
  "best average worst case": "Best case is minimum time, average case is normal time, and worst case is maximum time taken by an algorithm.",

  // array and list
  "what is array": "An array is a collection of elements stored at continuous memory locations.",
  "array example": "An example of array in Python is a list like [1, 2, 3, 4].",
  "python list": "A list in Python is a dynamic array that can store different data types.",
  "list operations": "Common list operations are append, insert, delete, and slicing.",
  "list vs array": "Python lists are flexible and dynamic, while arrays are more memory efficient but limited.",

  // linked list
  "what is linked list": "A linked list is a data structure where each element points to the next element.",
  "types of linked list": "Types of linked lists are singly linked list, doubly linked list, and circular linked list.",
  "linked list vs array": "Linked lists use dynamic memory while arrays use fixed memory.",

  // stack
  "what is stack": "A stack is a data structure that follows Last In First Out principle.",
  "stack operations": "Main stack operations are push, pop, and peek.",
  "stack example": "Undo and redo operations use stack data structure.",

  // queue
  "what is queue": "A queue is a data structure that follows First In First Out principle.",
  "queue operations": "Main queue operations are enqueue and dequeue.",
  "queue example": "Ticket booking system uses queue.",

  // searching
  "what is searching": "Searching is the process of finding an element in a data structure.",
  "linear search": "Linear search checks each element one by one.",
  "linear search complexity": "Time complexity of linear search is O(n).",
  "binary search": "Binary search works on sorted data by dividing the search space.",
  "binary search complexity": "Time complexity of binary search is O(log n).",

  // sorting
  "what is sorting": "Sorting means arranging elements in a particular order.",
  "bubble sort": "Bubble sort compares adjacent elements and swaps them if needed.",
  "bubble sort complexity": "Bubble sort has O(n squared) time complexity.",
  "selection sort": "Selection sort selects the smallest element and places it in correct position.",
  "insertion sort": "Insertion sort inserts elements into their correct position.",
  "merge sort": "Merge sort divides the array and merges it after sorting.",
  "merge sort complexity": "Merge sort has O(n log n) time complexity.",
  "quick sort": "Quick sort uses a pivot element to sort the array.",
  "quick sort complexity": "Average time complexity of quick sort is O(n log n).",

  // recursion
  "what is recursion": "Recursion is when a function calls itself.",
  "base case": "Base case stops the recursion.",
  "recursion example": "Factorial calculation is a common recursion example.",

  // hashing
  "what is hashing": "Hashing converts data into a fixed size value.",
  "hash table": "A hash table stores data in key value pairs.",
  "collision in hashing": "Collision happens when two keys generate the same hash value.",

  // trees
  "what is tree": "A tree is a hierarchical data structure.",
  "binary tree": "A binary tree is a tree where each node has at most two children.",
  "binary search tree": "A BST stores smaller values on left and larger values on right.",
  "tree traversal": "Tree traversal methods are inorder, preorder, and postorder.",

  // graphs
  "what is graph": "A graph is a collection of nodes connected by edges.",
  "types of graph": "Graphs can be directed, undirected, or weighted.",
  "bfs": "Breadth First Search explores nodes level by level.",
  "dfs": "Depth First Search explores nodes depth wise.",

  // oops basics
  "what is oops": "OOPS stands for Object Oriented Programming System.",
  "why oops": "OOPS makes code reusable, scalable, and easy to maintain.",
  "oops principles": "The four principles are encapsulation, abstraction, inheritance, and polymorphism.",

  // class and object
  "what is class": "A class is a blueprint for creating objects.",
  "what is object": "An object is an instance of a class.",
  "class example": "A class defines properties and behavior of objects.",

  // constructor
  "what is constructor": "A constructor is a special method used to initialize objects.",
  "__init__": "__init__ is the constructor method in Python.",
  "self keyword": "self refers to the current object of a class.",

  // encapsulation
  "what is encapsulation": "Encapsulation means binding data and methods together.",
  "benefit of encapsulation": "It improves data security and code organization.",

  // abstraction
  "what is abstraction": "Abstraction hides internal details and shows only required information.",
  "abstraction example": "Using functions without knowing internal code is abstraction.",

  // inheritance
  "what is inheritance": "Inheritance allows a child class to use properties of a parent class.",
  "types of inheritance": "Single, multiple, multilevel, and hierarchical inheritance.",

  // polymorphism
  "what is polymorphism": "Polymorphism allows one function or method to behave differently.",
  "method overriding": "Method overriding means redefining a parent method in child class.",
  "method overloading": "Python supports method overloading using default arguments.",

  // python specific oops
  "is python oop": "Yes, Python fully supports object oriented programming.",
  "multiple inheritance in python": "Python supports multiple inheritance.",
  "mro": "MRO stands for Method Resolution Order in Python.",

  // exception handling
  "what is exception": "An exception is a runtime error.",
  "exception handling": "Exception handling is done using try and except blocks.",
  "finally block": "Finally block always executes whether exception occurs or not.",

  // misc python
  "lambda function": "A lambda function is an anonymous function written in one line.",
  "list vs tuple": "List is mutable and tuple is immutable.",
  "deep copy": "Deep copy creates a new object with copied data.",
  "shallow copy": "Shallow copy copies only references.",
  "garbage collection": "Garbage collection frees unused memory automatically.",

   // advanced dsa – dynamic programming
  "what is dynamic programming": "Dynamic programming is a technique to solve problems by breaking them into smaller overlapping subproblems.",
  "why dynamic programming": "Dynamic programming improves performance by avoiding repeated calculations.",
  "dp example": "Fibonacci series is a common example of dynamic programming.",
  "top down dp": "Top down dynamic programming uses recursion with memoization.",
  "bottom up dp": "Bottom up dynamic programming solves subproblems iteratively.",
  "memoization": "Memoization stores results of expensive function calls.",
  "tabulation": "Tabulation builds solutions step by step using a table.",

  // greedy algorithms
  "what is greedy algorithm": "A greedy algorithm chooses the best option at each step.",
  "greedy example": "Activity selection problem is a greedy algorithm example.",
  "greedy vs dp": "Greedy makes local choices, DP considers all possibilities.",

  // backtracking
  "what is backtracking": "Backtracking tries all possibilities and removes invalid ones.",
  "backtracking example": "N-Queens problem is a backtracking example.",
  "when to use backtracking": "Use backtracking when you need to explore all combinations.",

  // bit manipulation
  "what is bit manipulation": "Bit manipulation works directly with binary bits.",
  "bitwise operators": "Bitwise operators are AND, OR, XOR, NOT, left shift, right shift.",
  "bit manipulation use": "Used in optimization and low level programming.",

  // sliding window
  "what is sliding window": "Sliding window is used to process a range of elements efficiently.",
  "sliding window example": "Finding maximum sum subarray uses sliding window.",
  "sliding window benefit": "It reduces time complexity from O(n squared) to O(n).",

  // two pointer technique
  "what is two pointer technique": "Two pointer technique uses two indexes to traverse data.",
  "two pointer example": "Finding pair with given sum uses two pointers.",
  "two pointer use": "Used in arrays and strings for optimization.",

  // prefix sum
  "what is prefix sum": "Prefix sum stores cumulative sum of elements.",
  "prefix sum use": "Used to answer range sum queries efficiently.",

  // strings
  "string in dsa": "Strings are sequences of characters.",
  "string operations": "Common string operations are slicing, comparison, and concatenation.",
  "string immutability": "Strings in Python are immutable.",
  "string matching": "String matching finds a pattern inside text.",

  // python dsa implementation
  "stack using list": "Stack can be implemented using Python list with append and pop.",
  "queue using deque": "Queue can be implemented using collections.deque.",
  "linked list in python": "Linked list can be implemented using classes in Python.",

  // oops advanced concepts
  "data hiding": "Data hiding restricts access to internal class details.",
  "access modifiers in python": "Python uses public, protected, and private naming conventions.",
  "private variable": "Private variables start with double underscore in Python.",
  "protected variable": "Protected variables start with single underscore.",
  "public variable": "Public variables are accessible everywhere.",

  // abstraction in python
  "abstract class": "Abstract class cannot be instantiated and contains abstract methods.",
  "abc module": "abc module is used to create abstract base classes in Python.",
  "abstract method": "Abstract method has no implementation in base class.",

  // inheritance deeper
  "super keyword": "super keyword is used to call parent class methods.",
  "diamond problem": "Diamond problem occurs in multiple inheritance.",
  "mro in detail": "MRO decides the order in which methods are called.",

  // polymorphism deeper
  "operator overloading": "Operator overloading allows redefining operators behavior.",
  "duck typing": "Duck typing focuses on behavior rather than object type.",
  "runtime polymorphism": "Runtime polymorphism is achieved using method overriding.",

  // python memory model
  "memory management": "Python manages memory automatically.",
  "reference counting": "Python tracks objects using reference count.",
  "memory leak": "Memory leak occurs when memory is not released.",

  // error handling deeper
  "types of errors": "Errors can be syntax errors or runtime errors.",
  "custom exception": "Custom exceptions can be created by inheriting Exception class.",
  "raise keyword": "raise keyword is used to throw exceptions.",

  // file handling
  "file handling": "File handling allows reading and writing files.",
  "open file": "open() function is used to open files in Python.",
  "file modes": "File modes include read, write, append.",
  "with statement": "with statement automatically closes files.",

  // interview oriented
  "why python for dsa": "Python is simple and allows focus on logic.",
  "dsa for interviews": "DSA is important for technical interviews.",
  "how to learn dsa": "Learn basics, practice problems, and analyze complexity.",
  "oops interview questions": "OOPS questions test design and coding concepts.",
  "python interview tips": "Focus on basics, DSA, and clean code.",

  // system design lite
  "what is scalability": "Scalability means handling increased load.",
  "what is optimization": "Optimization improves performance and efficiency.",
  "time vs space tradeoff": "Using more space can reduce time and vice versa.",

  // closing help
  "revision tips": "Revise concepts regularly and practice coding problems.",
  "practice platforms": "Practice coding on platforms like LeetCode and HackerRank.",
  "final advice": "Understand concepts clearly and write clean code.",

   // advanced arrays
  "array rotation": "Array rotation means shifting elements of an array left or right.",
  "array reversal": "Array reversal changes the order of elements.",
  "subarray": "A subarray is a contiguous part of an array.",
  "maximum subarray sum": "Maximum subarray sum is found using Kadane's algorithm.",
  "kadane algorithm": "Kadane's algorithm finds maximum subarray sum in O(n) time.",

  // matrices
  "what is matrix": "A matrix is a two dimensional array.",
  "matrix traversal": "Matrix traversal visits each element row wise or column wise.",
  "transpose of matrix": "Transpose swaps rows with columns.",
  "matrix rotation": "Matrix rotation rotates matrix by 90 degrees.",

  // heap
  "what is heap": "Heap is a complete binary tree based data structure.",
  "min heap": "Min heap stores smallest element at root.",
  "max heap": "Max heap stores largest element at root.",
  "heap applications": "Heap is used in priority queue and scheduling.",
  "heap in python": "heapq module is used to implement heap in Python.",

  // priority queue
  "what is priority queue": "Priority queue processes elements based on priority.",
  "priority queue use": "Used in CPU scheduling and shortest path algorithms.",

  // graph algorithms
  "shortest path": "Shortest path finds minimum distance between nodes.",
  "dijkstra algorithm": "Dijkstra algorithm finds shortest path in weighted graph.",
  "bellman ford": "Bellman Ford handles negative weight edges.",
  "floyd warshall": "Floyd Warshall finds shortest paths between all pairs.",
  "minimum spanning tree": "Minimum spanning tree connects all nodes with minimum cost.",
  "kruskal algorithm": "Kruskal algorithm builds minimum spanning tree using greedy approach.",
  "prim algorithm": "Prim algorithm builds MST starting from a node.",

  // advanced recursion
  "tail recursion": "Tail recursion has recursive call as last statement.",
  "recursion vs iteration": "Recursion uses stack, iteration uses loops.",

  // divide and conquer
  "divide and conquer": "Divide and conquer breaks problem into smaller parts.",
  "divide and conquer example": "Merge sort is divide and conquer algorithm.",

  // string algorithms
  "palindrome check": "Palindrome reads same forward and backward.",
  "anagram": "Anagram has same characters in different order.",
  "string compression": "String compression reduces repeated characters.",
  "substring search": "Substring search finds pattern in text.",

  // bit tricks
  "check even odd": "Bitwise AND helps check even or odd.",
  "count set bits": "Set bits count ones in binary number.",
  "power of two": "Bit manipulation checks if number is power of two.",

  // python collections
  "dictionary in python": "Dictionary stores key value pairs.",
  "set in python": "Set stores unique elements.",
  "collections module": "Collections module provides advanced containers.",
  "counter class": "Counter counts frequency of elements.",
  "defaultdict": "defaultdict provides default values.",

  // python iterators and generators
  "iterator": "Iterator allows traversing elements one by one.",
  "generator": "Generator yields values one at a time.",
  "yield keyword": "yield pauses function execution.",
  "generator vs list": "Generators save memory compared to lists.",

  // functional programming
  "map function": "map applies function to each element.",
  "filter function": "filter selects elements based on condition.",
  "reduce function": "reduce applies rolling computation.",

  // oops design concepts
  "is a relationship": "Inheritance represents is-a relationship.",
  "has a relationship": "Composition represents has-a relationship.",
  "composition vs inheritance": "Composition is more flexible than inheritance.",
  "loose coupling": "Loose coupling reduces dependency between classes.",
  "tight coupling": "Tight coupling increases dependency.",

  // design patterns basics
  "what is design pattern": "Design patterns are reusable solutions to common problems.",
  "singleton pattern": "Singleton ensures only one object exists.",
  "factory pattern": "Factory pattern creates objects without exposing logic.",
  "observer pattern": "Observer pattern notifies changes to observers.",

  // python magic methods
  "magic methods": "Magic methods start and end with double underscore.",
  "__str__": "__str__ returns string representation of object.",
  "__repr__": "__repr__ returns official representation.",
  "__len__": "__len__ returns length of object.",
  "__eq__": "__eq__ compares two objects.",

  // multithreading basics
  "what is thread": "Thread is a lightweight process.",
  "multithreading": "Multithreading runs multiple threads.",
  "gil": "GIL allows one thread to execute Python bytecode.",
  "thread vs process": "Process has separate memory, thread shares memory.",

  // python async
  "async programming": "Async programming handles concurrent tasks.",
  "async await": "async and await manage asynchronous code.",
  "event loop": "Event loop manages async execution.",

  // testing
  "unit testing": "Unit testing tests individual components.",
  "unittest module": "unittest module supports testing.",
  "pytest": "Pytest is a popular testing framework.",

  // interview practice
  "coding practice": "Regular coding improves problem solving.",
  "debugging skills": "Debugging helps find errors.",
  "clean code": "Clean code is readable and maintainable.",
  "naming conventions": "Good naming improves code clarity.",

  // real world usage
  "dsa real world": "DSA is used in databases, OS, and networking.",
  "oops real world": "OOPS is used in software design and development.",
  "python usage": "Python is used in web, data science, and automation.",

  // final support
  "how to revise dsa": "Revise concepts and solve problems daily.",
  "how to revise oops": "Practice class based problems.",
  "learning roadmap": "Start basics, move to advanced, then practice.",
}
const normalizedText= text.toLowerCase().trim();

const botResponse = botResposes[normalizedText] || "Sorry, I don't unserstand that !!!!";

const bot= await Bot.create({
    text:botResponse
})
return res.status(200).json({
    userMessage:user.text,
    botMessage:bot.text,
})
    }catch(error){
        console.log("Error in message Controller: ",error);
        return res.status(500).json({error:"internal server error... "});
    }
}
