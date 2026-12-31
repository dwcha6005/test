-- 제약조건(Constraint)
-- 데이터의 무결성(정확하고 믿을 수 있는 상태)을 유지하기 위해 컬럼에 거는 "규칙"
-- => 잘못된 데이터가 들어오려고 하면 DB 가 에러를 내고 거부한다.

-- 학습 내용
-- - NOT NULL
-- - DEFAULT
-- - UNIQUE
-- - PRIMARY KEY
-- - AUTO_INCREMENT
-- - CHECK
-- - FOREIGN KEY

-- 주의! 이 파일의 "실패" 예제는 일부러 에러를 내는 쿼리다.
--       Workbench 에서 전체 실행(Ctrl + Shift + Enter)하면 첫 에러에서 멈추므로
--       한 줄씩 실행(Ctrl + Enter)하면서 결과와 에러 메시지를 확인한다.


-- 1. 실습용 데이터베이스 생성
CREATE DATABASE constraint_db;
USE constraint_db;


-- 2. NOT NULL
-- NOT NULL 제약조건은 해당 컬럼에 반드시 값이 입력되어야 함을 의미한다.

-- 테이블 생성
CREATE TABLE member (
	  member_id	INT AUTO_INCREMENT PRIMARY KEY
	, name		VARCHAR(30) NOT NULL
	, age		INT
);

-- 데이터 추가 (성공)
INSERT INTO member(name, age)
VALUES ('홍길동', 20);

-- 조회
SELECT * FROM member;
-- 결과
-- member_id	name	age
-- ----------------------
-- 1			홍길동	20

-- 데이터 추가 (실패 1) : name 을 아예 적지 않음
INSERT INTO member(age)
VALUES (30);
-- Error Code: 1364. Field 'name' doesn't have a default value
-- => name 컬럼은 NOT NULL이므로 반드시 값을 입력해야 한다.

-- 데이터 추가 (실패 2) : name 에 NULL 을 직접 넣음
INSERT INTO member(name, age)
VALUES (NULL, 30);
-- Error Code: 1048. Column 'name' cannot be null

-- 주의! 빈 문자열('')은 NULL 이 아니라서 NOT NULL 을 통과한다.
INSERT INTO member(name, age)
VALUES ('', 30);
-- => 성공. "빈 값 금지" 까지 막으려면 CHECK(name <> '') 를 함께 사용

-- 실습) 다음 SQL은 성공할까?
INSERT INTO member(name)
VALUES ('김철수');
-- 정답 : 성공
-- => age는 NULL을 허용하기 때문이다.
SELECT * FROM member;


-- 3. DEFAULT
-- 값을 입력하지 않았을 경우 기본값을 자동으로 저장한다.

-- 테이블 생성
CREATE TABLE employee (
	  emp_id	INT AUTO_INCREMENT PRIMARY KEY
	, name		VARCHAR(30)
	, dept		VARCHAR(30) DEFAULT '미정'
	, reg_date	DATETIME DEFAULT CURRENT_TIMESTAMP		-- 등록 시각 자동 저장 (실무에서 자주 씀)
);

-- 데이터 추가
INSERT INTO employee(name)
VALUES ('이영희');

-- 조회
SELECT * FROM employee;
-- 결과
-- emp_id	name	dept	reg_date
-- ---------------------------------------------
-- 1		이영희	미정		(INSERT 한 시각)

-- 직접 값을 입력하는 경우
INSERT INTO employee(name, dept)
VALUES ('김철수', '개발팀');

-- 조회
SELECT * FROM employee;

-- 주의! NULL 을 "직접" 넣으면 기본값이 아니라 NULL 이 들어간다.
INSERT INTO employee(name, dept)
VALUES ('정우성', NULL);
-- => dept = NULL. 기본값을 쓰려면 컬럼을 생략하거나 DEFAULT 키워드를 쓴다.
INSERT INTO employee(name, dept)
VALUES ('정우성2', DEFAULT);
-- => dept = '미정'

-- 실습) 다음 데이터를 추가해보세요.
-- 박민수 (부서 입력 안함)
-- 최지은 (인사팀)
-- 강동원 (개발팀)
INSERT INTO employee(name)
VALUES ('박민수');
INSERT INTO employee(name, dept)
VALUES ('최지은', '인사팀')
	 , ('강동원', '개발팀');
