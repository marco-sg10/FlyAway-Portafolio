package utec.week07.solution.flights;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import utec.week07.solution.flights.domain.Flight;
import utec.week07.solution.flights.domain.FlightService;
import utec.week07.solution.flights.domain.FlightSearchDTO;

import java.time.LocalDateTime;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
public class FlightServiceTest {

    @Autowired
    private FlightService flightService;

    @Test
    public void testSearchFlights_AllFlights() {
        FlightSearchDTO searchDTO = new FlightSearchDTO();
        var result = flightService.search(searchDTO);
        
        assertNotNull(result);
        assertNotNull(result.getItems());
        assertTrue(result.getItems().size() > 0);
    }

    @Test
    public void testSearchFlights_ByAirline() {
        FlightSearchDTO searchDTO = new FlightSearchDTO();
        searchDTO.setAirlineName("LATAM");
        var result = flightService.search(searchDTO);
        
        assertNotNull(result);
        assertNotNull(result.getItems());
        assertTrue(result.getItems().stream().allMatch(f -> f.getAirlineName().toLowerCase().contains("latam")));
    }

    @Test
    public void testSearchFlights_ByFlightNumber() {
        FlightSearchDTO searchDTO = new FlightSearchDTO();
        searchDTO.setFlightNumber("LA");
        var result = flightService.search(searchDTO);
        
        assertNotNull(result);
        assertNotNull(result.getItems());
        assertTrue(result.getItems().stream().allMatch(f -> f.getFlightNumber().toLowerCase().contains("la")));
    }
}
