package com.example.demo.service;

import com.example.demo.dto.LotDTO;
import com.example.demo.repository.LotRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LotService {

    @Autowired
    private LotRepository repository;

    public List<LotDTO> getAll() {
        return repository.findAll();
    }

    public List<LotDTO> getAllFilteredSorted(String lotName, String customerCode, String sortBy, String direction) {
        return repository.findFilteredSorted(lotName, customerCode, sortBy, direction);
    }

    public LotDTO getById(Integer id) {
        return repository.findById(id);
    }

    public void create(LotDTO dto) {
        repository.insert(dto);
    }

    public void update(LotDTO dto) {
        repository.update(dto);
    }

    public void delete(Integer id) {
        repository.delete(id);
    }
}