SELECT * FROM employee;


-- 4. UNIQUE
-- 중복된 값을 저장할 수 없다.
-- 회원 이메일처럼 중복되면 안 되는 데이터에 사용한다.

-- 테이블 생성
CREATE TABLE account (
	  account_id	INT AUTO_INCREMENT PRIMARY KEY
	, email			VARCHAR(100) UNIQUE
	, password		VARCHAR(30)
);

-- 성공
INSERT INTO account(email, password)
VALUES ('aaa@test.com', '1111');

-- 실패
INSERT INTO account(email, password)
VALUES ('aaa@test.com', '2222');
-- Error Code: 1062. Duplicate entry 'aaa@test.com' for key 'account.email'

-- 조회
SELECT * FROM account;

-- UNIQUE 는 NULL 을 여러 개 허용한다. (NULL 은 "모르는 값"이라 서로 같다고 보지 않음)
INSERT INTO account(email, password) VALUES (NULL, '3333');
INSERT INTO account(email, password) VALUES (NULL, '4444');
-- => 둘 다 성공. NULL 도 막으려면 email VARCHAR(100) NOT NULL UNIQUE

-- 실습) 다른 이메일 주소로 회원을 2명 추가해보세요.
INSERT INTO account(email, password)
VALUES ('bbb@test.com', '1234')
	 , ('ccc@test.com', '5678');
SELECT * FROM account;
-- => 실패한 INSERT 때문에 account_id 가 중간에 건너뛸 수 있다. AUTO_INCREMENT 는 실패해도 번호를 소모한다. (정상)


-- 5. PRIMARY KEY
-- 테이블에서 각 행을 구분하는 고유한 값이다.
-- 특징
-- - 중복 불가
-- - NULL 불가
-- - 테이블당 1개 (여러 컬럼을 묶어서 1개로 만들 수는 있음)
-- => 사실상 NOT NULL + UNIQUE

-- 테이블 생성
CREATE TABLE product (
	  product_id	INT PRIMARY KEY
	, product_name	VARCHAR(30)
);

-- 성공
INSERT INTO product
VALUES (1, '노트북');

-- 실패 (중복)
INSERT INTO product
VALUES (1, '마우스');
-- Error Code: 1062. Duplicate entry '1' for key 'product.PRIMARY'

-- 실패 (NULL)
INSERT INTO product
VALUES (NULL, '키보드');
-- Error Code: 1048. Column 'product_id' cannot be null

-- 조회
SELECT * FROM product;

-- 여러 컬럼을 묶은 PRIMARY KEY (복합키)
-- employees DB 의 dept_emp 가 PRIMARY KEY(emp_no, dept_no) 이다.
-- => 한 사원이 같은 부서에 두 번 들어갈 수 없지만, 다른 부서에는 들어갈 수 있다.
SHOW CREATE TABLE employees.dept_emp;

-- PRIMARY KEY와 UNIQUE 비교
-- 구분			PRIMARY KEY		UNIQUE
-- ------------------------------------
-- 중복 허용		X				X
-- NULL 허용		X				O
-- 개수			1개				여러 개 가능
-- ------------------------------------


-- 6. AUTO_INCREMENT
-- 숫자를 자동으로 1씩 증가시켜 저장한다.
-- => PRIMARY KEY(또는 UNIQUE) 인 정수 컬럼에만 쓸 수 있고, 테이블당 1개

-- 테이블 생성
CREATE TABLE board (
	  board_id	INT AUTO_INCREMENT PRIMARY KEY
	, title		VARCHAR(100)
);

-- 데이터 추가
INSERT INTO board(title)
VALUES ('첫 번째 글');

INSERT INTO board(title)
VALUES ('두 번째 글');

INSERT INTO board(title)
VALUES ('세 번째 글');

-- 조회
SELECT * FROM board;
-- 결과
-- board_id	title
-- ---------------------
-- 1			첫 번째 글
-- 2			두 번째 글
-- 3			세 번째 글

-- 삭제해도 번호는 다시 쓰지 않는다.
DELETE FROM board WHERE board_id = 3;
INSERT INTO board(title) VALUES ('네 번째 글');
SELECT * FROM board;	-- board_id = 4  (3이 아님)

