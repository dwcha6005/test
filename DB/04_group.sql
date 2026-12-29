-- GROUP BY절과 HAVING절
USE EMPLOYEES;
-- 그룹함수
SELECT AVG(salary)
	 , MAX(salary)
     , MIN(salary)
     , SUM(salary)
  FROM SALARIES;
  
DESC SALARIES;
SELECT *
  FROM SALARIES;

-- 그룹함수와 GROUP BY 사용 시 문법
-- => SELECT절의 컬럼리스트들 중 그룹함수에 포함된 컬럼과 그룹함수에 포함되지 않은 컬럼이 같이 출력되려면
-- 	  그룹함수에 포함되지 않은 컬럼은 반드시 GROUP BY 절에 포함되어 있어야함!   
SELECT emp_no, AVG(salary)
  FROM SALARIES
 GROUP BY emp_no;
-- => GROUP BY절에 emp_no가 없다면 SALARIES 테이블에 emp_no가 10001번인 행인 여러개인데 집계 할 방법이 없음

-- 많이 하는 실수(매우 중요)
-- salary(급여)가 70000이상인 연봉의 평균  
SELECT emp_no, AVG(salary)
  FROM SALARIES
 WHERE salary >= 70000 
 GROUP BY emp_no
 HAVING AVG(salary) >= 70000;
-- => WHERE 조건은 집계 전 필터, HAVING 조건은 집계 후 필터

-- 연습문제 SALARIES 테이블로부터 사원(emp_no)별 최대급여(Maximum) 평균급여(Average)를 출력하되 
-- 평균계산시 급여가 70000이상인 행만 평균을 계산하고 계산된 평균이 90000이상인 고연봉자는 제외하여 급여평균 내림차순으로 정렬하시오
SELECT emp_no
	 , MAX(salary) AS Maximum
     , AVG(salary) AS Average
  FROM SALARIES
 WHERE salary >= 70000
 GROUP BY emp_no
HAVING AVG(salary) <= 90000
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
-- 8. LIMIT, OFFSET (아직안배움) 행 개수 제한

-- => SELECT 보다 ORDER BY가 뒤에 실행되는 것 증명
--    ORDER BY에 Alias나 순번으로 정렬 가능



