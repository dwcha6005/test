-- DML(Data Manipulation Language) 실습 : CRUD
-- 이번 시간에는 가장 많이 사용하는 SQL 명령어를 학습한다.
-- C : Create  → INSERT  (추가)
-- R : Read    → SELECT  (조회)  ← 01 ~ 06 에서 학습
-- U : Update  → UPDATE  (수정)
-- D : Delete  → DELETE  (삭제)

-- 학습 내용
-- - CREATE TABLE
-- - INSERT
-- - UPDATE
-- - DELETE
-- - DROP TABLE
-- - TRUNCATE TABLE

-- SQL 명령어 분류
-- -----------------------------------------------------------------
-- DDL (Data Definition Language)    : 구조를 만든다   CREATE, ALTER, DROP, TRUNCATE
-- DML (Data Manipulation Language)  : 데이터를 다룬다 INSERT, UPDATE, DELETE, SELECT
-- DCL (Data Control Language)       : 권한           GRANT, REVOKE
-- TCL (Transaction Control Language): 트랜잭션        COMMIT, ROLLBACK
-- -----------------------------------------------------------------
-- 주의! employees DB 는 실습용 원본이므로 수정/삭제 실습은 새로 만드는 school_db 에서 한다.


-- 1. 실습용 데이터베이스 생성
CREATE DATABASE school_db;
-- => 이미 있으면 Error Code: 1007. Can't create database 'school_db'; database exists
--    CREATE DATABASE IF NOT EXISTS school_db; 로 쓰면 에러 없이 넘어간다.
USE school_db;
-- => USE 를 하지 않으면 지금 선택된 DB(employees)에 테이블이 만들어지니 주의!


-- 2. CREATE TABLE
-- 테이블을 생성하는 명령어이다.
-- 기본문법)
-- CREATE TABLE 테이블명(
--     컬럼명 자료형,
--     컬럼명 자료형
-- );

-- 자주 쓰는 자료형
-- ------------------------------------------------------------
-- INT            정수                       나이, 가격, 번호
-- DECIMAL(p,s)   정확한 소수 (돈 계산)        DECIMAL(10,2)
-- VARCHAR(n)     최대 n글자 가변 문자열         이름, 이메일
-- CHAR(n)        항상 n글자 고정 문자열         dept_no (d001)
-- TEXT           긴 글                      게시글 내용
-- DATE           날짜                       2026-05-24
-- DATETIME       날짜 + 시간                 2026-05-24 15:30:00
-- ------------------------------------------------------------
-- => VARCHAR(30) 은 30 "글자" (한글도 30글자 저장 가능)

-- 학생 테이블 생성
CREATE TABLE student (
	  student_id	INT AUTO_INCREMENT PRIMARY KEY	-- 번호 자동 증가 + 행을 구분하는 고유 값 (08_constraint.sql 에서 자세히)
	, name			VARCHAR(30)
	, age			INT
	, major			VARCHAR(50)
);

-- 테이블 확인
SHOW TABLES;

-- 구조 확인
DESC student;

-- 조회
SELECT *
  FROM student;
-- 결과 : 아무 행도 없음 (Workbench 에서는 빈 결과 그리드)
-- => 아직 데이터가 존재하지 않는다.

-- 실습) 직접 teacher 테이블을 생성해보자.
-- 컬럼 : teacher_id, name, subject
CREATE TABLE teacher (
	  teacher_id	INT AUTO_INCREMENT PRIMARY KEY
	, name			VARCHAR(30)
	, subject		VARCHAR(50)
);
DESC teacher;


-- 3. INSERT
-- 테이블에 새로운 데이터를 추가하는 명령어이다.
-- 기본문법)
-- INSERT INTO 테이블명(컬럼...)
-- VALUES(값...);

-- 학생 추가
INSERT INTO student(name, age, major)
VALUES('홍길동', 20, '컴퓨터공학');
-- => student_id 는 AUTO_INCREMENT 라서 넣지 않아도 1, 2, 3 ... 자동으로 들어간다.
-- => 문자와 날짜는 작은따옴표(' '), 숫자는 따옴표 없이

-- 조회
SELECT *
  FROM student;
-- 결과
-- student_id	name	age	major
-- -----------------------------
-- 1			홍길동	20	컴퓨터공학

-- 여러 행 추가
INSERT INTO student(name, age, major)
VALUES ('김철수', 22, '전자공학')
	 , ('이영희', 21, '경영학')
     , ('박민수', 24, '컴퓨터공학');