-- 방금 들어간 번호 확인
SELECT LAST_INSERT_ID();	-- 4


-- 7. CHECK
-- 조건을 만족하는 데이터만 저장할 수 있다.
-- 주의! MySQL 8.0.16 버전부터 동작한다. 그 이전 버전은 문법 에러는 안 나지만 검사도 하지 않는다.
SELECT VERSION();	-- 버전 확인

-- 테이블 생성
CREATE TABLE score (
	  student_name	VARCHAR(30)
	, score			INT CHECK(score BETWEEN 0 AND 100)
);

-- 성공
INSERT INTO score
VALUES ('홍길동', 95);

-- 실패
INSERT INTO score
VALUES ('김철수', 120);
-- Error Code: 3819. Check constraint 'score_chk_1' is violated.
-- => 이름을 지정하지 않으면 MySQL 이 "테이블명_chk_번호" 로 이름을 붙인다.

-- 실패
INSERT INTO score
VALUES ('이영희', -10);
-- Error Code: 3819. Check constraint 'score_chk_1' is violated.

-- 조회
SELECT * FROM score;

-- 주의! NULL 은 CHECK 를 통과한다. (조건이 거짓이 아니라 "모름"이기 때문)
INSERT INTO score VALUES ('박민수', NULL);	-- 성공

-- 실습) 다음을 입력해보세요. 성공하는 것과 실패하는 것을 확인해보세요.
-- 90점, 50점, 101점, -5점
INSERT INTO score VALUES ('학생1', 90);		-- 성공
INSERT INTO score VALUES ('학생2', 50);		-- 성공
INSERT INTO score VALUES ('학생3', 101);		-- 실패 (Error 3819)
INSERT INTO score VALUES ('학생4', -5);		-- 실패 (Error 3819)
SELECT * FROM score;


-- 8. FOREIGN KEY
-- 다른 테이블의 PRIMARY KEY를 참조하는 제약조건이다.
-- => "존재하는 값만 넣을 수 있다"
-- 부모 테이블 : 참조 "당하는" 테이블 (department)
-- 자식 테이블 : FOREIGN KEY 를 가진 테이블 (employee2)
-- employees DB 로 예를 들면 departments 가 부모, dept_emp 가 자식이다.
--   dept_emp.dept_no  ──참조──▶  departments.dept_no
--   dept_emp.emp_no   ──참조──▶  employees.emp_no

-- 부모 테이블 생성
CREATE TABLE department (
	  dept_id	INT PRIMARY KEY
	, dept_name	VARCHAR(30)
);

-- 데이터 추가
INSERT INTO department
VALUES (10, '개발팀')
	 , (20, '인사팀')
     , (30, '영업팀');

-- 조회
SELECT * FROM department;

-- 자식 테이블 생성
CREATE TABLE employee2 (
	  emp_id	INT AUTO_INCREMENT PRIMARY KEY
	, name		VARCHAR(30)
	, dept_id	INT
	, FOREIGN KEY(dept_id) REFERENCES department(dept_id)
);
-- => 부모 테이블이 먼저 만들어져 있어야 한다. (없으면 Error 1824. Failed to open the referenced table)
-- => 참조하는 컬럼과 자료형이 같아야 한다. (INT ↔ INT)

-- 성공
INSERT INTO employee2(name, dept_id)
VALUES ('홍길동', 10);

-- 실패
INSERT INTO employee2(name, dept_id)
VALUES ('김철수', 100);
-- Error Code: 1452. Cannot add or update a child row: a foreign key constraint fails (...)
-- => 부서번호 100이 존재하지 않기 때문이다.

-- 성공 (FK 컬럼에 NULL 은 허용된다 → "아직 부서 없음")
INSERT INTO employee2(name, dept_id)
VALUES ('이영희', NULL);

-- 조회
SELECT * FROM employee2;

-- 부모 데이터 삭제
DELETE FROM department
 WHERE dept_id = 10;
-- 실패
-- Error Code: 1451. Cannot delete or update a parent row: a foreign key constraint fails (...)
-- => 왜? employee2 테이블에서 사용 중인 부서번호이기 때문이다.
-- => 사용하는 사람이 없는 부서(20, 30)는 삭제할 수 있다.

