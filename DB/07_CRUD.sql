# MySQL DML(Data Manipulation Language) 실습

## 학습 목표

# 이번 시간에는 가장 많이 사용하는 SQL 명령어를 학습한다.

# 학습 내용

-- - CREATE TABLE
-- - INSERT
-- - UPDATE
-- - DELETE
-- - DROP TABLE
-- - TRUNCATE TABLE

---

# 1. 실습용 데이터베이스 생성

```sql
CREATE DATABASE school_db;

USE school_db;
```

---

# 2. CREATE TABLE

## CREATE TABLE이란?

테이블을 생성하는 명령어이다.

### 문법

```sql
CREATE TABLE 테이블명(
    컬럼명 자료형,
    컬럼명 자료형
);
```

---

## 학생 테이블 생성

```sql
CREATE TABLE student (

    student_id INT AUTO_INCREMENT PRIMARY KEY,

    name VARCHAR(30),

    age INT,

    major VARCHAR(50)

);
```

---

## 테이블 확인

```sql
SHOW TABLES;
```

---

## 구조 확인

```sql
DESC student;
```

---

## 조회

```sql
SELECT *
FROM student;
```

결과

```
Empty set
```

아직 데이터가 존재하지 않는다.

---

# 실습

직접 teacher 테이블을 생성해보자.

컬럼

```
teacher_id

name

subject
```

---

# 3. INSERT

## INSERT란?

테이블에 새로운 데이터를 추가하는 명령어이다.

### 문법

```sql
INSERT INTO 테이블명(컬럼...)

VALUES(값...);
```

---

## 학생 추가

```sql
INSERT INTO student(name, age, major)

VALUES('홍길동', 20, '컴퓨터공학');
```

조회

```sql
SELECT *
FROM student;
```

결과

|student_id|name|age|major|
|---|---|---|---|
|1|홍길동|20|컴퓨터공학|

---

## 여러 행 추가

```sql
INSERT INTO student(name, age, major)

VALUES

('김철수',22,'전자공학'),

('이영희',21,'경영학'),

('박민수',24,'컴퓨터공학');
```

조회

```sql
SELECT *
FROM student;
```

---

## 컬럼명을 생략할 수도 있다.

(단, 모든 컬럼 순서를 알아야 한다.)

```sql
INSERT INTO student

VALUES

(NULL,'최지은',20,'디자인');
```

---

## INSERT 주의사항

컬럼 순서와 VALUES의 순서는 반드시 일치해야 한다.

올바른 예

```sql
INSERT INTO student(name, age)

VALUES('홍길동',20);
```

잘못된 예

```sql
INSERT INTO student(name, age)

VALUES(20,'홍길동');
```

---

# 실습

다음 학생을 추가해보세요.

```
김영수

23

기계공학
```

```
한지민

25

AI공학
```

---

# 4. UPDATE

## UPDATE란?

기존 데이터를 수정하는 명령어이다.

### 문법

```sql
UPDATE 테이블명

SET 컬럼 = 값

WHERE 조건;
```

---

## 나이 수정

```sql
UPDATE student

SET age = 30

WHERE student_id = 1;
```

조회

```sql
SELECT *
FROM student;
```

---

## 전공 수정

```sql
UPDATE student

SET major='AI공학'

WHERE name='김철수';
```

---

## 여러 컬럼 수정

```sql
UPDATE student

SET

age=27,

major='데이터사이언스'

WHERE student_id=3;
```

---

## WHERE 없이 UPDATE

```sql
UPDATE student

SET age=99;
```

결과

모든 학생의 나이가

```
99
```

로 변경된다.

### 주의

UPDATE는 반드시 WHERE를 확인하자.

---

# 실습

홍길동의

```
나이 → 26

전공 → AI
```

으로 수정해보세요.

---

# 5. DELETE

## DELETE란?

기존 데이터를 삭제하는 명령어이다.

### 문법

```sql
DELETE FROM 테이블명

WHERE 조건;
```

---

## 학생 삭제

```sql
DELETE FROM student

WHERE student_id=2;
```

조회

```sql
SELECT *
FROM student;
```

---

## 이름으로 삭제

```sql
DELETE FROM student

WHERE name='박민수';
```

---

## WHERE 없이 DELETE

```sql
DELETE FROM student;
```

결과

모든 데이터가 삭제된다.

테이블은 남아있다.

---

# 실습

김영수를 삭제해보세요.

---

# 6. DROP TABLE

## DROP TABLE이란?

테이블 자체를 삭제한다.

### 문법

```sql
DROP TABLE 테이블명;
```

예제

```sql
DROP TABLE teacher;
```

삭제 후

```sql
SHOW TABLES;
```

teacher가 사라진다.

---

# 7. TRUNCATE TABLE

## TRUNCATE란?

테이블은 유지하면서 모든 데이터를 삭제한다.

AUTO_INCREMENT 번호도 초기화된다.

### 예제

```sql
TRUNCATE TABLE student;
```

조회

```sql
SELECT *
FROM student;
```

결과

```
Empty set
```

---

# DELETE와 TRUNCATE 차이

|DELETE|TRUNCATE|
|---|---|
|WHERE 사용 가능|WHERE 사용 불가|
|한 행씩 삭제|전체 삭제|
|AUTO_INCREMENT 유지|AUTO_INCREMENT 초기화|
|속도가 느림|속도가 빠름|

---

# DROP과 DELETE 차이

|DELETE|DROP|
|---|---|
|데이터만 삭제|테이블 자체 삭제|
|구조 유지|구조 삭제|
|SELECT 가능|SELECT 불가능|

---

# 종합 실습

다음과 같은 book 테이블을 생성하세요.

컬럼

```
book_id

title

author

price
```

조건

```
book_id → AUTO_INCREMENT PRIMARY KEY

title → VARCHAR(100)

author → VARCHAR(50)

price → INT
```

---

## 문제 1

책 5권을 등록하세요.

---

## 문제 2

가격이 25000원인 책의 가격을 30000원으로 수정하세요.

---

## 문제 3

작가가 '홍길동'인 책의 제목을 변경하세요.

---

## 문제 4

가격이 15000원 이하인 책을 삭제하세요.

---

## 문제 5

모든 책의 가격을 1000원씩 인상하세요.

---

## 문제 6

book 테이블의 데이터를 모두 삭제하세요.

---

## 문제 7

book 테이블 자체를 삭제하세요.

---

# 핵심 정리

|명령어|역할|
|---|---|
|CREATE TABLE|테이블 생성|
|INSERT|데이터 추가|
|UPDATE|데이터 수정|
|DELETE|데이터 삭제|
|TRUNCATE|전체 데이터 삭제|
|DROP TABLE|테이블 삭제|

---

# 오늘 배운 내용

✔ CREATE TABLE : 새로운 테이블 생성

✔ INSERT : 데이터 추가

✔ UPDATE : 데이터 수정

✔ DELETE : 데이터 삭제

✔ TRUNCATE : 모든 데이터 삭제 + 번호 초기화

✔ DROP TABLE : 테이블 자체 삭제

✔ UPDATE, DELETE는 반드시 WHERE를 확인하는 습관을 들이자.