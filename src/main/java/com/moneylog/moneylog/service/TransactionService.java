
package com.moneylog.moneylog.service;

import com.moneylog.moneylog.dto.TransactionRequest;
import com.moneylog.moneylog.entity.Transaction;
import com.moneylog.moneylog.repository.TransactionRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

import java.util.List;

@Service
public class TransactionService {

    private final TransactionRepository repository;

    public TransactionService(TransactionRepository repository) {
        this.repository = repository;
    }

    // 거래 등록
    public Transaction create(TransactionRequest request) {
        Transaction transaction = new Transaction();

        transaction.setType(request.type());
        transaction.setCategory(request.category());
        transaction.setAmount(request.amount());
        transaction.setDescription(request.description());
        transaction.setTransactionDate(request.transactionDate());

        return repository.save(transaction);
    }

    // 전체 거래 조회
    public List<Transaction> findAll() {
        return repository.findAll();
    }

    // 거래 수정
    public Transaction update(Long id, TransactionRequest request) {
        Transaction transaction = repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "거래를 찾을 수 없습니다."
                ));

        transaction.setType(request.type());
        transaction.setCategory(request.category());
        transaction.setAmount(request.amount());
        transaction.setDescription(request.description());
        transaction.setTransactionDate(request.transactionDate());

        return repository.save(transaction);
    }

    // 거래 삭제
    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "거래를 찾을 수 없습니다."
            );
        }

        repository.deleteById(id);
    }
}
