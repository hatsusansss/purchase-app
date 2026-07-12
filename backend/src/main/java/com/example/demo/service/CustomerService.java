package com.example.demo.service;

import com.example.demo.dto.CustomerDTO;
import com.example.demo.repository.CustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CustomerService {

    @Autowired
    private CustomerRepository repository;

    public List<CustomerDTO> getAll() {
        return repository.findAll();
    }

    public List<CustomerDTO> getAllFilteredSorted(String name, String inn, String sortBy, String direction) {
        return repository.findFilteredSorted(name, inn, sortBy, direction);
    }

    public CustomerDTO getByCode(String code) {
        return repository.findByCode(code);
    }

    public void create(CustomerDTO dto) {
        repository.insert(dto);
    }

    public void update(CustomerDTO dto) {
        repository.update(dto);
    }

    public void delete(String code) {
        repository.delete(code);
    }
}