-- 직원을 먼저 삭제
DELETE FROM employee2
 WHERE dept_id = 10;

-- 이후
DELETE FROM department
 WHERE dept_id = 10;
-- 성공

-- 주의! 자식이 참조하고 있는 부모 테이블은 TRUNCATE / DROP 할 수 없다.
-- TRUNCATE TABLE department;
-- Error Code: 1701. Cannot truncate a table referenced in a foreign key constraint
-- => 자식 테이블을 먼저 지우거나 FK 를 제거해야 한다.

-- 부모 삭제 시 자식을 어떻게 할지 정하는 옵션
-- 옵션					부모를 삭제하면
-- ------------------------------------------------------
-- (지정 안 함)			자식이 있으면 삭제 실패 (RESTRICT 와 같음)
-- ON DELETE CASCADE	자식도 함께 삭제
-- ON DELETE SET NULL	자식의 FK 를 NULL 로
-- ------------------------------------------------------
-- => ON UPDATE CASCADE 처럼 부모의 PK 값이 "바뀔" 때의 동작도 정할 수 있다.

-- 실습용으로 부서 10 을 다시 추가
INSERT INTO department VALUES (10, '개발팀');

-- ON DELETE CASCADE
-- 부모를 삭제하면 자식도 함께 삭제된다.
CREATE TABLE employee3 (
	  emp_id	INT AUTO_INCREMENT PRIMARY KEY
	, name		VARCHAR(30)
	, dept_id	INT
	, FOREIGN KEY(dept_id) REFERENCES department(dept_id)
	  ON DELETE CASCADE
);

-- ON DELETE SET NULL
-- 부모가 삭제되면 자식의 FK가 NULL이 된다.
CREATE TABLE employee4 (
	  emp_id	INT AUTO_INCREMENT PRIMARY KEY
	, name		VARCHAR(30)
	, dept_id	INT
	, FOREIGN KEY(dept_id) REFERENCES department(dept_id)
	  ON DELETE SET NULL
);

-- 확인해 보기
INSERT INTO employee3(name, dept_id) VALUES ('강감찬', 20);
INSERT INTO employee4(name, dept_id) VALUES ('을지문덕', 30);

DELETE FROM department WHERE dept_id = 20;
SELECT * FROM employee3;	-- 강감찬 행이 사라짐 (CASCADE)

DELETE FROM department WHERE dept_id = 30;
SELECT * FROM employee4;	-- 을지문덕의 dept_id 가 NULL (SET NULL)

-- employees DB 는 어떻게 되어 있을까?
SHOW CREATE TABLE employees.dept_emp;
-- 결과 일부)
-- CONSTRAINT `dept_emp_ibfk_1` FOREIGN KEY (`emp_no`) REFERENCES `employees` (`emp_no`) ON DELETE CASCADE,
-- CONSTRAINT `dept_emp_ibfk_2` FOREIGN KEY (`dept_no`) REFERENCES `departments` (`dept_no`) ON DELETE CASCADE
-- => 사원을 지우면 그 사원의 부서 이력도 같이 지워지도록 설계되어 있다.


-- ================================================================================
-- 9. 제약조건 이름 붙이기와 ALTER TABLE
-- 제약조건에 이름(CONSTRAINT 이름)을 붙이면 나중에 수정/삭제할 때 찾기 쉽다.
-- 이름을 안 붙이면 MySQL 이 자동으로 붙인다. (FK : 테이블명_ibfk_1, CHECK : 테이블명_chk_1)
CREATE TABLE member2 (
	  member_id	INT AUTO_INCREMENT
	, email		VARCHAR(100)
	, age		INT
	, CONSTRAINT pk_member2 PRIMARY KEY (member_id)
	, CONSTRAINT uq_member2_email UNIQUE (email)
	, CONSTRAINT ck_member2_age CHECK (age >= 0)
);
-- => 컬럼 옆에 쓰는 방식(컬럼 레벨) / 맨 아래 모아 쓰는 방식(테이블 레벨) 둘 다 가능
-- => MySQL 은 PRIMARY KEY 이름을 지정해도 항상 PRIMARY 로 저장한다.

-- 어떤 제약조건이 걸려 있는지 확인
SHOW CREATE TABLE member2;

