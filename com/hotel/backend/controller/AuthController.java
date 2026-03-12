package com.hotel.backend.controller;

import com.hotel.backend.model.User;
import com.hotel.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;

import java.util.HashMap;
import java.util.Map;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private UserRepository userRepo;

    private final String CAPTCHA_SECRET_KEY = "6LeJJjUrAAAAAI2K-8mn5BaUGuXKjv0Xi07SOzaW\r\n"
    		+ "";  // Replace with your actual secret key
    private final String CAPTCHA_VERIFY_URL = "https://www.google.com/recaptcha/api/siteverify";

    @PostMapping("/signup")
    public String signup(@RequestBody User user) {
        if (userRepo.findByEmail(user.getEmail()) != null) {
            return "Email already exists!";
        }
        userRepo.save(user);
        return "Signup successful!";
    }

    @PostMapping("/login")
    public String login(@RequestBody User user, @RequestParam String captchaResponse) {
        // Step 1: Verify CAPTCHA response
        boolean isCaptchaValid = verifyCaptcha(captchaResponse);
        if (!isCaptchaValid) {
            return "CAPTCHA verification failed!";
        }

        // Step 2: Perform login validation
        User existing = userRepo.findByEmail(user.getEmail());
        if (existing == null || !existing.getPassword().equals(user.getPassword())) {
            return "Invalid email or password!";
        }

        return "Login successful!";
    }

    private boolean verifyCaptcha(String captchaResponse) {
        // Step 3: Prepare request for CAPTCHA verification with Google
        RestTemplate restTemplate = new RestTemplate();
        String verifyUrl = CAPTCHA_VERIFY_URL + "?secret=" + CAPTCHA_SECRET_KEY + "&response=" + captchaResponse;

        HttpHeaders headers = new HttpHeaders();
        HttpEntity<String> entity = new HttpEntity<>(headers);
        ResponseEntity<Map> response = restTemplate.exchange(verifyUrl, org.springframework.http.HttpMethod.POST, entity, Map.class);

        Map<String, Object> responseBody = response.getBody();
        return responseBody != null && (boolean) responseBody.get("success");
    }
}

