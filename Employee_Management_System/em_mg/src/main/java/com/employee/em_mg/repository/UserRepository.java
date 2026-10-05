package com.employee.em_mg.repository;

import com.employee.em_mg.entity.Users;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<Users, String> {

    @Override
    Optional<Users> findById(String s);
}
