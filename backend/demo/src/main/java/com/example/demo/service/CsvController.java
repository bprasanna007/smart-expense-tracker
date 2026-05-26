package com.example.demo.controller;

import com.example.demo.service.CsvService;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.web.bind.annotation.*;

import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/csv")
@CrossOrigin("*")

public class CsvController {

    @Autowired
    private CsvService csvService;

    @PostMapping("/upload")

    public String uploadCsv(
            @RequestParam("file")
            MultipartFile file
    ) {

        csvService.importCsv(file);

        return "CSV Imported Successfully ✅";
    }
}