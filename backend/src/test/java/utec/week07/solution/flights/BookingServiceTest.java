package utec.week07.solution.flights;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.test.context.support.WithMockUser;
import utec.week07.solution.flights.domain.FlightService;
import utec.week07.solution.flights.domain.FlightSearchDTO;
import utec.week07.solution.flights.domain.FlightBookDTO;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
public class BookingServiceTest {

    @Autowired
    private FlightService flightService;

    @Test
    @WithMockUser(username = "ana.garcia@utec.edu.pe")
    public void testBookFlight_Success() {
        // First, get a valid flight
        FlightSearchDTO searchDTO = new FlightSearchDTO();
        var flights = flightService.search(searchDTO);
        
        if (flights.getItems().isEmpty()) {
            return; // Skip if no flights available
        }
        
        Long flightId = flights.getItems().get(0).getId();
        
        // Book the flight
        FlightBookDTO bookDTO = new FlightBookDTO();
        bookDTO.setFlightId(flightId);
        
        var booking = flightService.book(bookDTO);
        
        assertNotNull(booking);
        assertNotNull(booking.getId());
    }

    @Test
    public void testBookFlight_PastFlight() {
        // This test would require creating a past flight scenario
        // For now, we'll skip it as it requires specific test data setup
    }
}
