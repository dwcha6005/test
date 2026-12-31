-- [추가] = 새로 넣은 내용, [수정] = 기존 설명을 고친 내용

use employees;

-- ================================================================================
-- 2. where(조건문)절
-- 기본문법)
-- SELECT * FROM 테이블명
-- WHERE 조건문
-- => 조건에 해당하는 행만 조회함

-- [추가] 1) 비교연산자 종류
--   =          같다
--   <> 또는 != 같지 않다 (ANSI 표준은 <>)
--   >, >=      크다, 크거나 같다
--   <, <=      작다, 작거나 같다
-- => 숫자는 그대로, 문자와 날짜는 ''로 감싸서 작성함

-- 남자만 조회 (gender 값이 M인 행)
SELECT *
  FROM EMPLOYEES
 WHERE GENDER = 'M';

-- [추가] 남자가 아닌 사원 조회
SELECT *
  FROM EMPLOYEES
 WHERE GENDER <> 'M';

-- last_name이 Swan인 사람 조회
SELECT *
  FROM EMPLOYEES
 WHERE last_name = 'Swan';

-- [추가] MySQL은 기본 설정에서 문자 비교시 대소문자를 구분하지 않음 (위와 결과가 같음)
-- => Oracle은 구분하므로 주의
SELECT *
  FROM EMPLOYEES
 WHERE last_name = 'swan';

-- [추가] 날짜도 크기 비교가 가능함 (과거 < 미래)
-- 2000년 1월 1일 이후에 입사한 사원 조회
SELECT *
  FROM EMPLOYEES
 WHERE hire_date >= '2000-01-01';

-- [수정] SALARIES 테이블에서 급여가 50000 이하인 급여 이력 조회
-- => SALARIES는 이력 테이블이라 같은 사원이 여러번 조회될 수 있음
SELECT *
  FROM SALARIES
 WHERE salary <= 50000;

-- 2) between A and B 비교연산자
-- [추가] A 이상 B 이하 (A와 B 모두 포함), 작은 값을 반드시 앞에 작성해야함
SELECT *
  FROM SALARIES
 WHERE salary between 50000 and 60000;

-- [추가] 위와 같은 의미
SELECT *
  FROM SALARIES
 WHERE salary >= 50000
   AND salary <= 60000;

-- 3) in 비교연산자
-- [수정] 목록에 있는 값 중 하나라도 같으면 조회 (= 을 OR로 여러개 연결한 것과 같음)
-- [수정] EMP_NO는 INT 타입이므로 따옴표 없이 숫자로 작성
--        ('10001'도 자동 형변환되어 조회는 되지만 타입에 맞춰 쓰는 것이 좋음)
SELECT * FROM EMPLOYEES
 WHERE EMP_NO IN (10001, 10007, 10010);

-- 4) like 비교연산자
-- * 와일드카드 (_, %)
-- [수정] _는 정확히 한 글자
--        %는 0개 이상의 모든문자
-- [추가] 'F%'  : F로 시작
--        '%F'  : F로 끝남
--        '%F%' : F를 포함
--        '_o%' : 두번째 글자가 o
SELECT * FROM EMPLOYEES
 WHERE last_name like '_o%'
 ;

-- 5) where절에 여러 조건문 작성하기 - AND, OR 논리 연산자
-- 1990년도에 입사한 모든남자 사원
SELECT * FROM EMPLOYEES
 WHERE HIRE_DATE LIKE '1990%'
   AND GENDER = 'M';

-- [추가] 날짜는 범위로 비교하는 방법을 더 권장함 (결과는 위와 같음)
-- => LIKE는 날짜를 문자로 바꿔서 비교하기 때문에 다른 DB에서는 안될 수 있음
SELECT * FROM EMPLOYEES
 WHERE HIRE_DATE BETWEEN '1990-01-01' AND '1990-12-31'
   AND GENDER = 'M';

-- last_name이 'F'로 시작하거나 first_name이 'F'로 시작하는 사원
SELECT * FROM EMPLOYEES
 WHERE last_name LIKE 'F%'
    OR first_name LIKE 'F%'
