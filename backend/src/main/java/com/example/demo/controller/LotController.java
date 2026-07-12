package com.example.demo.controller;

import com.example.demo.dto.LotDTO;
import com.example.demo.service.LotService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/lots")
@CrossOrigin(origins = "http://localhost:3000")
public class LotController {

    @Autowired
    private LotService service;

    @GetMapping
    public List<LotDTO> getAll(
            @RequestParam(required = false) String lotName,
            @RequestParam(required = false) String customerCode,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "ASC") String direction) {
        return service.getAllFilteredSorted(lotName, customerCode, sortBy, direction);
    }

    @GetMapping("/{id}")
    public LotDTO getById(@PathVariable Integer id) {
        return service.getById(id);
    }

    @PostMapping
    public void create(@RequestBody LotDTO dto) {
        service.create(dto);
    }

    @PutMapping
    public void update(@RequestBody LotDTO dto) {
        service.update(dto);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id) {
        service.delete(id);
    }
}