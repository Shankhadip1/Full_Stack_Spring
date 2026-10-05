import React, { useEffect, useState } from 'react'
import { createEmployee, getEmployee, updateEmployee } from '../services/EmployeeService';
import { useNavigate, useParams } from 'react-router-dom';

const AddEmployee = () => {

   const {id} = useParams();

    const [firstName, setfirstName] = useState('');
    const [lastName, setlastName] = useState('');
    const [email, setemail] = useState('');

    const [error, setError] = useState({
      firstName: '',
      lastName: '',
      email: ''
    })

    
    const navigator = useNavigate()

    useEffect(()=>{
      if(id){
        getEmployee(id).then((response)=>{
             setfirstName(response.data.firstName);
             setlastName(response.data.lastName)
             setemail(response.data.email)
        }).catch((error)=>{
          console.log(error);
          
        })
      }

    },[id])
    
    const handleFirstName = (e)=>{
           setfirstName(e.target.value)
    }

    const handleLastName = (e)=>{
           setlastName(e.target.value)
    }
    const handleemail = (e)=>{
           setemail(e.target.value)
    }


    const saveEmployee =(e)=>{
      e.preventDefault();

      if(validateForm()){
        const employee ={firstName,lastName,email};

        if(id){
          updateEmployee(id,employee).then((response)=>{
            console.log(response.data);
            navigator('/employee')
            
          }).catch((error)=>{
            console.log(error);
            
          })
        }else{
      createEmployee(employee).then((response)=>{
        console.log(response.data);
        navigator('/employee')
        
      })
    }

      }
      
      
    }


    const validateForm = ()=>{
      let valid =true;
  
      const errorCopy ={...error}

      if(firstName.trim()){
        errorCopy.firstName=''
      }else{
        errorCopy.firstName='first name required'
        valid=false;
      }

      if(lastName.trim()){
        errorCopy.lastName=''
      }else{
        errorCopy.lastName='Last name required'
        valid=false;
      }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email.trim()) {
    errorCopy.email = 'Email is required'
    valid = false;
  } else if (!emailRegex.test(email.trim())) {
    errorCopy.email = 'Enter a valid email address'
    valid = false;
  } else {
    errorCopy.email = ''
  }

      setError(errorCopy);

      return valid
    }


    const pageTittle = ()=>{
      if(id){
        return <h1 className="text-3xl font-bold text-center mb-7">
          update Employee
        </h1>
      }else{
        return <h1 className="text-3xl font-bold text-center mb-7">
          Add Employee
        </h1>
      }
    }



  return (
    <div className=" bg-white flex justify-center pt-12 mt-10">

      <div className="w-118.75 border border-gray-300 rounded-md shadow-sm p-5">

        {pageTittle()}

        <form>

          <div className="mb-3">
            <label className="block text-base font-medium mb-2">
              First Name :
            </label>

            <input
              type="text"
              placeholder="Enter first name"
              value={firstName}
              onChange={handleFirstName}
              className={`w-full h-10 px-3 border rounded-md text-base outline-none
                         focus:ring-1
                         ${error.firstName
                           ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                           : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'
                         }`}
            />

            {error.firstName && (
              <p className="text-sm text-red-600 mt-1">{error.firstName}</p>
            )}
          </div>

          <div className="mb-3">
            <label className="block text-base font-medium mb-2">
              Last Name :
            </label>

            <input
              type="text"
              placeholder="Enter last name"
              value={lastName}
              onChange={handleLastName}
              className={`w-full h-10 px-3 border rounded-md text-base outline-none
                         focus:ring-1
                         ${error.lastName
                           ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                           : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'
                         }`}
            />

            {error.lastName && (
              <p className="text-sm text-red-600 mt-1">{error.lastName}</p>
            )}
          </div>

          <div className="mb-3">
            <label className="block text-base font-medium mb-2">
              Email Id :
            </label>

            <input
              type='email'
              placeholder="Enter email Id"
              value={email}
              onChange={handleemail}
              className={`w-full h-10 px-3 border rounded-md text-base outline-none
                         focus:ring-1
                         ${error.email
                           ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                           : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'
                         }`}
            />

            {error.email && (
              <p className="text-sm text-red-600 mt-1">{error.email}</p>
            )}
          </div>

          <button
            type="submit"
            onClick={saveEmployee}
            className="bg-green-700 hover:bg-green-800 text-white
                       font-medium px-3 py-2 rounded-md
                       border border-green-800"
          >
            Submit
          </button>

        </form>
      </div>

    </div>
  )
}

export default AddEmployee