export interface Flashcard {
  category: string;
  question: string;
  answer: string;
}

export const flashcards: Flashcard[] = [
  // BASICS
  {
    category: "basics",
    question: "What is Java?",
    answer: `Java is a <strong>programming language and a platform</strong>. It is a:
    <ul>
        <li>High-level language</li>
        <li>Robust</li>
        <li>Object-oriented</li>
        <li>Secure programming language</li>
    </ul>`
  },
  {
    category: "basics",
    question: "What is the difference between JVM, JRE, and JDK?",
    answer: `<div class="key-concept">JVM (Java Virtual Machine)</div>
    Abstract machine that provides runtime environment for Java bytecode. It doesn't physically exist.
    <div class="key-concept">JRE (Java Runtime Environment)</div>
    Implementation of JVM. Physically exists. Provides runtime environment + set of software tools.
    <div class="key-concept">JDK (Java Development Kit)</div>
    Software development environment to develop Java applications. Contains JRE + development tools.`
  },
  {
    category: "basics",
    question: "What are the types of variables in Java?",
    answer: `There are <strong>three types</strong> of variables:
    <ul>
        <li><strong>Local Variable:</strong> Declared inside the body of a method</li>
        <li><strong>Instance Variable:</strong> Declared inside the class but outside of the method</li>
        <li><strong>Static Variable:</strong> Declared with 'static' keyword. Cannot be local. Single copy shared among all instances.</li>
    </ul>`
  },
  {
    category: "basics",
    question: "What is the syntax to declare an array in Java?",
    answer: `Two ways to declare:
    <div class="code-block">dataType[] arr;<br>// OR<br>dataType arr[];</div>
    Instantiation:
    <div class="code-block">arrayRefVar = new dataType[size];</div>`
  },
  {
    category: "basics",
    question: "What are the types of arrays in Java?",
    answer: `<ul>
        <li><strong>Single Dimensional Array:</strong> One subscript (e.g., int a[] = new int[5])</li>
        <li><strong>Multi-Dimensional Array:</strong> More than one subscript, used for table representation (e.g., int a[][] = new int[5][5])</li>
        <li><strong>Anonymous Array:</strong> No need to declare while passing to method (e.g., printArray(new int[]{10,20,30,40}))</li>
    </ul>`
  },
  {
    category: "basics",
    question: "What are Java control statements?",
    answer: `<ul>
        <li><strong>If-else statement:</strong> Tests condition, executes if block if true, else block if false</li>
        <li><strong>If-else-if ladder:</strong> Executes one condition from multiple statements</li>
        <li><strong>Switch statement:</strong> Executes one statement from multiple conditions</li>
    </ul>`
  },
  {
    category: "basics",
    question: "What are the types of loops in Java?",
    answer: `<ul>
        <li><strong>Simple for loop:</strong> Initialize, check condition, increment/decrement</li>
        <li><strong>Nested for loop:</strong> For loop inside another for loop</li>
        <li><strong>For-each loop:</strong> Used to traverse array or collection
            <div class="code-block">for(dataType variable : arrayName) { }</div>
        </li>
    </ul>`
  },
  
  // OOP PILLARS
  {
    category: "oops",
    question: "What are the main concepts of Object-Oriented Programming?",
    answer: `<div class="key-concept">Six Core Concepts:</div>
    <ul>
        <li><strong>Object</strong> - Real-world entity with state and behavior</li>
        <li><strong>Class</strong> - Blueprint/collection of objects</li>
        <li><strong>Inheritance</strong> - Acquiring properties of another class</li>
        <li><strong>Polymorphism</strong> - Many forms</li>
        <li><strong>Abstraction</strong> - Hiding implementation details</li>
        <li><strong>Encapsulation</strong> - Binding data and functions together</li>
    </ul>`
  },
  {
    category: "oops",
    question: "What is the difference between a Class and an Object?",
    answer: `<div class="key-concept">Class</div>
    Collection of objects. Logical entity. Blueprint from which individual objects are created. Doesn't consume memory.
    <div class="key-concept">Object</div>
    Instance of a class. Has states (attributes) and behaviors (methods). Real-world entity. Consumes memory.
    <div class="code-block">Student s1 = new Student(); // Object creation<br>s1.name = "Aman";<br>s1.age = 24;</div>`
  },
  {
    category: "oops",
    question: "What is Encapsulation?",
    answer: `Process of <strong>combining data and functions into a single unit called class</strong>.
    <ul>
        <li>Data is not accessed directly</li>
        <li>Accessed through functions (getters/setters) inside the class</li>
        <li>Makes data hiding possible</li>
    </ul>
    <div class="key-concept">To achieve encapsulation:</div>
    <ul>
        <li>Declare variables as private</li>
        <li>Provide public setter and getter methods</li>
    </ul>`
  },
  {
    category: "oops",
    question: "What are the benefits of Encapsulation?",
    answer: `<ul>
        <li><strong>Data Hiding:</strong> User doesn't know inner implementation</li>
        <li><strong>Increased Flexibility:</strong> Can make variables read-only or write-only</li>
        <li><strong>Reusability:</strong> Easy to change with new requirements</li>
        <li><strong>Easy Testing:</strong> Encapsulated code is easy to test for unit testing</li>
    </ul>`
  },
  {
    category: "oops",
    question: "What is Abstraction?",
    answer: `Process of <strong>hiding implementation details</strong> from the user, only functionality is provided.
    <ul>
        <li>User knows WHAT the object does, not HOW it does</li>
        <li>Achieved using Abstract classes and Interfaces</li>
    </ul>
    <div class="key-concept">Two ways to achieve Abstraction:</div>
    <ul>
        <li>Abstract class</li>
        <li>Interfaces (Pure Abstraction)</li>
    </ul>`
  },
  {
    category: "oops",
    question: "What are the characteristics of an Abstract Class?",
    answer: `<ul>
        <li>Must be declared with <strong>abstract</strong> keyword</li>
        <li>Can have abstract and non-abstract methods</li>
        <li><strong>Cannot be instantiated</strong></li>
        <li>Can have constructors and static methods</li>
        <li>Can have final methods (forces subclass not to change body)</li>
    </ul>`
  },
  {
    category: "oops",
    question: "What are the characteristics of an Interface?",
    answer: `<ul>
        <li>All fields are <strong>public, static, and final</strong> by default</li>
        <li>All methods are <strong>public & abstract</strong> by default</li>
        <li>Class that implements must implement ALL declared methods</li>
        <li>Supports <strong>multiple inheritance</strong> functionality</li>
    </ul>`
  },
  
  // INHERITANCE
  {
    category: "inheritance",
    question: "What is Inheritance?",
    answer: `Process where <strong>one class acquires properties (methods and fields) of another</strong>.
    <ul>
        <li>Makes information manageable in hierarchical order</li>
        <li><strong>Subclass/Child class:</strong> Inherits properties</li>
        <li><strong>Superclass/Parent class:</strong> Whose properties are inherited</li>
    </ul>
    <div class="code-block">class Sub extends Super { }</div>`
  },
  {
    category: "inheritance",
    question: "What are the types of Inheritance in Java?",
    answer: `<div class="key-concept">Three types supported by class:</div>
    <ul>
        <li><strong>Single:</strong> One class inherits another</li>
        <li><strong>Multilevel:</strong> Class derived from another derived class</li>
        <li><strong>Hierarchical:</strong> More than one class derived from base class</li>
    </ul>
    <div class="key-concept">Supported through interface only:</div>
    <ul>
        <li><strong>Multiple</strong> and <strong>Hybrid</strong> inheritance</li>
    </ul>`
  },
  {
    category: "inheritance",
    question: "Explain Single Inheritance with example",
    answer: `When one class inherits another class:
    <div class="code-block">class Shape {<br>&nbsp;&nbsp;public void area() {<br>&nbsp;&nbsp;&nbsp;&nbsp;System.out.println("Displays Area");<br>&nbsp;&nbsp;}<br>}<br>class Triangle extends Shape {<br>&nbsp;&nbsp;public void area(int h, int b) {<br>&nbsp;&nbsp;&nbsp;&nbsp;System.out.println((1/2)*b*h);<br>&nbsp;&nbsp;}<br>}</div>`
  },
  {
    category: "inheritance",
    question: "Explain Hierarchical Inheritance with example",
    answer: `More than one class derived from base class:
    <div class="code-block">class Shape {<br>&nbsp;&nbsp;public void area() { }<br>}<br>class Triangle extends Shape {<br>&nbsp;&nbsp;public void area(int h, int b) { }<br>}<br>class Circle extends Shape {<br>&nbsp;&nbsp;public void area(int r) {<br>&nbsp;&nbsp;&nbsp;&nbsp;System.out.println((3.14)*r*r);<br>&nbsp;&nbsp;}<br>}</div>`
  },
  {
    category: "inheritance",
    question: "Explain Multilevel Inheritance with example",
    answer: `Class derived from another derived class:
    <div class="code-block">class Shape {<br>&nbsp;&nbsp;public void area() { }<br>}<br>class Triangle extends Shape {<br>&nbsp;&nbsp;public void area(int h, int b) { }<br>}<br>class EquilateralTriangle extends Triangle {<br>&nbsp;&nbsp;int side;<br>}</div>`
  },
  
  // POLYMORPHISM
  {
    category: "polymorphism",
    question: "What is Polymorphism?",
    answer: `Ability to <strong>present the same interface for differing underlying forms</strong>.
    <ul>
        <li><strong>Poly</strong> = many, <strong>morphism</strong> = forms</li>
        <li>Each class can have different underlying data</li>
    </ul>
    <div class="key-concept">Two Types:</div>
    <ul>
        <li><strong>Compile Time (Static):</strong> Method Overloading</li>
        <li><strong>Runtime (Dynamic):</strong> Method Overriding</li>
    </ul>`
  },
  {
    category: "polymorphism",
    question: "What is Method Overloading?",
    answer: `<strong>Compile-time polymorphism</strong>. Having more than one function with same name but different functionality.
    <div class="key-concept">Can be based on:</div>
    <ul>
        <li>Return type of overloaded function</li>
        <li>Type of parameters passed</li>
        <li>Number of parameters passed</li>
    </ul>`
  },
  {
    category: "polymorphism",
    question: "Give an example of Method Overloading",
    answer: `<div class="code-block">class Student {<br>&nbsp;&nbsp;public void displayInfo(String name) {<br>&nbsp;&nbsp;&nbsp;&nbsp;System.out.println(name);<br>&nbsp;&nbsp;}<br>&nbsp;&nbsp;public void displayInfo(int age) {<br>&nbsp;&nbsp;&nbsp;&nbsp;System.out.println(age);<br>&nbsp;&nbsp;}<br>&nbsp;&nbsp;public void displayInfo(String name, int age) {<br>&nbsp;&nbsp;&nbsp;&nbsp;System.out.println(name + " " + age);<br>&nbsp;&nbsp;}<br>}</div>`
  },
  {
    category: "polymorphism",
    question: "What is Method Overriding?",
    answer: `<strong>Runtime polymorphism</strong>. 
    <ul>
        <li>Child class contains method already present in parent class</li>
        <li>Child class overrides method of parent class</li>
        <li>Both have same function with different definition</li>
        <li>Call determined at runtime</li>
    </ul>`
  },
  
  // OTHER CONCEPTS
  {
    category: "other",
    question: "What is a Java Package?",
    answer: `Group of similar types of <strong>classes, interfaces, and sub-packages</strong>.
    <ul>
        <li><strong>Built-in packages:</strong> java.lang, java.io, java.util, java.awt, java.net</li>
        <li><strong>User-defined packages:</strong> Created by programmers</li>
    </ul>
    <div class="key-concept">Advantages:</div>
    <ul>
        <li>Categorizes classes for easy maintenance</li>
        <li>Provides access protection</li>
        <li>Removes naming conflicts</li>
    </ul>`
  },
  {
    category: "other",
    question: "What are Access Modifiers in Java?",
    answer: `<table style="width:100%; margin-top:10px; border-collapse: collapse;">
        <tr style="border-bottom: 1px solid #444;">
            <td style="padding:8px;"><strong>Modifier</strong></td>
            <td style="padding:8px;">Class</td>
            <td style="padding:8px;">Package</td>
            <td style="padding:8px;">Subclass</td>
            <td style="padding:8px;">Outside</td>
        </tr>
        <tr><td style="padding:8px; color:#e94560;"><strong>Private</strong></td><td>✓</td><td>✗</td><td>✗</td><td>✗</td></tr>
        <tr><td style="padding:8px; color:#feca57;"><strong>Default</strong></td><td>✓</td><td>✓</td><td>✗</td><td>✗</td></tr>
        <tr><td style="padding:8px; color:#a8d8ea;"><strong>Protected</strong></td><td>✓</td><td>✓</td><td>✓</td><td>✗</td></tr>
        <tr><td style="padding:8px; color:#4ecca3;"><strong>Public</strong></td><td>✓</td><td>✓</td><td>✓</td><td>✓</td></tr>
    </table>`
  },
  {
    category: "other",
    question: "What are the types of Methods in Java?",
    answer: `<div class="key-concept">Predefined Methods:</div>
    Already defined in Java class libraries (e.g., length(), equals(), sqrt())
    <div class="key-concept">User-defined Methods:</div>
    Written by programmer, modified according to requirement
    <div class="key-concept">Static Methods:</div>
    Belongs to class, not instance. Called without creating object.
    <div class="key-concept">Instance Methods:</div>
    Non-static methods. Object must be created before calling.`
  },
  {
    category: "other",
    question: "What is the main() method in Java?",
    answer: `Starting point for JVM to start execution.
    <div class="code-block">public static void main(String args[])</div>
    <ul>
        <li><strong>public:</strong> JVM can identify execution point</li>
        <li><strong>static:</strong> Called without creating object</li>
        <li><strong>void:</strong> Doesn't return anything</li>
        <li><strong>String args[]:</strong> Holds command line arguments</li>
    </ul>`
  },
  {
    category: "other",
    question: "What are Accessor and Mutator methods?",
    answer: `<div class="key-concept">Accessor Method (Getter):</div>
    <ul>
        <li>Reads instance variables</li>
        <li>Prefixed with "get"</li>
        <li>Returns value of private field</li>
    </ul>
    <div class="key-concept">Mutator Method (Setter):</div>
    <ul>
        <li>Reads and modifies values</li>
        <li>Prefixed with "set"</li>
        <li>Doesn't return anything, accepts parameter</li>
    </ul>`
  },
  {
    category: "other",
    question: "What is an Abstract Method?",
    answer: `Method that <strong>does not have a method body</strong> (no implementation).
    <ul>
        <li>Always declared in abstract class</li>
        <li>Class must be abstract if it has abstract method</li>
        <li>Use <strong>abstract</strong> keyword</li>
    </ul>
    <div class="code-block">abstract void method_name();</div>`
  },
  {
    category: "other",
    question: "What is Method Overriding vs Overloading?",
    answer: `<div class="key-concept">Overloading:</div>
    <ul>
        <li>Same class, same method name</li>
        <li>Different parameters</li>
        <li>Compile-time polymorphism</li>
    </ul>
    <div class="key-concept">Overriding:</div>
    <ul>
        <li>Parent and child class, same method name</li>
        <li>Same parameters, different implementation</li>
        <li>Runtime polymorphism</li>
    </ul>`
  },
  {
    category: "other",
    question: "What are the advantages of using Packages?",
    answer: `<ul>
        <li><strong>Code Organization:</strong> Categorize classes and interfaces</li>
        <li><strong>Access Protection:</strong> Control visibility of classes</li>
        <li><strong>Namespace Management:</strong> Prevents naming conflicts</li>
        <li><strong>Reusability:</strong> Easy to locate and reuse related classes</li>
        <li><strong>Maintenance:</strong> Easier to maintain organized code</li>
    </ul>`
  }
];

export const categories = [
  { id: 'all', label: 'All' },
  { id: 'basics', label: 'Basics' },
  { id: 'oops', label: 'OOP Pillars' },
  { id: 'inheritance', label: 'Inheritance' },
  { id: 'polymorphism', label: 'Polymorphism' },
  { id: 'other', label: 'Other Concepts' },
];
