
package com.moneylog.moneylog.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

public record TransactionRequest(
        String type,
        String category,
        BigDecimal amount,
        String description,
        LocalDate transactionDate
) {
}
