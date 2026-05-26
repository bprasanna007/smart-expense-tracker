package com.example.demo.repository;

import com.example.demo.entity.BudgetPlan;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BudgetPlanRepository

        extends JpaRepository<
        BudgetPlan,
        Long
        > {

    List<BudgetPlan>
    findByUserEmail(
            String userEmail
    );
}