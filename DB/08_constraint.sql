# MySQL 제약조건(Constraint) 실습

## 학습 목표

이번 시간에는 데이터의 무결성을 유지하기 위한 다양한 제약조건(Constraint)을 학습한다.

학습 내용

- PRIMARY KEY
- AUTO_INCREMENT
- NOT NULL
- UNIQUE
- DEFAULT
- CHECK
- FOREIGN KEY

---

# 1. 실습용 데이터베이스 생성

```sql
CREATE DATABASE constraint_db;
USE constraint_db;
```

---

# 2. NOT NULL

## NOT NULL이란?

NOT NULL 제약조건은 해당 컬럼에 반드시 값이 입력되어야 함을 의미한다.

### 테이블 생성

```sql
CREATE TABLE member (
    member_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(30) NOT NULL,
    age INT
);
```

### 데이터 추가 (성공)

```sql
INSERT INTO member(name, age)
VALUES('홍길동', 20);
```

### 조회

```sql
SELECT * FROM member;
```

### 결과

|member_id|name|age|
|---|---|---|
|1|홍길동|20|

### 데이터 추가 (실패)

```sql
INSERT INTO member(age)
VALUES(30);
```

### 오류

```
Field 'name' doesn't have a default value
```

### 이유

name 컬럼은 NOT NULL이므로 반드시 값을 입력해야 한다.

---

### 실습

다음 SQL은 성공할까?

```sql
INSERT INTO member(name)
VALUES('김철수');
```

정답 : 성공

age는 NULL을 허용하기 때문이다.

---

# 3. DEFAULT

## DEFAULT란?

값을 입력하지 않았을 경우 기본값을 자동으로 저장한다.

### 테이블 생성

```sql
CREATE TABLE employee (
    emp_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(30),
    dept VARCHAR(30) DEFAULT '미정'
);
```

### 데이터 추가

```sql
INSERT INTO employee(name)
VALUES('이영희');
```

조회

```sql
SELECT * FROM employee;
```

결과

|emp_id|name|dept|
|---|---|---|
|1|이영희|미정|

---

### 직접 값을 입력하는 경우

```sql
INSERT INTO employee(name, dept)
VALUES('김철수', '개발팀');
```

조회

```sql
SELECT * FROM employee;
```

---

### 실습

다음 데이터를 추가해보세요.

```
박민수 (부서 입력 안함)

최지은 (인사팀)

강동원 (개발팀)
```

---

# 4. UNIQUE

## UNIQUE란?

중복된 값을 저장할 수 없다.

회원 이메일처럼 중복되면 안 되는 데이터에 사용한다.

### 테이블 생성

```sql
CREATE TABLE account (
    account_id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(100) UNIQUE,
    password VARCHAR(30)
);
```

### 성공

```sql
INSERT INTO account(email, password)
VALUES('aaa@test.com', '1111');
```

### 실패

```sql
INSERT INTO account(email, password)
VALUES('aaa@test.com', '2222');
```

오류

```
Duplicate entry
```

### 조회

```sql
SELECT * FROM account;
```

---

### 실습

다른 이메일 주소로 회원을 2명 추가해보세요.

---

# 5. PRIMARY KEY

## PRIMARY KEY란?

테이블에서 각 행을 구분하는 고유한 값이다.

특징

- 중복 불가
- NULL 불가

### 테이블 생성

```sql
CREATE TABLE product (
    product_id INT PRIMARY KEY,
    product_name VARCHAR(30)
);
```

### 성공

```sql
INSERT INTO product
VALUES(1, '노트북');
```

### 실패 (중복)

```sql
INSERT INTO product
VALUES(1, '마우스');
```

### 실패 (NULL)

```sql
INSERT INTO product
VALUES(NULL, '키보드');
```

### 조회

```sql
SELECT * FROM product;
```

---

## PRIMARY KEY와 UNIQUE 비교

|구분|PRIMARY KEY|UNIQUE|
|---|---|---|
|중복 허용|❌|❌|
|NULL 허용|❌|⭕|
|개수|1개|여러 개 가능|

---

# 6. AUTO_INCREMENT

## AUTO_INCREMENT란?

숫자를 자동으로 1씩 증가시켜 저장한다.

### 테이블 생성

```sql
CREATE TABLE board (
    board_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(100)
);
```

### 데이터 추가

```sql
INSERT INTO board(title)
VALUES('첫 번째 글');

INSERT INTO board(title)
VALUES('두 번째 글');

INSERT INTO board(title)
VALUES('세 번째 글');
```

조회

```sql
SELECT * FROM board;
```

결과

|board_id|title|
|---|---|
|1|첫 번째 글|
|2|두 번째 글|
|3|세 번째 글|

---

# 7. CHECK

## CHECK란?

조건을 만족하는 데이터만 저장할 수 있다.

### 테이블 생성

```sql
CREATE TABLE score (
    student_name VARCHAR(30),
    score INT CHECK(score BETWEEN 0 AND 100)
);
```

### 성공

```sql
INSERT INTO score
VALUES('홍길동', 95);
```

### 실패

```sql
INSERT INTO score
VALUES('김철수', 120);
```

### 실패

```sql
INSERT INTO score
VALUES('이영희', -10);
```

### 조회

```sql
SELECT * FROM score;
```

---

