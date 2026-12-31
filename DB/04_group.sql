-- GROUP BY절과 HAVING절
USE EMPLOYEES;
-- 그룹함수
-- => 여러 행을 묶어서 "하나의 결과"를 만드는 함수 (03_function.sql 의 2. 여러행 함수)
SELECT AVG(salary)
	 , MAX(salary)
     , MIN(salary)
     , SUM(salary)
  FROM SALARIES;

DESC SALARIES;
SELECT *
  FROM SALARIES;

-- COUNT : 행의 개수
SELECT COUNT(*) FROM employees;				-- 300024	(전체 행 개수)
SELECT COUNT(emp_no) FROM employees;		-- 컬럼을 지정하면 그 컬럼이 NULL 인 행은 세지 않는다
SELECT COUNT(DISTINCT emp_no) FROM salaries;	-- 중복을 제거하고 센다 (급여 기록이 있는 사원 수)
-- => salaries 는 한 사원의 급여 이력이 여러 행이라 COUNT(*) 와 COUNT(DISTINCT emp_no) 가 다르다.
SELECT COUNT(*) FROM salaries;

-- 그룹함수는 NULL 을 빼고 계산한다.
-- 예) 값이 100, NULL, 200 이면 AVG = (100 + 200) / 2 = 150  (3으로 나누지 않음)

-- 그룹함수와 GROUP BY 사용 시 문법
-- => SELECT절의 컬럼리스트들 중 그룹함수에 포함된 컬럼과 그룹함수에 포함되지 않은 컬럼이 같이 출력되려면
-- 	  그룹함수에 포함되지 않은 컬럼은 반드시 GROUP BY 절에 포함되어 있어야함!
SELECT emp_no, AVG(salary)
  FROM SALARIES
 GROUP BY emp_no;
-- => GROUP BY절에 emp_no가 없다면 SALARIES 테이블에 emp_no가 10001번인 행인 여러개인데 집계 할 방법이 없음

-- 위 규칙을 어기면 MySQL 8 에서는 에러가 난다. (ONLY_FULL_GROUP_BY 모드가 기본으로 켜져 있음)
-- SELECT emp_no, from_date, AVG(salary)
--   FROM SALARIES
--  GROUP BY emp_no;
-- Error Code: 1055. Expression #2 of SELECT list is not in GROUP BY clause and contains nonaggregated column ...
-- => 사원 한 명에 from_date 가 여러 개인데 그중 무엇을 보여줄지 모르기 때문

-- 그룹 만들기 예시
-- 성별 직원 수
SELECT gender
	 , COUNT(*) AS cnt
  FROM employees
 GROUP BY gender;

-- 여러 컬럼으로 그룹 만들기 : 입사 연도 + 성별 별 인원
SELECT YEAR(hire_date) AS hire_year
	 , gender
     , COUNT(*) AS cnt
  FROM employees
 GROUP BY YEAR(hire_date), gender
 ORDER BY hire_year, gender;
-- => 함수 결과로도 그룹을 만들 수 있다. (입사 "연도" 별)

-- 많이 하는 실수(매우 중요)
-- salary(급여)가 70000이상인 연봉의 평균
SELECT emp_no, AVG(salary)
  FROM SALARIES
 WHERE salary >= 70000
 GROUP BY emp_no
 HAVING AVG(salary) >= 70000;
-- => WHERE 조건은 집계 전 필터, HAVING 조건은 집계 후 필터

-- WHERE 에는 그룹함수를 쓸 수 없다.
-- SELECT emp_no, AVG(salary)
--   FROM SALARIES
--  WHERE AVG(salary) >= 70000
--  GROUP BY emp_no;
-- Error Code: 1111. Invalid use of group function
-- => WHERE 가 실행되는 시점(아래 실행 순서 2번)에는 아직 그룹이 만들어지지 않았기 때문

-- 연습문제 SALARIES 테이블로부터 사원(emp_no)별 최대급여(Maximum) 평균급여(Average)를 출력하되
-- 평균계산시 급여가 70000이상인 행만 평균을 계산하고 계산된 평균이 90000이상인 고연봉자는 제외하여 급여평균 내림차순으로 정렬하시오
SELECT emp_no
	 , MAX(salary) AS Maximum
     , AVG(salary) AS Average
  FROM SALARIES
 WHERE salary >= 70000
 GROUP BY emp_no
HAVING AVG(salary) < 90000		-- 90000 "이상"을 제외하므로 90000은 포함되면 안 된다 ( <= 가 아니라 < )
 ORDER BY AVG(salary) DESC