-- 조회
SELECT *
  FROM student;

-- 컬럼명을 생략할 수도 있다. (단, 모든 컬럼 순서를 알아야 한다.)
INSERT INTO student
VALUES (NULL, '최지은', 20, '디자인');
-- => 컬럼을 생략하면 "모든 컬럼"의 값을 테이블 순서대로 넣어야 한다.
-- => student_id 자리에 NULL 을 주면 AUTO_INCREMENT 가 알아서 다음 번호를 넣는다.
-- => 나중에 컬럼이 추가되면 이 쿼리는 깨진다. 실무에서는 컬럼명을 항상 쓰는 습관

-- 일부 컬럼만 넣으면 나머지는 NULL (기본값이 있으면 기본값)
INSERT INTO student(name)
VALUES ('정우성');
SELECT * FROM student;	-- 정우성의 age, major 는 NULL

-- INSERT 주의사항
-- 컬럼 순서와 VALUES의 순서는 반드시 일치해야 한다.
-- 올바른 예
INSERT INTO student(name, age)
VALUES ('홍길동', 20);

-- 잘못된 예
-- INSERT INTO student(name, age)
-- VALUES (20, '홍길동');
-- => name 에 '20', age 에 '홍길동' 을 넣으려고 한다.
--    Error Code: 1366. Incorrect integer value: '홍길동' for column 'age' at row 1
-- => 만약 두 컬럼이 모두 문자 타입이었다면 에러 없이 "잘못된 데이터"가 들어간다. 더 위험하다!

-- 개수가 안 맞아도 에러
-- INSERT INTO student(name, age)
-- VALUES ('홍길동');
-- Error Code: 1136. Column count doesn't match value count at row 1

-- 실습) 다음 학생을 추가해보세요.
-- 김영수, 23, 기계공학
-- 한지민, 25, AI공학
INSERT INTO student(name, age, major)
VALUES ('김영수', 23, '기계공학')
	 , ('한지민', 25, 'AI공학');
SELECT * FROM student;

-- 다른 테이블의 조회 결과를 INSERT (INSERT ... SELECT)
-- employees DB 의 데이터를 복사해서 연습용 테이블 만들기
CREATE TABLE emp_copy (
	  emp_no		INT PRIMARY KEY
	, first_name	VARCHAR(14)
	, hire_date		DATE
);

INSERT INTO emp_copy(emp_no, first_name, hire_date)
SELECT emp_no, first_name, hire_date
  FROM employees.employees		-- 데이터베이스명.테이블명 으로 다른 DB 테이블을 참조
 WHERE hire_date >= '2000-01-01';
-- => VALUES 대신 SELECT 를 쓰면 조회 결과가 통째로 들어간다.

SELECT * FROM emp_copy;

-- CREATE TABLE ... AS SELECT : 테이블 생성 + 데이터 복사를 한 번에
CREATE TABLE emp_copy2 AS
SELECT emp_no, first_name, hire_date
  FROM employees.employees
 WHERE hire_date >= '2000-01-01';
-- 주의! 컬럼과 데이터만 복사되고 PRIMARY KEY 같은 제약조건은 복사되지 않는다.
DESC emp_copy2;


-- 4. UPDATE
-- 기존 데이터를 수정하는 명령어이다.
-- 기본문법)
-- UPDATE 테이블명
--    SET 컬럼 = 값
--  WHERE 조건;

-- 주의! Workbench 는 기본적으로 "Safe Update Mode" 가 켜져 있다.
-- PRIMARY KEY 컬럼이 아닌 조건(name = '김철수' 등)이나 WHERE 없이 UPDATE/DELETE 하면 아래 에러가 난다.
-- Error Code: 1175. You are using safe update mode and you tried to update a table without a WHERE that uses a KEY column.
-- 해결 1) 이번 접속(세션)에서만 끄기
SET SQL_SAFE_UPDATES = 0;
-- 해결 2) Edit > Preferences > SQL Editor > 맨 아래 "Safe Updates" 체크 해제 후 Workbench 재접속
-- => 실수로 전체 행을 바꾸는 사고를 막아 주는 기능이다. 실습이 끝나면 다시 켜 두자. (SET SQL_SAFE_UPDATES = 1;)

-- 나이 수정
UPDATE student
   SET age = 30
 WHERE student_id = 1;

-- 조회
SELECT *
  FROM student;

-- 전공 수정
UPDATE student
   SET major = 'AI공학'
 WHERE name = '김철수';

