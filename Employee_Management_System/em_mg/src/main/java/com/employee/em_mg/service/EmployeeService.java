package com.employee.em_mg.service;

import com.employee.em_mg.dto.EmployeeDto;
import com.employee.em_mg.entity.Employee;
import com.employee.em_mg.exception.ResourceNotFoundException;
import com.employee.em_mg.mapper.EmployeeMapper;
import com.employee.em_mg.repository.EmployeeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class EmployeeService {

    private final EmployeeRepository employeeRepository;


    public EmployeeDto creatEmployee(EmployeeDto employeeDto){

        Employee employee= EmployeeMapper.mapToEmployee(employeeDto);
        Employee savedEmployee = employeeRepository.save(employee);
        return EmployeeMapper.mapToEmployeeDto(savedEmployee);

    }

    public EmployeeDto getEmployeeById(Long id){

        Employee employee =employeeRepository.findById(id).orElseThrow(()->new ResourceNotFoundException("employee not found"));
        return EmployeeMapper.mapToEmployeeDto(employee);
    }

    public List<EmployeeDto> getAllEmployee(){

        return employeeRepository.findAll()
                .stream()
                .map(EmployeeMapper ::mapToEmployeeDto )
                .toList();

    }

    public EmployeeDto updateEmployee(Long id, EmployeeDto employeeDetails){
        Employee employee = employeeRepository.findById(id).orElseThrow(()->new ResourceNotFoundException("employee Not found"));

        employee.setFirstName(employeeDetails.getFirstName());
        employee.setLastName(employeeDetails.getLastName());
        employee.setEmail(employeeDetails.getEmail());

       EmployeeDto employeeDto = EmployeeMapper.mapToEmployeeDto(employeeRepository.save(employee));
       return employeeDto;
}

public void deleteEmployee(Long id){
        Employee delEmployee = employeeRepository.findById(id).orElseThrow(()-> new ResourceNotFoundException("Employee not found"));
        employeeRepository.deleteById(id);
}
    }
