-- 전체 데이터 베이스 확인
-- => 보통 하나의 프로젝트에 하나의 데이터베이스를 사용함
show databases;

-- 여러개 데이터 베이스중 하나 선택
use employees;

-- 데이터 베이스 안에 모든 테이블 조회
show tables;

-- 데이터 베이스 검색
select * from employees;

-- ================================================================================
-- 1. SELECT 구문을 사용한 데이터 검색
-- 테이블 구조 조회
describe employees;
desc employees;

-- 1) 테이블로부터 데이터 검색
-- 기본문법) SELECT 컬럼명, 컬럼명, ... FROM 테이블명

-- *는 모든 컬럼을 뜻함
SELECT * FROM EMPLOYEES;	

-- 컬럼명을 지정할 경우 지정한 컬럼만 조회
SELECT EMP_NO, FIRST_NAME FROM EMPLOYEES; 

-- 같은 데이터를 여러번 조회할 수도있고 계산도 가능함
SELECT * FROM SALARIES;
SELECT EMP_NO, salary, salary*12 FROM SALARIES;

-- 2) 컬럼 별칭 (Column Alias)
-- 위 조회 결과에 있는 salary*12 와 같이 계산이나 수식이 포함되어 조회될 경우 수식이 그대로 조회된다.
-- 이럴 경우 별칭(Alias)를 지정할 수 있다.
SELECT emp_no as empNo	-- 컬럼명 as 또는 AS 별칭 (잴 많이씀)
	 , salary salary2	-- 컬럼명 공백 별칭
	 , salary*12 "calc salary" -- 공백을 포함하고 싶을 경우 ""로 감싸서 표현 (잘안씀)
  FROM SALARIES;

-- 3) 문자열 연결 (||, concat())
-- mysql에서는 concat() 이라는 함수를 사용하여 문자열을 결합한다.
-- ANSI에서 문자열 연결은 || 많이 씀 (특히 Oracle)
-- ANSI란? (American National Standards Institute - 미국 국가 표준 협회)
-- 여러 DB에서 공통으로 쓰려고 만든 SQL 표준
-- Oracle에서는 ||, SQL Server에서는 +, MySQL에서는 concat()
SELECT emp_no
	 , concat(first_name, ' ', last_name) as name
  -- , first_name || last_name as name -- 논리연산자 역할로 사용됨
  FROM EMPLOYEES;
  
-- 4) 리터럴 문자
-- 리터럴 문자란? 일반 문자, 숫자, 날짜 등 상수를 의미함
-- 문자나 날짜와 같이 리터럴은 '' 또는 "" 로 묶어서 작성해야함
SELECT concat(last_name, " employee number is ", emp_no) as "Employee Details"
  FROM EMPLOYEES;  
  
-- 5) DISTINCT 키워드
-- 중복된 값을 자동으로 제거해 주는 키워드
SELECT DISTINCT GENDER 
  FROM employees;
  
-- ======================================================================
-- < 연습문제 >
-- 1. employees 테이블로부터 emp_no, last_name, hire_date, birth_date를 출력하되
--   컬럼 제목을 각각 Emp #, Employee, Hire Date, Birth Date로 지정하여 출력하시오.
desc employees;
SELECT emp_no as "Emp #"
	 , last_name as "Employee"
	 , hire_date as "Hire Date"
	 , birth_date as "Birth Date"
  FROM EMPLOYEES;    
  
-- 2. employees 테이블로부터 모든 사원의 last_name과 emp_no를 출력하되
--   하나의 컬럼에 이어서 표시하고(쉼표와 공백으로 구분) 컬럼명을 Employee and Number로 지정
-- 예시) Facello, 10001
SELECT CONCAT(last_name, ', ', emp_no) as "Employee and Number"
  FROM EMPLOYEES;  

-- 3. dept_manager 테이블로부터 emp_no, dept_no, from_date, to_date를 출력하되
--   컬럼 제목을 각각 Manager #, Dept #, Start Date, End Date로 지정하여 출력하시오.
desc dept_manager;
SELECT emp_no as "Manager #"
	 , dept_no as "Dept #"
	 , from_date as "Start Date"
	 , to_date as "End Date"
  FROM DEPT_MANAGER;

-- 4. dept_emp 테이블로부터 사원이 소속된 적 있는 부서번호(dept_no)를 중복 없이 출력하시오.
SELECT DISTINCT dept_no
  FROM DEPT_EMP;

-- 5. departments 테이블로부터 부서명과 부서번호를 하나의 컬럼에 출력하고
--   컬럼명을 Department로 지정하시오.
-- 예시) Customer Service (d009)
SELECT concat(dept_name, ' (', dept_no, ')') as "Department"
  FROM DEPARTMENTS;

-- 6. salaries 테이블로부터 emp_no, 연봉(salary), 보너스 5000을 더한 연봉,
--   보너스를 더한 연봉의 월급을 출력하되 컬럼 제목을 각각
--   empNo, salary, bonusSalary, bonusMonthly로 지정하여 출력하시오.
-- 힌트) 덧셈을 나눗셈보다 먼저 계산하려면 괄호 사용
SELECT emp_no as empNo
	 , salary
	 , salary+5000 as bonusSalary
	 , (salary+5000)/12 as bonusMonthly
  FROM SALARIES;

-- 7. titles 테이블로부터 사원번호, 직급, 근무 기간을 하나의 문장으로 출력하고
--   컬럼명을 Title History로 지정하시오.
-- 예시) 10001 : Senior Engineer (1986-06-26 ~ 9999-01-01)
SELECT concat(emp_no, ' : ', title, ' (', from_date, ' ~ ', to_date, ')') as "Title History"
  FROM TITLES;






