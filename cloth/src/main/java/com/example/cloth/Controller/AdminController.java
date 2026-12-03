package com.example.cloth.Controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.cloth.Repository.UserRepository;

@RestController 
@RequestMapping ("/api/admin")
public class AdminController {
    
    private final UserRepository users;

    public AdminController(UserRepository users) {
        this.users = users;
    }

    @GetMapping ("/summary")
    public AdminSummary summary() {
        return new AdminSummary(users.count());
    }

    public record AdminSummary(long totalUsers) {}
}
