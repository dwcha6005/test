-- 2. where(조건문)절
-- 기본문법)
-- SELECT * FROM 테이블명
-- WHERE 조건문
-- => 조건에 해당하는 행만 조회함

-- 남자만 조회 (gender 값이 M인 행)
SELECT *
  FROM EMPLOYEES
 WHERE GENDER = 'M';
 
-- last_name이 Swan인 사람 조회
SELECT *
  FROM EMPLOYEES
 WHERE last_name = 'Swan';
 
-- SALARIES 테이블에서 급여가 50000 이하인 사람 조회
SELECT *
  FROM SALARIES
 WHERE salary <= 50000;
 
-- between A and B 비교연산자
SELECT *
  FROM SALARIES
 WHERE salary between 50000 and 60000;
 
-- in 비교연산자 (다중행비교연산자)
SELECT * FROM EMPLOYEES
 WHERE EMP_NO IN ('10001', '10007', '10010');
 
-- like 비교연산자
-- * 와일드카드 (_, %)
-- => _는 정확한 문자 갯수
--    %는 0개 이상의 모든문자	  
SELECT * FROM EMPLOYEES
 WHERE last_name like '_o%'
 ;

-- where절에 여러 조건문 작성하기 - AND, OR 논리 연산자
-- 1990년도에 입사한 모든남자 사원
SELECT * FROM EMPLOYEES
 WHERE HIRE_DATE LIKE '1990%'
   AND GENDER = 'M';
   
-- last_name이 'F'로 시작하거나 first_name이 'F'로 시작하는 사원
SELECT * FROM EMPLOYEES
 WHERE last_name LIKE 'F%'
    OR first_name LIKE 'F%'
;   

-- 비교연산자에 NOT이 조합으로 사용된 경우
-- ... WHERE EMP_NO NOT IN ('10001', '10007', '10010')
-- ... WHERE SALARY NOT BETWEEN 50000 AND 60000
-- ... WHERE LAST_NAME NOT LIKE '%A%'

-- ================================================

-- 3. ORDER BY (정렬) 절
-- ASC(Ascending order, default): 오름차순
-- DESC(Descending order): 내림차순

-- 입사일이 오름차순으로 정렬된다. (ASC는 defualt라 표시하지 않아도됨)
SELECT * FROM employees
 ORDER BY hire_date asc;
 
SELECT * FROM employees
 ORDER BY hire_date desc;
 
-- order by절에 column alias 사용 가능 
SELECT emp_no, last_name, hire_date as hire
  FROM employees
 ORDER BY hire; 

-- order by절에 위치표기법 사용 (잘 사용하지 않음)
SELECT emp_no, last_name, hire_date
  FROM employees
 ORDER BY 3 desc;   
 
-- 다중 컬럼을 기준으로 정렬하기
-- 입사일은 내림차순, 생일은 오름차순
SELECT * FROM employees
 ORDER BY hire_date desc, birth_date asc
 ;


-- < 연습문제 >
-- 1. employees 테이블로부터 생일이 08월인 사원의 last_name, hire_date, birth_date를 출력하시오.
SELECT last_name, hire_date, birth_date FROM employees
 WHERE birth_date like '____-08%';

-- 이름이 K 로 시작하거나 P 로 시작하는 직원을 조회하시오.

-- 2. employees 테이블로부터 
select * from employees; 
 
-- 1986년에 입사한 남성 직원들을 입사일 빠른순으로 조회하시오.
-- 여성 직원 중 이름이 A 로 시작하는 사람을 나이가 많은 순으로 조회하시오. 
-- 생일이 12월인 직원들을 어린 순으로 조회하시오.  
-- 직원 전체를 성별 오름차순, 같은 성별 안에서는 입사일 내림차순으로 조회하시오.

 