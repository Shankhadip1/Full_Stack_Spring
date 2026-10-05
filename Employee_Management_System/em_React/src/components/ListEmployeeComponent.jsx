
import React, { useState, useEffect } from 'react'
import { deleteEmployee, employeeList } from '../services/EmployeeService';
import { useNavigate } from 'react-router-dom';

const ListEmployeeComponent = () => {

    

    const [employees, setEmployees] = useState([]);
    const navigator = useNavigate();

    useEffect(() => {
        employeeList().then((response)=>{
            setEmployees(response.data)
        }).catch((error)=>{
            console.error(error)
        })
},[])

const addNewEmployee = ()=>{
    navigator("/add-employee")
}

  const updateEmployee = (id) => {
    navigator(`/edit-employee/${id}`)
  }

  const delEmployee = (id)=>{
    deleteEmployee(id).then((response)=>{
        console.log(response.data);
        setEmployees((prev) => prev.filter((emp) => emp.id !== id));
              
    }).catch((error)=>{
        console.log(error);
        
    })
  }

    

  return (
    <div className="p-6 max-w-4xl mx-auto mt-15">
        <h1 className="text-2xl font-bold text-gray-800 mb-4 text-center">Employee List</h1>
        <button className="bg-sky-500 hover:bg-sky-700 rounded mb-5 p-2 w-m" onClick={()=>{
            addNewEmployee()
        }}
        >Add Employee</button>
        <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
            <table className="min-w-full divide-y divide-gray-200 table-striped">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">Employee Id</th>
                        <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">First Name</th>
                        <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">Last Name</th>
                        <th className="px-6 py-3 ml-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">Email</th>
                        <th className="px-6 py-3 ml-4  text-xs font-semibold text-gray-600 uppercase tracking-wider text-center">Actions</th>
                    </tr>
                </thead>

                <tbody className="bg-white divide-y divide-gray-200">
                    {
                        employees.map((employee) => (
                            <tr key={employee.id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4 text-sm text-center text-gray-700">{employee.id}</td>
                                <td className="px-6 py-4 text-sm text-center text-gray-900 font-medium">{employee.firstName}</td>
                                <td className="px-6 py-4 text-sm text-center text-gray-900">{employee.lastName}</td>
                                <td className="px-6 py-4 text-sm text-center text-blue-600">{employee.email}</td>
                                <td className="px-6 py-4 text-m">
                                   <button className='bg-blue-600 hover:bg-sky-700 rounded mb-2 p-2 w-m mr-4'
                                   onClick={()=>{updateEmployee(employee.id)}}
                                   >Update</button>
                                   <button  onClick={()=>{delEmployee(employee.id)}}
                                    className='bg-red-800 hover:bg-red-500 rounded mb-2 p-2 w-m'
                                   >Delete</button>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    </div>
  )
}

export default ListEmployeeComponent