
package com.moneylog.moneylog.controller;

import com.moneylog.moneylog.dto.TransactionRequest;
import com.moneylog.moneylog.entity.Transaction;
import com.moneylog.moneylog.service.TransactionService;
import jakarta.servlet.http.HttpSession;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

import static org.springframework.http.HttpStatus.UNAUTHORIZED;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

    private final TransactionService service;

    public TransactionController(TransactionService service) {
        this.service = service;
    }

    // 로그인 회원 ID 확인
    private Long getLoginUserId(HttpSession session) {
        Long userId = (Long) session.getAttribute("loginUserId");

        if (userId == null) {
            throw new ResponseStatusException(
                    UNAUTHORIZED, "로그인이 필요합니다."
            );
        }

        return userId;
    }

    // 거래 등록
    @PostMapping
    public Transaction create(
            @RequestBody TransactionRequest request,
            HttpSession session
    ) {
        return service.create(request, getLoginUserId(session));
    }

    // 로그인 회원의 거래 조회
    @GetMapping
    public List<Transaction> findAll(HttpSession session) {
        return service.findAll(getLoginUserId(session));
    }

    // 거래 수정
    @PutMapping("/{id}")
    public Transaction update(
            @PathVariable Long id,
            @RequestBody TransactionRequest request,
            HttpSession session
    ) {
        return service.update(
                id, request, getLoginUserId(session)
        );
    }

    // 거래 삭제
    @DeleteMapping("/{id}")
    public String delete(
            @PathVariable Long id,
            HttpSession session
    ) {
        service.delete(id, getLoginUserId(session));
        return "거래가 삭제되었습니다.";
    }
}
