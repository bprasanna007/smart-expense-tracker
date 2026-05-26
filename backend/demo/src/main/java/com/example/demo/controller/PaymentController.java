package com.example.demo.controller;

import com.razorpay.Order;
import com.razorpay.RazorpayClient;

import org.json.JSONObject;

import org.springframework.beans.factory.annotation.Value;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/payment")
@CrossOrigin("*")

public class PaymentController {

    @Value("${razorpay.key.id}")
    private String keyId;

    @Value("${razorpay.key.secret}")
    private String keySecret;

    @PostMapping("/create-order")

    public Object createOrder(
            @RequestParam int amount
    ) {

        try {

            RazorpayClient razorpay =

                    new RazorpayClient(
                            keyId,
                            keySecret
                    );

            JSONObject orderRequest =
                    new JSONObject();

            orderRequest.put(
                    "amount",
                    amount * 100
            );

            orderRequest.put(
                    "currency",
                    "INR"
            );

            orderRequest.put(
                    "receipt",
                    "txn_123456"
            );

            Order order =
                    razorpay.orders.create(
                            orderRequest
                    );

            return new JSONObject(
                    order.toString()
            ).toMap();

        } catch (Exception e) {

            e.printStackTrace();

            return "Error Creating Order";
        }
    }
}