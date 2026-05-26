package com.example.demo.service;

import com.example.demo.entity.Transaction;
import com.example.demo.repository.TransactionRepository;

import com.opencsv.CSVReader;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import org.springframework.web.multipart.MultipartFile;

import java.io.InputStreamReader;
import java.time.LocalDate;

@Service

public class CsvService {

    @Autowired
    private TransactionRepository
            transactionRepository;

    public void importCsv(
            MultipartFile file
    ) {

        try {

            CSVReader reader =
                    new CSVReader(
                            new InputStreamReader(
                                    file.getInputStream()
                            )
                    );

            String[] line;

            // Skip CSV Header
            reader.readNext();

            while (
                    (line = reader.readNext())
                            != null
            ) {

                Transaction transaction =
                        new Transaction();

                transaction.setTitle(
                        line[0]
                );

                transaction.setAmount(
                        Double.parseDouble(
                                line[1]
                        )
                );

                transaction.setCategory(
                        line[2]
                );

                transaction.setType(
                        line[3]
                );

                transaction.setDate(
                        LocalDate.parse(
                                line[4]
                        )
                );

                transactionRepository.save(
                        transaction
                );
            }

        } catch (Exception e) {

            e.printStackTrace();
        }
    }
}