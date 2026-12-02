package utec.week07.solution.auth;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import utec.week07.solution.users.domain.User;
import utec.week07.solution.users.infrastructure.UserRepository;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
public class AuthServiceTest {

    @Autowired
    private AuthService authService;

    @Autowired
    private UserRepository userRepository;

    @Test
    public void testLoadUserByUsername_Success() {
        // This test assumes sample data is loaded by DataInitializer
        UserDetails userDetails = authService.loadUserByUsername("ana.garcia@utec.edu.pe");
        
        assertNotNull(userDetails);
        assertEquals("ana.garcia@utec.edu.pe", userDetails.getUsername());
        assertTrue(userDetails.getAuthorities().stream().anyMatch(a -> a.getAuthority().equals("USER")));
    }

    @Test
    public void testLoadUserByUsername_NotFound() {
        assertThrows(UsernameNotFoundException.class, () -> {
            authService.loadUserByUsername("nonexistent@example.com");
        });
    }
}
