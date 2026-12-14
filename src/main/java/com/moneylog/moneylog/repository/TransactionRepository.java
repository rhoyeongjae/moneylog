
package com.moneylog.moneylog.repository;

import com.moneylog.moneylog.entity.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TransactionRepository
        extends JpaRepository<Transaction, Long> {
}
