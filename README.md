# MoneyLog

개인의 수입과 지출을 기록하고 관리할 수 있는 가계부 웹 서비스입니다. 사용자가 거래 내역을 등록하고 조회하며, 수입과 지출을 한눈에 확인할 수 있도록 제작했습니다.

## 주요 기능
- 수입 및 지출 내역 등록
- 거래 내역 조회 및 삭제
- 총수입, 총지출, 잔액 자동 계산
- MySQL 데이터베이스를 활용한 거래 내역 저장
- 로그인 및 회원가입 기능

## 기술 스택
- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Java, Spring Boot
- **Database:** MySQL
- **ORM:** Spring Data JPA

## 프로젝트 구조
- `controller`: HTTP 요청 처리
- `service`: 거래 관련 비즈니스 로직
- `repository`: 데이터베이스 접근
- `entity`: 데이터베이스 테이블 매핑
- `static`: HTML, CSS, JavaScript 파일

## 실행 방법
1. MySQL에서 `moneylog` 데이터베이스 생성
2. 데이터베이스 접속 정보 설정
3. IntelliJ IDEA에서 Spring Boot 프로젝트 실행
4. 브라우저에서 `http://localhost:8080` 접속

## 개발 환경
- Java 
- IntelliJ IDEA
- Gradle
- MySQL