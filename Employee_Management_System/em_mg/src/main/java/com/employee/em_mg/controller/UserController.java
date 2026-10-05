package com.employee.em_mg.controller;


import com.employee.em_mg.dto.LoginDto;
import com.employee.em_mg.entity.Users;
import com.employee.em_mg.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@CrossOrigin("*")
@RestController
@RequestMapping("/api/employees")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @PostMapping("/register")
    public ResponseEntity<Users> createEmployee(@RequestBody Users users){

        return new ResponseEntity<>(userService.createUser(users), HttpStatus.CREATED);
    }
    @PostMapping("/login")
    public Boolean loginUser(@RequestBody LoginDto loginDto){
        return userService.loginUser(loginDto);

    }
}
