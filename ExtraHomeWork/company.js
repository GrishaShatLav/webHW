function Employee(id, firstName, lastName, age) {
    this.id = id;
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = Number(age);
}

Employee.prototype.toString = function () {
    return `ID: ${this.id} FName ${this.firstName} LName ${this.lastName} Age ${this.age} `;
}

function Company() {
    this.employees = [];
    this.ids = new Set();
}

Company.prototype.addEmployee = function (employee) {
    this.employees.push(employee);
}

Company.prototype.removeEmployee = function (id) {
    delEmp = this.employees.filter(employee => employee.id === id)
    for(let i = this.employees.length - 1; i >= 0; i--) {
        if(this.employees[i].id === id) {
            this.employees.splice(i, 1);
        }
    }
    this.ids.delete(id);
    return delEmp;
}

Company.prototype.generateRandomEmployees = function (count, minAge, maxAge) {
    for (let i = 0; i < count; i++) {
        const id = this.generateUniqueId();
        const nameNum = generateRandomInt(1, 20);
        const firstName = `${nameNum}on`;
        const lastName = `${nameNum}berg`;
        const age = generateRandomInt(minAge, maxAge);
        const employee = new Employee(id, firstName, lastName, age);
        this.addEmployee(employee);
    }
}
Company.prototype.generateUniqueId = function () {
    let id;
    do {
        id = this.generateRandomId();
    } while (this.ids.has(id));
    this.ids.add(id);
    return id;
}
Company.prototype.generateRandomId=function() {
    let isbn ="";
    for (let i = 0; i <company.employees.length; i++) {
        isbn += Math.floor(Math.random() * 10);
    }
    return isbn;
}
Company.prototype.findById = function (id) {
    id = id.trim();
    return this.employees.filter(employee => employee.id === id);
}

Company.prototype.findByAge = function (age) {
    age = age.trim();
    return this.employees.filter(employee => employee.age === age);
}

Company.prototype.printCompany = function () {
    for (let i = 0; i < this.employees.length; i++) {
        console.log(this.employees[i].toString());
    }
}


function generateRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

const company = new Company();
let inputData = prompt("Enter amount of employees and range of their age. Separate with commas!")
let data = inputData.split(",");
company.generateRandomEmployees(data[0].trim(), Number(data[1].trim()), Number(data[2].trim()));
company.printCompany();

let searchType = prompt("Do you want to search by Id or by the Age?. Or, perhaps DELETE SOMEONE?!")
if (searchType.toLowerCase() === "id") {
    const emp = prompt("Enter id")
    const foundEmp = company.findById(emp);
    if (foundEmp.length === 0) {
        console.log("No employees found");
    } else {
        console.log("+++++++++++++Found Employee++++++++++");
        console.log(foundEmp.toString());
    }
}else if(searchType.toLowerCase() === "age"){
    const empAge = prompt("Enter age");
    const foundAge = company.findByAge(empAge);
    if (foundAge.length === 0) {
        console.log("No employees found");
    }else{
        console.log("+++++++++++++Found Employee++++++++++");
        foundAge.forEach(employee => {
            console.log(employee.toString());
        })
    }
}else if(searchType.toLowerCase() === "delete"){
    const id = prompt("Enter id for deletion!")
    const foundDel = company.removeEmployee(id.trim());
    if (foundDel.length === 0) {
        console.log("No employees found");
    } else {
        console.log("+++++++++++++DELETED EMPLOYEE++++++++++");
        console.log(foundDel.toString());
        console.log("+++++++++++++Company without that EMPLOYEE++++++++++");
        company.printCompany();
    }
}
else
    console.log("Invalid choice");