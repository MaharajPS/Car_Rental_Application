package com.example.backend.config;

import java.io.IOException;
import java.util.Optional;

import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.stereotype.Component;

import com.example.backend.model.User;
import com.example.backend.repository.UserRepository;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class GoogleLoginSuccessHandler implements AuthenticationSuccessHandler {

    private final UserRepository userRepository;

    public GoogleLoginSuccessHandler(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public void onAuthenticationSuccess(HttpServletRequest request,
                                        HttpServletResponse response,
                                        Authentication authentication)
            throws IOException {

        OAuth2User oauthUser = (OAuth2User) authentication.getPrincipal();

        String email = oauthUser.getAttribute("email");
        String name = oauthUser.getAttribute("name");

        Optional<User> existing = userRepository.findByEmail(email);

        // ✅ Existing user
        if (existing.isPresent()) {
            Long userId = existing.get().getId();
            response.sendRedirect("http://localhost:3000/google-success?userId=" + userId);
            return;
        }

        // ✅ New user → create
        User newUser = new User();
        newUser.setName(name);
        newUser.setEmail(email);
        newUser.setPassword(null);
        newUser.setRole(User.Role.USER); // default USER
        newUser.setAuthProvider(User.AuthProvider.GOOGLE);

        User saved = userRepository.save(newUser);

        // ✅ send to choose role
        response.sendRedirect("http://localhost:3000/choose-role?userId=" + saved.getId());
    }
}
