import { useEffect, useState } from "react";

function EmployeeForm({ onSave, editingEmployee }) {

    const [employee, setEmployee] = useState({
        name: "",
        email: "",
        salary: ""
    });

    useEffect(() => {
        if (editingEmployee) {
            setEmployee(editingEmployee);
        } else {
            setEmployee({
                name: "",
                email: "",
                salary: ""
            });
        }
    }, [editingEmployee]);

    const handleChange = (e) => {
        setEmployee({
            ...employee,
            [e.target.name]: e.target.value
        });
    };

    const submit = (e) => {
        e.preventDefault();

        onSave(employee);

        setEmployee({
            name: "",
            email: "",
            salary: ""
        });
    };

    return (
        <form onSubmit={submit}>
            <input
                id="name"
                name="name"
                placeholder="Name"
                value={employee.name}
                onChange={handleChange}
            />

            <input
                id="email"
                name="email"
                placeholder="Email"
                value={employee.email}
                onChange={handleChange}
            />

            <input
                id="salary"
                name="salary"
                placeholder="Salary"
                value={employee.salary}
                onChange={handleChange}
            />

            <button id="saveBtn">
                {editingEmployee ? "Update Employee" : "Save Employee"}
            </button>
        </form>
    );
}

export default EmployeeForm;