package com.example.demo.controller;

import com.example.demo.dto.CustomerDTO;
import com.example.demo.service.CustomerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/customers")
@CrossOrigin(origins = "http://localhost:3000")
public class CustomerController {

    @Autowired
    private CustomerService service;

    @GetMapping
    public List<CustomerDTO> getAll(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String inn,
            @RequestParam(defaultValue = "customer_name") String sortBy,
            @RequestParam(defaultValue = "ASC") String direction) {
        return service.getAllFilteredSorted(name, inn, sortBy, direction);
    }

    @GetMapping("/{code}")
    public CustomerDTO getByCode(@PathVariable String code) {
        return service.getByCode(code);
    }

    @PostMapping
    public void create(@RequestBody CustomerDTO dto) {
        service.create(dto);
    }

    @PutMapping
    public void update(@RequestBody CustomerDTO dto) {
        service.update(dto);
    }

    @DeleteMapping("/{code}")
    public void delete(@PathVariable String code) {
        service.delete(code);
    }
}