;

-- [추가] AND와 OR를 같이 사용할 경우 AND가 먼저 계산됨 => 괄호()로 묶어서 순서를 지정
-- 이름이나 성이 'F'로 시작하는 사원 중 여자만 조회
-- 잘못된 예) last_name이 F로 시작하는 남자도 조회됨
SELECT * FROM EMPLOYEES
 WHERE last_name LIKE 'F%'
    OR first_name LIKE 'F%'
   AND GENDER = 'F';

-- 올바른 예)
SELECT * FROM EMPLOYEES
 WHERE (last_name LIKE 'F%' OR first_name LIKE 'F%')
   AND GENDER = 'F';

-- 6) 비교연산자에 NOT이 조합으로 사용된 경우
-- [수정] 주석으로만 있던 예시를 실행 가능한 쿼리로 변경
SELECT * FROM EMPLOYEES WHERE EMP_NO NOT IN (10001, 10007, 10010);
SELECT * FROM SALARIES  WHERE SALARY NOT BETWEEN 50000 AND 60000;
SELECT * FROM EMPLOYEES WHERE LAST_NAME NOT LIKE '%A%';

-- [추가] 7) NULL 비교 - IS NULL, IS NOT NULL
-- NULL이란? 값이 없는 상태 (0이나 빈 문자열 ''과는 다름)
-- => NULL은 = 로 비교할 수 없고 반드시 IS NULL을 사용해야함
-- 결과를 눈으로 확인 (1은 참, NULL은 알 수 없음)
SELECT NULL = NULL, NULL IS NULL, '' IS NULL;

-- TITLES의 to_date는 NULL을 허용하는 컬럼이지만 샘플 데이터에는 NULL이 없음
SELECT * FROM TITLES WHERE to_date IS NULL;     -- 0건
SELECT * FROM TITLES WHERE to_date IS NOT NULL; -- 전체

-- ================================================================================
-- 3. ORDER BY (정렬) 절
-- ASC(Ascending order, default): 오름차순
-- DESC(Descending order): 내림차순
-- [추가] 숫자: 작은 수 -> 큰 수, 문자: A -> Z, 날짜: 과거 -> 최근 순이 오름차순
-- [추가] MySQL에서 NULL은 가장 작은 값으로 취급되어 오름차순일 때 맨 앞에 나옴

-- 입사일이 오름차순으로 정렬된다. (ASC는 default라 표시하지 않아도됨)
SELECT * FROM employees
 ORDER BY hire_date asc;

SELECT * FROM employees
 ORDER BY hire_date desc;

-- [추가] WHERE와 같이 사용할 경우 ORDER BY는 항상 WHERE 뒤에 작성
SELECT * FROM employees
 WHERE gender = 'F'
 ORDER BY hire_date;

-- order by절에 column alias 사용 가능
SELECT emp_no, last_name, hire_date as hire
  FROM employees
 ORDER BY hire;

-- [추가] where절에는 column alias 사용 불가능
-- 작성 순서) SELECT -> FROM -> WHERE  -> ORDER BY
-- 실행 순서) FROM   -> WHERE -> SELECT -> ORDER BY
-- => WHERE는 SELECT보다 먼저 실행되어 별칭을 아직 모르고, ORDER BY는 나중에 실행되어 알 수 있음
-- 아래 쿼리는 에러 발생 (Unknown column 'hire')
-- SELECT emp_no, hire_date as hire FROM employees WHERE hire >= '2000-01-01';

-- order by절에 위치표기법 사용 (잘 사용하지 않음)
SELECT emp_no, last_name, hire_date
  FROM employees
 ORDER BY 3 desc;

-- 다중 컬럼을 기준으로 정렬하기
-- 입사일은 내림차순, 생일은 오름차순
-- [추가] 첫번째 기준으로 먼저 정렬하고, 값이 같은 행끼리만 두번째 기준으로 정렬함
SELECT * FROM employees
 ORDER BY hire_date desc, birth_date asc
 ;

