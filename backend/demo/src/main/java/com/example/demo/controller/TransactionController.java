package com.example.demo.controller;

import com.example.demo.entity.Transaction;
import com.example.demo.repository.TransactionRepository;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/transactions")
@CrossOrigin("*")

public class TransactionController {

    @Autowired
    private TransactionRepository
            transactionRepository;

    // ADD TRANSACTION

    @PostMapping

    public Transaction addTransaction(
            @RequestBody
            Transaction transaction
    ) {

        return transactionRepository
                .save(transaction);
    }

    // GET ALL TRANSACTIONS

    @GetMapping

    public List<Transaction>
    getAllTransactions() {

        return transactionRepository
                .findAll();
    }

    // DELETE TRANSACTION

    @DeleteMapping("/{id}")

    public String deleteTransaction(
            @PathVariable Long id
    ) {

        transactionRepository
                .deleteById(id);

        return "Transaction Deleted ✅";
    }

    // UPDATE TRANSACTION

    @PutMapping("/{id}")

    public Transaction updateTransaction(

            @PathVariable Long id,

            @RequestBody
            Transaction updatedTransaction
    ) {

        Transaction transaction =

                transactionRepository
                        .findById(id)
                        .orElse(null);

        if (transaction != null) {

            transaction.setTitle(
                    updatedTransaction
                            .getTitle()
            );

            transaction.setAmount(
                    updatedTransaction
                            .getAmount()
            );

            transaction.setCategory(
                    updatedTransaction
                            .getCategory()
            );

            transaction.setType(
                    updatedTransaction
                            .getType()
            );

            transaction.setDate(
                    updatedTransaction
                            .getDate()
            );

            return transactionRepository
                    .save(transaction);
        }

        return null;
    }
}