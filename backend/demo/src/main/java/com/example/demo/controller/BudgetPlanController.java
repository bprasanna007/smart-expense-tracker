package com.example.demo.controller;

import com.example.demo.entity.BudgetPlan;

import com.example.demo.repository.BudgetPlanRepository;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/budget")
@CrossOrigin("*")

public class BudgetPlanController {

    @Autowired

    private BudgetPlanRepository
            budgetPlanRepository;

    // SAVE PLAN

    @PostMapping

    public BudgetPlan saveBudgetPlan(

            @RequestBody
            BudgetPlan budgetPlan
    ) {

        return budgetPlanRepository
                .save(budgetPlan);
    }

    // GET ALL BUDGETS

    @GetMapping

    public List<BudgetPlan>
    getAllBudgetPlans() {

        return budgetPlanRepository
                .findAll();
    }

    // GET USER BUDGETS

    @GetMapping("/{email}")

    public List<BudgetPlan>
    getUserBudgetPlans(

            @PathVariable
            String email
    ) {

        return budgetPlanRepository
                .findByUserEmail(
                        email
                );
    }
}