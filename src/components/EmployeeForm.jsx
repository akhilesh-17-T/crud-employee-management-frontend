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

    // ...
}