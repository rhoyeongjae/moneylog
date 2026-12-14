
package com.moneylog.moneylog;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class MoneylogApplication {

    public static void main(String[] args) {

        // 환경 변수 전달 여부 확인
        System.out.println("DB_USERNAME: " + System.getenv("DB_USERNAME"));
        System.out.println("DB_PASSWORD 설정 여부: "
                + (System.getenv("DB_PASSWORD") != null));

        // Spring Boot 실행
        SpringApplication.run(MoneylogApplication.class, args);
    }

}
