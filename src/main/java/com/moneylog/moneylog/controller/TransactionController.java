
package com.moneylog.moneylog.controller;

import com.moneylog.moneylog.dto.TransactionRequest;
import com.moneylog.moneylog.entity.Transaction;
import com.moneylog.moneylog.service.TransactionService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

    private final TransactionService service;

    public TransactionController(TransactionService service) {
        this.service = service;
    }

    // 거래 등록
    @PostMapping
    public Transaction create(@RequestBody TransactionRequest request) {
        return service.create(request);
    }

    // 전체 거래 조회
    @GetMapping
    public List<Transaction> findAll() {
        return service.findAll();
    }

    // 거래 수정
    @PutMapping("/{id}")
    public Transaction update(
            @PathVariable Long id,
            @RequestBody TransactionRequest request
    ) {
        return service.update(id, request);
    }

    // 거래 삭제
    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id) {
        service.delete(id);
        return "거래가 삭제되었습니다.";
    }
}