-- 이미 만든 테이블에 제약조건 추가 / 삭제 (ALTER TABLE)
ALTER TABLE member2 MODIFY email VARCHAR(100) NOT NULL;			-- NOT NULL 추가 (컬럼 정의를 다시 씀)
ALTER TABLE member2 ADD COLUMN grade VARCHAR(10) DEFAULT 'BASIC';	-- DEFAULT 가 있는 컬럼 추가
ALTER TABLE member2 DROP CHECK ck_member2_age;						-- CHECK 삭제
ALTER TABLE member2 ADD CONSTRAINT ck_member2_age CHECK (age BETWEEN 0 AND 150);	-- 다시 추가
ALTER TABLE member2 DROP INDEX uq_member2_email;					-- UNIQUE 삭제 (MySQL 은 UNIQUE 를 INDEX 로 관리)
-- 주의! 이미 규칙에 어긋나는 데이터가 들어 있으면 제약조건 추가가 실패한다.


-- ======================================================================
-- < 연습문제 >
-- 쇼핑몰 데이터베이스 설계

-- category 테이블
-- - category_id : PRIMARY KEY
-- - category_name : NOT NULL
CREATE TABLE category (
	  category_id	INT PRIMARY KEY
	, category_name	VARCHAR(50) NOT NULL
);

-- product2 테이블
-- - product_id : AUTO_INCREMENT + PRIMARY KEY
-- - product_name : NOT NULL
-- - price : 0 이상
-- - stock : 기본값 0
-- - category_id : FOREIGN KEY
CREATE TABLE product2 (
	  product_id	INT AUTO_INCREMENT PRIMARY KEY
	, product_name	VARCHAR(100) NOT NULL
	, price			INT CHECK(price >= 0)
	, stock			INT DEFAULT 0
	, category_id	INT
	, FOREIGN KEY(category_id) REFERENCES category(category_id)
);

-- 1. 카테고리를 3개 등록하세요.
-- 1 식품, 2 전자제품, 3 의류
INSERT INTO category
VALUES (1, '식품')
	 , (2, '전자제품')
     , (3, '의류');
SELECT * FROM category;

-- 2. 상품을 5개 등록하세요. (1개는 재고를 입력하지 않고 등록하여 DEFAULT 를 확인)
INSERT INTO product2(product_name, price, stock, category_id)
VALUES ('사과', 3000, 100, 1)
	 , ('라면', 1200, 500, 1)
     , ('노트북', 1500000, 10, 2)
     , ('청바지', 45000, 30, 3);
INSERT INTO product2(product_name, price, category_id)
VALUES ('마우스', 25000, 2);
SELECT * FROM product2;		-- 마우스의 stock = 0

-- 3. 존재하지 않는 category_id로 상품을 등록해보세요. 실패하는지 확인하세요.
INSERT INTO product2(product_name, price, category_id)
VALUES ('자전거', 300000, 9);
-- Error Code: 1452. Cannot add or update a child row: a foreign key constraint fails

-- 4. 가격을 -1000으로 등록해보세요. CHECK 제약조건이 동작하는지 확인하세요.
INSERT INTO product2(product_name, price, category_id)
VALUES ('이상한 상품', -1000, 1);
-- Error Code: 3819. Check constraint 'product2_chk_1' is violated.

-- 5. 상품명을 입력하지 않고 등록해보세요. NOT NULL 제약조건이 동작하는지 확인하세요.
INSERT INTO product2(price, category_id)
VALUES (5000, 1);
-- Error Code: 1364. Field 'product_name' doesn't have a default value

-- 6. 같은 PRIMARY KEY를 등록해보세요.
INSERT INTO category
VALUES (1, '도서');
-- Error Code: 1062. Duplicate entry '1' for key 'category.PRIMARY'

-- 7. account 테이블에 이미 있는 이메일을 등록해보세요. UNIQUE 제약조건이 동작하는지 확인하세요.
--    (product2 에는 UNIQUE 컬럼이 없으므로 4번에서 만든 account 테이블 사용)
INSERT INTO account(email, password)
VALUES ('bbb@test.com', '0000');
-- Error Code: 1062. Duplicate entry 'bbb@test.com' for key 'account.email'

