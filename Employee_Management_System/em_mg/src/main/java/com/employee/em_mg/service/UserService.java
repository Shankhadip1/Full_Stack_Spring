package com.employee.em_mg.service;

import com.employee.em_mg.dto.LoginDto;
import com.employee.em_mg.entity.Users;
import com.employee.em_mg.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public Users createUser(Users user) {
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        return userRepository.save(user);

    }

    public Boolean loginUser(LoginDto loginDto) {

        Optional<Users> user = userRepository.findById(loginDto.getUserId());

        if (user.isEmpty()) {
            return false;
        }

        return passwordEncoder.matches(loginDto.getPassword(), user.get().getPassword());
    }
}
