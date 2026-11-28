package com.bit235.wikiapp.service;

import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class AuthService {

    // In-memory user store (username -> password)
    private final Map<String, String> users = new HashMap<>();

    public AuthService() {
        users.put("admin", "admin123");
        users.put("wiki", "wiki2024");
        users.put("john", "password1");
    }

    public boolean authenticate(String username, String password) {
        if (username == null || password == null) {
            return false;
        }
        String stored = users.get(username.trim());
        return stored != null && stored.equals(password);
    }
}