### 실습

다음을 입력해보세요.

```
90점

50점

101점

-5점
```

성공하는 것과 실패하는 것을 확인해보세요.

---

# 8. FOREIGN KEY

## FOREIGN KEY란?

다른 테이블의 PRIMARY KEY를 참조하는 제약조건이다.

---

## 부모 테이블 생성

```sql
CREATE TABLE department (
    dept_id INT PRIMARY KEY,
    dept_name VARCHAR(30)
);
```

### 데이터 추가

```sql
INSERT INTO department
VALUES
(10, '개발팀'),
(20, '인사팀'),
(30, '영업팀');
```

조회

```sql
SELECT * FROM department;
```

---

## 자식 테이블 생성

```sql
CREATE TABLE employee2 (
    emp_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(30),
    dept_id INT,
    FOREIGN KEY(dept_id)
    REFERENCES department(dept_id)
);
```

---

### 성공

```sql
INSERT INTO employee2(name, dept_id)
VALUES('홍길동', 10);
```

### 실패

```sql
INSERT INTO employee2(name, dept_id)
VALUES('김철수', 100);
```

오류

```
Cannot add or update a child row
```

### 이유

부서번호 100이 존재하지 않기 때문이다.

---

### 조회

```sql
SELECT * FROM employee2;
```

---

# 부모 데이터 삭제

```sql
DELETE FROM department
WHERE dept_id = 10;
```

실패

왜?

employee2 테이블에서 사용 중인 부서번호이기 때문이다.

---

## 직원을 먼저 삭제

```sql
DELETE FROM employee2
WHERE dept_id = 10;
```

이후

```sql
DELETE FROM department
WHERE dept_id = 10;
```

성공

---

# ON DELETE CASCADE

부모를 삭제하면 자식도 함께 삭제된다.

```sql
CREATE TABLE employee3 (
    emp_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(30),
    dept_id INT,
    FOREIGN KEY(dept_id)
    REFERENCES department(dept_id)
    ON DELETE CASCADE
);
```

---

# ON DELETE SET NULL

부모가 삭제되면 자식의 FK가 NULL이 된다.

```sql
CREATE TABLE employee4 (
    emp_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(30),
    dept_id INT,
    FOREIGN KEY(dept_id)
    REFERENCES department(dept_id)
    ON DELETE SET NULL
);
```

---

# 종합 실습

## 쇼핑몰 데이터베이스 설계

### category 테이블

조건

- category_id : PRIMARY KEY
- category_name : NOT NULL

```sql
CREATE TABLE category (
    category_id INT PRIMARY KEY,
    category_name VARCHAR(50) NOT NULL
);
```

---

### product 테이블

조건

- product_id : AUTO_INCREMENT + PRIMARY KEY
- product_name : NOT NULL
- price : 0 이상
- stock : 기본값 0
- category_id : FOREIGN KEY

```sql
CREATE TABLE product2 (
    product_id INT AUTO_INCREMENT PRIMARY KEY,
    product_name VARCHAR(100) NOT NULL,
    price INT CHECK(price >= 0),
    stock INT DEFAULT 0,
    category_id INT,
    FOREIGN KEY(category_id)
    REFERENCES category(category_id)
);
```

---

# 종합 실습 문제

### 문제 1

카테고리를 3개 등록하세요.

```
1 식품

2 전자제품

3 의류
```

---

### 문제 2

상품을 5개 등록하세요.

---

### 문제 3

존재하지 않는 category_id로 상품을 등록해보세요.

실패하는지 확인하세요.

---

### 문제 4

가격을 -1000으로 등록해보세요.

CHECK 제약조건이 동작하는지 확인하세요.

---

### 문제 5

상품명을 입력하지 않고 등록해보세요.

NOT NULL 제약조건이 동작하는지 확인하세요.

---

### 문제 6

같은 PRIMARY KEY를 등록해보세요.

---

### 문제 7

같은 이메일을 등록해보세요.

UNIQUE 제약조건이 동작하는지 확인하세요.

---

### 문제 8

부모(category)를 삭제해보세요.

FOREIGN KEY 때문에 삭제되지 않는지 확인하세요.

---

### 문제 9

ON DELETE CASCADE를 적용한 후 다시 부모를 삭제해보세요.

자식 데이터까지 삭제되는지 확인하세요.

---

# 핵심 정리

|제약조건|설명|
|---|---|
|PRIMARY KEY|중복 불가 + NULL 불가|
|FOREIGN KEY|다른 테이블의 PRIMARY KEY 참조|
|NOT NULL|NULL 입력 금지|
|UNIQUE|중복 입력 금지|
|DEFAULT|기본값 자동 입력|
|CHECK|조건을 만족하는 데이터만 저장|
|AUTO_INCREMENT|숫자를 자동 증가|

---

# 오늘 배운 내용

✔ NOT NULL : 반드시 입력해야 하는 데이터

✔ DEFAULT : 값을 입력하지 않으면 기본값 사용

✔ UNIQUE : 중복 허용 안 함

✔ PRIMARY KEY : 행을 대표하는 유일한 값

✔ AUTO_INCREMENT : 번호 자동 증가

✔ CHECK : 조건에 맞는 데이터만 저장

✔ FOREIGN KEY : 부모 테이블과의 관계를 유지하는 제약조건