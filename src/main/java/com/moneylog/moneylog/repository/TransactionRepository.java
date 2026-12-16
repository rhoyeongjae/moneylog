
package com.moneylog.moneylog.repository;

import com.moneylog.moneylog.entity.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface TransactionRepository
        extends JpaRepository<Transaction, Long> {

    // 회원별 거래 내역 조회
    List<Transaction> findAllByUserId(Long userId);

    // 회원별 거래 내역 하나 조회
    Optional<Transaction> findByIdAndUserId(Long id, Long userId);
}