-- ======================================================================
-- < 연습문제 >
-- 1. employees 테이블로부터 생일이 08월인 사원의 last_name, hire_date, birth_date를 출력하시오.
SELECT last_name, hire_date, birth_date
  FROM employees
 WHERE birth_date like '____-08%';

-- 2. 이름(first_name)이 K 로 시작하거나 P 로 시작하는 직원을 조회하시오.
SELECT *
  FROM employees
 WHERE first_name LIKE 'K%'
    OR first_name LIKE 'P%';

-- 3. 1986년에 입사한 남성 직원들을 입사일 빠른순으로 조회하시오.
SELECT *
  FROM employees
 WHERE hire_date BETWEEN '1986-01-01' AND '1986-12-31'
   AND gender = 'M'
 ORDER BY hire_date;

-- 4. 여성 직원 중 이름(first_name)이 A 로 시작하는 사람을 나이가 많은 순으로 조회하시오.
-- 힌트) 나이가 많다 = 생일이 빠르다
SELECT *
  FROM employees
 WHERE gender = 'F'
   AND first_name LIKE 'A%'
 ORDER BY birth_date;

-- 5. 생일이 12월인 직원들을 어린 순으로 조회하시오.
SELECT *
  FROM employees
 WHERE birth_date LIKE '____-12%'
 ORDER BY birth_date desc;

-- 6. 직원 전체를 성별 오름차순, 같은 성별 안에서는 입사일 내림차순으로 조회하시오.
-- 참고) gender는 ENUM('M','F') 타입이라 알파벳순이 아닌 정의된 순서(M -> F)로 정렬됨
SELECT *
  FROM employees
 ORDER BY gender, hire_date desc;

-- ======================================================================
-- < 추가 연습문제 >
-- 7. salaries 테이블로부터 연봉이 150000 이상인 이력의 emp_no, salary, from_date를
--   연봉이 높은 순으로 출력하시오.
SELECT emp_no, salary, from_date
  FROM SALARIES
 WHERE salary >= 150000
 ORDER BY salary desc;

-- 8. titles 테이블로부터 직급이 Engineer로 끝나고 현재 그 직급인 이력을 emp_no 순으로 조회하시오.
-- 힌트) 현재 유효한 이력은 to_date가 9999-01-01
SELECT *
  FROM TITLES
 WHERE title LIKE '%Engineer'
   AND to_date = '9999-01-01'
 ORDER BY emp_no;

-- 9. dept_emp 테이블로부터 부서번호가 d001, d002, d003인 부서에 현재 근무중인 사원의
--   emp_no, dept_no, from_date를 출력하되
--   부서번호 오름차순, 같은 부서 안에서는 최근에 배정된 순으로 정렬하시오.
SELECT emp_no, dept_no, from_date
  FROM DEPT_EMP
 WHERE dept_no IN ('d001', 'd002', 'd003')
   AND to_date = '9999-01-01'
 ORDER BY dept_no, from_date desc;

-- 10. employees 테이블로부터 last_name이 B 또는 S로 시작하는 여성 사원 중
--   1995년 이후(1995년 포함)에 입사한 사원의 이름과 입사일을 입사일이 빠른 순으로 출력하시오.
--   이름은 first_name과 last_name을 공백으로 이어서 출력하고 컬럼명을 name으로 지정
SELECT concat(first_name, ' ', last_name) as name
	 , hire_date
  FROM EMPLOYEES
 WHERE (last_name LIKE 'B%' OR last_name LIKE 'S%')
   AND gender = 'F'
   AND hire_date >= '1995-01-01'
 ORDER BY hire_date;

-- 11. salaries 테이블로부터 월급(연봉/12)이 5000 이상 6000 이하인 이력의
--   emp_no, 연봉, 월급을 월급이 높은 순으로 출력하고, 월급의 컬럼명을 monthly로 지정하시오.
-- 힌트) 별칭을 사용할 수 있는 절과 없는 절을 구분할 것
SELECT emp_no
	 , salary
	 , salary/12 as monthly
  FROM SALARIES
 WHERE salary/12 BETWEEN 5000 AND 6000
 ORDER BY monthly desc;