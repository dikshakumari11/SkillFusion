package com.skillfusion.controller;

import com.skillfusion.algorithm.UserMatch;
import com.skillfusion.dto.MatchRequest;
import com.skillfusion.service.MatchingService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/matching")
@CrossOrigin(origins = "*")
public class MatchingController {

    @Autowired
    private MatchingService matchingService;

    @PostMapping("/find")
    public ResponseEntity<List<UserMatch>> findMatches(@Valid @RequestBody MatchRequest request) {
        try {
            List<UserMatch> matches = matchingService.findMatches(request);
            return ResponseEntity.ok(matches);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
}