-- 여러 컬럼 수정 (콤마로 구분)
UPDATE student
   SET age = 27
	 , major = '데이터사이언스'
 WHERE student_id = 3;

-- 현재 값을 이용한 수정
UPDATE student
   SET age = age + 1
 WHERE student_id = 3;
-- => 27 → 28

-- UPDATE 하기 전에 같은 WHERE 로 SELECT 먼저 해 보는 습관 (중요)
SELECT *
  FROM student
 WHERE name = '홍길동';
-- => 홍길동이 2명(student_id 1, 그리고 "INSERT 주의사항" 에서 넣은 행)이다. 이름으로 UPDATE 하면 2명 모두 바뀐다.
--    그래서 보통 PRIMARY KEY(student_id) 로 수정/삭제한다.

-- WHERE 없이 UPDATE
-- UPDATE student
--    SET age = 99;
-- 결과 : 모든 학생의 나이가 99 로 변경된다.
-- 주의! UPDATE는 반드시 WHERE를 확인하자.

-- 실습) 홍길동(student_id = 1)의 나이 → 26, 전공 → AI 로 수정해보세요.
UPDATE student
   SET age = 26
	 , major = 'AI'
 WHERE student_id = 1;
SELECT * FROM student;


-- 5. DELETE
-- 기존 데이터를 삭제하는 명령어이다.
-- 기본문법)
-- DELETE FROM 테이블명
--  WHERE 조건;

-- 학생 삭제
DELETE FROM student
 WHERE student_id = 2;

-- 조회
SELECT *
  FROM student;

-- 이름으로 삭제
DELETE FROM student
 WHERE name = '박민수';

-- 실습) 김영수를 삭제해보세요.
DELETE FROM student
 WHERE name = '김영수';
SELECT * FROM student;

-- WHERE 없이 DELETE
-- DELETE FROM student;
-- 결과 : 모든 데이터가 삭제된다. 테이블은 남아있다.
-- => 지운 뒤에 INSERT 하면 student_id 는 1 이 아니라 이어서 증가한다. (AUTO_INCREMENT 유지)


-- ================================================================================
-- 트랜잭션 맛보기 : 실수를 되돌리는 방법
-- MySQL 은 기본적으로 autocommit = 1 → 쿼리 하나하나가 실행 즉시 저장(COMMIT)된다.
-- 그래서 WHERE 를 빠뜨린 DELETE 는 되돌릴 수 없다.
-- START TRANSACTION 으로 시작하면 COMMIT 하기 전까지 ROLLBACK 으로 되돌릴 수 있다.
START TRANSACTION;

DELETE FROM student;		-- 실수로 전부 삭제!
SELECT * FROM student;		-- 비어 있음

ROLLBACK;					-- 되돌리기
SELECT * FROM student;		-- 다시 살아남

-- 확정하고 싶을 때는 ROLLBACK 대신 COMMIT;
-- 주의! CREATE, DROP, TRUNCATE 같은 DDL 은 실행 즉시 자동 COMMIT 되어 ROLLBACK 이 안 된다.


-- 6. DROP TABLE
-- 테이블 자체를 삭제한다.
-- 기본문법)
-- DROP TABLE 테이블명;
DROP TABLE teacher;

-- 삭제 후
SHOW TABLES;
-- => teacher가 사라진다.
-- => 없는 테이블을 지우면 Error Code: 1051. Unknown table
--    DROP TABLE IF EXISTS teacher; 로 쓰면 에러 없이 넘어간다.


-- 7. TRUNCATE TABLE
-- 테이블은 유지하면서 모든 데이터를 삭제한다.
-- AUTO_INCREMENT 번호도 초기화된다.
TRUNCATE TABLE student;

-- 조회
SELECT *
  FROM student;
-- 결과 : 아무 행도 없음

-- 다시 넣어 보면 번호가 1부터 시작
INSERT INTO student(name, age, major)
VALUES ('홍길동', 20, '컴퓨터공학');
SELECT * FROM student;	-- student_id = 1


-- DELETE와 TRUNCATE 차이
-- 구분				DELETE					TRUNCATE
-- -----------------------------------------------------------------
-- WHERE			사용 가능					사용 불가
-- 삭제 방식			한 행씩 삭제				전체 삭제
-- AUTO_INCREMENT	유지						초기화
-- 속도				느림						빠름
-- ROLLBACK			가능 (트랜잭션 안에서)		불가 (DDL)
-- 분류				DML						DDL
-- -----------------------------------------------------------------