-- 8. 부모(category)를 삭제해보세요. FOREIGN KEY 때문에 삭제되지 않는지 확인하세요.
DELETE FROM category
 WHERE category_id = 1;
-- Error Code: 1451. Cannot delete or update a parent row: a foreign key constraint fails

-- 9. ON DELETE CASCADE를 적용한 후 다시 부모를 삭제해보세요. 자식 데이터까지 삭제되는지 확인하세요.
-- 9-1) 자동으로 붙은 FK 이름 확인
SHOW CREATE TABLE product2;
-- => CONSTRAINT `product2_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `category` (`category_id`)
-- 9-2) 기존 FK 삭제 후 CASCADE 옵션으로 다시 추가 (FK 는 "수정"이 없어서 삭제 → 추가)
ALTER TABLE product2 DROP FOREIGN KEY product2_ibfk_1;
ALTER TABLE product2
  ADD CONSTRAINT fk_product2_category
      FOREIGN KEY (category_id) REFERENCES category(category_id)
      ON DELETE CASCADE;
-- 9-3) 다시 부모 삭제
DELETE FROM category
 WHERE category_id = 1;
SELECT * FROM category;		-- 식품 카테고리 삭제됨
SELECT * FROM product2;		-- 사과, 라면도 함께 삭제됨

-- 10. 아래 조건으로 orders 테이블을 만들고, 성공/실패하는 INSERT 를 각각 1개씩 작성하세요.
-- - order_id : AUTO_INCREMENT + PRIMARY KEY
-- - product_id : NOT NULL, product2 의 product_id 참조 (상품이 삭제되면 주문의 상품번호는 NULL 이 아니라 삭제 실패)
-- - qty : 1 이상, 기본값 1
-- - order_date : 기본값 현재 시각
CREATE TABLE orders (
	  order_id		INT AUTO_INCREMENT PRIMARY KEY
	, product_id	INT NOT NULL
	, qty			INT DEFAULT 1
	, order_date	DATETIME DEFAULT CURRENT_TIMESTAMP
	, CONSTRAINT ck_orders_qty CHECK (qty >= 1)
	, CONSTRAINT fk_orders_product FOREIGN KEY (product_id) REFERENCES product2(product_id)
);
-- 성공 (노트북 product_id = 3 이 남아 있다고 가정)
INSERT INTO orders(product_id)
VALUES (3);
SELECT * FROM orders;		-- qty = 1, order_date = 현재 시각
-- 실패
INSERT INTO orders(product_id, qty)
VALUES (3, 0);
-- Error Code: 3819. Check constraint 'ck_orders_qty' is violated.


-- 핵심 정리
-- 제약조건			설명							위반 시 에러
-- ---------------------------------------------------------------------
-- PRIMARY KEY		중복 불가 + NULL 불가			1062 / 1048
-- FOREIGN KEY		다른 테이블의 PRIMARY KEY 참조	1452 (자식 추가) / 1451 (부모 삭제)
-- NOT NULL			NULL 입력 금지				1048 / 1364
-- UNIQUE			중복 입력 금지				1062
-- DEFAULT			기본값 자동 입력				-
-- CHECK			조건을 만족하는 데이터만 저장		3819
-- AUTO_INCREMENT	숫자를 자동 증가				-
-- ---------------------------------------------------------------------

-- 오늘 배운 내용
-- ✔ NOT NULL : 반드시 입력해야 하는 데이터 (빈 문자열 '' 은 통과)
-- ✔ DEFAULT : 값을 입력하지 않으면 기본값 사용 (NULL 을 직접 넣으면 NULL)
-- ✔ UNIQUE : 중복 허용 안 함 (NULL 은 여러 개 가능)
-- ✔ PRIMARY KEY : 행을 대표하는 유일한 값
-- ✔ AUTO_INCREMENT : 번호 자동 증가 (지운 번호는 다시 쓰지 않음)
-- ✔ CHECK : 조건에 맞는 데이터만 저장 (MySQL 8.0.16+)
-- ✔ FOREIGN KEY : 부모 테이블과의 관계를 유지하는 제약조건 (CASCADE / SET NULL)
-- ✔ SHOW CREATE TABLE 로 제약조건 이름 확인, ALTER TABLE 로 추가/삭제
