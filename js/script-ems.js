// COMP 690 - Module 08 Assignment
// Author: Aby Nguyen


// CREATE AN ARRAY OF EMPLOYEES
let employees = [
    [100, 'Aby', 101, 'aby@mail.com', 'IT'], 
    [101, 'Nathan', 102, 'nathan@mail.com', 'HR'],
    [102, 'Elise', 103, 'elise@mail.com', 'Finance'],
    [103, 'Ruben', 104, 'ruben@mail.com', 'Marketing'],
    [104, 'Maddie', 105, 'maddie@mail.com', 'IT']
];

// CHECK TO SEE IF STORAGE OBJECT EXISTS WHEN THE PAGE LOADS
// IF DOES, RETURN STORAGE OBJECT INTO ARRAY INSTEAD OF POPULATED ARRAY
let storage;
storage = localStorage.getItem('employees');

// Check to see if storage exists.
if (storage != null && storage.length > 0) {
    employees = JSON.parse(localStorage.getItem('employees'));
}

// GET DOM ELEMENTS  
let addForm = document.getElementById('addForm');
let empTable = document.getElementById('empTable');
let empId = document.getElementById('id');
let empName = document.getElementById('name');
let empExt = document.getElementById('extension');
let empEmail = document.getElementById('email');
let empDepartment = document.getElementById('department');
let empCount = document.getElementById('empCount');

// BUILD THE EMPLOYEES TABLE WHEN THE PAGE LOADS
buildEmployeesTable(employees);

addForm.addEventListener('submit', (e) => {

// ADD EMPLOYEE
    // PREVENT FORM SUBMISSION
    e.preventDefault();

    // GET THE VALUES FROM THE TEXT BOXES
    empId = document.getElementById('id').value;
    empName = document.getElementById('name').value;
    empExt = document.getElementById('extension').value;
    empEmail = document.getElementById('email').value;
    empDepartment = document.getElementById('department').value;

    // ADD THE NEW EMPLOYEE TO A NEW ARRAY OBJECT
    let newEmployee = [empId, empName, empExt, empEmail, empDepartment];
    
    // PUSH THE NEW ARRAY TO THE *EXISTING* EMPLOYEES ARRAY
    employees.push(newEmployee);

    // BUILD THE GRID
    buildEmployeesTable(employees);

    // RESET THE FORM
    addForm.reset();

    // SET FOCUS BACK TO THE ID TEXT BOX
    document.getElementById('id').focus();
})

// DELETE EMPLOYEE
function deleteEmployee(e){
    // CONFIRM THE DELETE
    let confirmDelete = confirm('Delete this employee?');

    if(confirmDelete){
        // GET THE SELECTED ROWINDEX FOR THE TR (PARENTNODE.PARENTNODE)
        let rowIndex = e.parentNode.parentNode.rowIndex;

        // REMOVE EMPLOYEE FROM ARRAY
        employees.splice(rowIndex - 1, 1);

        // BUILD THE GRID
        buildEmployeesTable(employees);
    }
}

// BUILD THE EMPLOYEES GRID
function buildEmployeesTable(employees){
    // REMOVE THE EXISTING SET OF ROWS BY REMOVING THE ENTIRE TBODY SECTION
    let tbody = empTable.querySelector('tbody');
    tbody.remove();

    // REBUILD THE TBODY FROM SCRATCH
    let newTbody = document.createElement('tbody');

    // LOOP THROUGH THE ARRAY OF EMPLOYEES
    // REBUILDING THE ROW STRUCTURE
    for(let i = 0; i < employees.length; i++){
        //Create the row
        let tr = document.createElement('tr');

        // Create the columns for the row with employee data
        for(let j = 0; j < employees[i].length; j++){
            let td = document.createElement('td');
            td.textContent = employees[i][j];
            tr.appendChild(td);
        }

        // Add another column with the Delete button
        // Create the column.
        let deleteColumn = document.createElement('td');

        // Create the delete button.
        let deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'delete';

        // Call the delete function once clicked
        deleteBtn.onclick = function() {
            deleteEmployee(this);
        };
        deleteColumn.appendChild(deleteBtn);
        tr.appendChild(deleteColumn);
        newTbody.appendChild(tr);
    }

    // BIND THE TBODY TO THE EMPLOYEE TABLE
    empTable.appendChild(newTbody);

    // UPDATE EMPLOYEE COUNT
    empCount.textContent = employees.length;

    // STORE THE ARRAY IN STORAGE
    localStorage.setItem('employees', JSON.stringify(employees));
};