-- DROP과 DELETE 차이
-- 구분				DELETE					DROP
-- -----------------------------------------------------------------
-- 삭제 대상			데이터만 삭제				테이블 자체 삭제
-- 구조				유지						삭제
-- 이후 SELECT		가능 (빈 결과)			불가능 (Error 1146. Table doesn't exist)
-- -----------------------------------------------------------------


-- ======================================================================
-- < 연습문제 >
-- 다음과 같은 book 테이블을 생성하세요.
-- book_id → AUTO_INCREMENT PRIMARY KEY
-- title   → VARCHAR(100)
-- author  → VARCHAR(50)
-- price   → INT
CREATE TABLE book (
	  book_id	INT AUTO_INCREMENT PRIMARY KEY
	, title		VARCHAR(100)
	, author	VARCHAR(50)
	, price		INT
);

-- 1. 책 5권을 등록하세요.
INSERT INTO book(title, author, price)
VALUES ('SQL 첫걸음', '홍길동', 25000)
	 , ('자바스크립트 입문', '김철수', 15000)
     , ('리액트 완벽 가이드', '이영희', 32000)
     , ('깃 시작하기', '박민수', 12000)
     , ('데이터베이스 개론', '홍길동', 28000);
SELECT * FROM book;

-- 2. 가격이 25000원인 책의 가격을 30000원으로 수정하세요.
UPDATE book
   SET price = 30000
 WHERE price = 25000;

-- 3. 작가가 '홍길동'인 책의 제목을 변경하세요.
--    (홍길동의 책이 2권이므로 2권 모두 바뀐다. 한 권만 바꾸려면 book_id 로 조건을 건다)
UPDATE book
   SET title = CONCAT(title, ' (개정판)')
 WHERE author = '홍길동';

-- 4. 가격이 15000원 이하인 책을 삭제하세요.
DELETE FROM book
 WHERE price <= 15000;

-- 5. 모든 책의 가격을 1000원씩 인상하세요.
UPDATE book
   SET price = price + 1000;
-- => "모든" 책이므로 WHERE 가 없는 것이 정답이다. (Safe Update Mode 가 켜져 있으면 Error 1175)
SELECT * FROM book;

-- 6. 작가별 책 권수와 평균 가격을 조회하세요. (R : SELECT 도 CRUD 의 하나)
SELECT author
	 , COUNT(*) AS cnt
     , AVG(price) AS avg_price
  FROM book
 GROUP BY author;

-- 7. 'SQL' 이 들어간 책의 가격을 10% 할인(정수로 반올림)하세요.
UPDATE book
   SET price = ROUND(price * 0.9)
 WHERE title LIKE '%SQL%';
SELECT * FROM book;

-- 8. 트랜잭션을 시작한 뒤 가격이 30000원 이상인 책을 삭제하고, 되돌려서 다시 조회되는지 확인하세요.
START TRANSACTION;
DELETE FROM book
 WHERE price >= 30000;
SELECT * FROM book;
ROLLBACK;
SELECT * FROM book;

-- 9. book 테이블의 데이터를 모두 삭제하고 번호도 1부터 다시 시작하게 하세요.
TRUNCATE TABLE book;

-- 10. book 테이블 자체를 삭제하세요.
DROP TABLE book;
SHOW TABLES;


-- 핵심 정리
-- 명령어			역할
-- ----------------------------------
-- CREATE TABLE	테이블 생성
-- INSERT		데이터 추가
-- UPDATE		데이터 수정
-- DELETE		데이터 삭제
-- TRUNCATE		전체 데이터 삭제 + 번호 초기화
-- DROP TABLE	테이블 삭제
-- ----------------------------------

-- 오늘 배운 내용
-- ✔ CREATE TABLE : 새로운 테이블 생성
-- ✔ INSERT : 데이터 추가 (INSERT ... SELECT 로 조회 결과 복사)
-- ✔ UPDATE : 데이터 수정
-- ✔ DELETE : 데이터 삭제
-- ✔ TRUNCATE : 모든 데이터 삭제 + 번호 초기화
-- ✔ DROP TABLE : 테이블 자체 삭제
-- ✔ UPDATE, DELETE는 실행 전에 같은 WHERE 로 SELECT 해 보고, 반드시 WHERE를 확인하는 습관을 들이자.
-- ✔ 되돌릴 가능성이 있으면 START TRANSACTION → 확인 → COMMIT / ROLLBACK