;
-- 구문이 길어졌을 경우 실행 순서 (중요)
-- 1. FROM절에 테이블을 참조하여 데이터 로드
-- 2. WHERE절 조건에 해당하는 행부터 필터링 (집계하기전에 불필요한 행은 걸러내야 속도가 빠름)
-- 3. GROUP BY절 조건에 해당하는 그룹으로 묶는다.
-- 4. SELECT절에 있는 집계함수 계산 (SUM, AVG, MAX, COUNT 등)
-- 5. HAVING절 조건에 해당하는 기준으로 필터링
-- 6. SELECT절에 어떤 컬럼을 보여줄지 결정 (최종 출력 컬럼 결정)
-- 7. ORDER BY절 기준으로 정렬
-- 8. LIMIT, OFFSET 행 개수 제한

-- => SELECT 보다 ORDER BY가 뒤에 실행되는 것 증명
--    ORDER BY에 Alias나 순번으로 정렬 가능
-- => 반대로 WHERE 는 SELECT 보다 먼저 실행되므로 WHERE 에서는 SELECT 의 별칭(Alias)을 쓸 수 없다.


-- ================================================================================
-- LIMIT, OFFSET (행 개수 제한)
-- 기본문법)
-- SELECT ... ORDER BY ...
--  LIMIT 개수 OFFSET 건너뛸개수
-- => MySQL 전용 문법 (Oracle 은 FETCH FIRST, SQL Server 는 TOP)

-- 급여가 가장 높은 기록 10건
SELECT *
  FROM salaries
 ORDER BY salary DESC
 LIMIT 10;

-- 11번째 ~ 20번째 (앞의 10건을 건너뛰고 10건)
SELECT *
  FROM salaries
 ORDER BY salary DESC
 LIMIT 10 OFFSET 10;
-- => 같은 뜻의 다른 표기 : LIMIT 10, 10  (LIMIT 건너뛸개수, 개수 - 순서 주의!)
-- => 게시판 페이지 나누기 : 한 페이지 10개일 때 n페이지 = LIMIT 10 OFFSET (n - 1) * 10

-- 주의! ORDER BY 없이 LIMIT 을 쓰면 "어떤 10건"이 나올지 보장되지 않는다. 항상 정렬과 함께 쓴다.

-- ※ Workbench 는 결과가 너무 많으면 자동으로 1000행까지만 보여 준다.
--    (쿼리 창 위의 "Limit to 1000 rows" 선택 상자) → 전체 개수가 궁금하면 COUNT(*) 로 확인


-- ======================================================================
-- < 연습문제 >
-- 1. employees 테이블로부터 성별(gender)별 직원 수와 가장 빠른 입사일, 가장 늦은 입사일을 출력하시오.
SELECT gender
	 , COUNT(*) AS cnt
     , MIN(hire_date) AS first_hire
     , MAX(hire_date) AS last_hire
  FROM employees
 GROUP BY gender;

-- 2. employees 테이블로부터 입사 연도별 입사 인원을 출력하되, 입사 인원이 20000명 이상인 연도만
--    입사 인원이 많은 순으로 출력하시오.
SELECT YEAR(hire_date) AS hire_year
	 , COUNT(*) AS cnt
  FROM employees
 GROUP BY YEAR(hire_date)
HAVING COUNT(*) >= 20000
 ORDER BY cnt DESC;

-- 3. titles 테이블로부터 "현재" 직급(to_date = '9999-01-01')별 인원을 출력하고 인원이 많은 순으로 정렬하시오.
SELECT title
	 , COUNT(*) AS cnt
  FROM titles
 WHERE to_date = '9999-01-01'
 GROUP BY title
 ORDER BY cnt DESC;

-- 4. dept_emp 테이블로부터 "현재" 부서(to_date = '9999-01-01')별 인원을 출력하되,
--    인원이 50000명 이상인 부서만 부서번호 순으로 출력하시오.
SELECT dept_no
	 , COUNT(*) AS cnt
  FROM dept_emp
 WHERE to_date = '9999-01-01'
 GROUP BY dept_no
HAVING COUNT(*) >= 50000
 ORDER BY dept_no;

-- 5. salaries 테이블로부터 사원별 급여 기록 횟수(급여가 바뀐 횟수)와 최대 급여를 구하고,
--    급여 기록이 많은 사원 상위 5명을 출력하시오. (기록 횟수가 같으면 최대 급여가 높은 순)
SELECT emp_no
	 , COUNT(*) AS change_cnt
     , MAX(salary) AS max_salary
  FROM salaries
 GROUP BY emp_no
 ORDER BY change_cnt DESC, max_salary DESC
 LIMIT 5;
