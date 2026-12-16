
package com.moneylog.moneylog.service;

import com.moneylog.moneylog.dto.TransactionRequest;
import com.moneylog.moneylog.entity.Transaction;
import com.moneylog.moneylog.entity.User;
import com.moneylog.moneylog.repository.TransactionRepository;
import com.moneylog.moneylog.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

import static org.springframework.http.HttpStatus.*;

@Service
public class TransactionService {

    private final TransactionRepository repository;
    private final UserRepository userRepository;

    public TransactionService(
            TransactionRepository repository,
            UserRepository userRepository
    ) {
        this.repository = repository;
        this.userRepository = userRepository;
    }

    // 로그인 회원 확인
    private User getUser(Long userId) {
        return userRepository.findById(userId)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                UNAUTHORIZED, "로그인이 필요합니다."
                        ));
    }

    // 거래 등록
    public Transaction create(TransactionRequest request, Long userId) {
        User user = getUser(userId);

        Transaction transaction = new Transaction();
        transaction.setType(request.type());
        transaction.setCategory(request.category());
        transaction.setAmount(request.amount());
        transaction.setDescription(request.description());
        transaction.setTransactionDate(request.transactionDate());
        transaction.setUser(user);

        return repository.save(transaction);
    }

    // 회원별 거래 조회
    public List<Transaction> findAll(Long userId) {
        getUser(userId);
        return repository.findAllByUserId(userId);
    }

    // 거래 수정
    public Transaction update(
            Long id, TransactionRequest request, Long userId
    ) {
        getUser(userId);

        Transaction transaction = repository
                .findByIdAndUserId(id, userId)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                NOT_FOUND, "거래를 찾을 수 없습니다."
                        ));

        transaction.setType(request.type());
        transaction.setCategory(request.category());
        transaction.setAmount(request.amount());
        transaction.setDescription(request.description());
        transaction.setTransactionDate(request.transactionDate());

        return repository.save(transaction);
    }

    // 거래 삭제
    public void delete(Long id, Long userId) {
        getUser(userId);

        Transaction transaction = repository
                .findByIdAndUserId(id, userId)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                NOT_FOUND, "거래를 찾을 수 없습니다."
                        ));

        repository.delete(transaction);
    }
}
