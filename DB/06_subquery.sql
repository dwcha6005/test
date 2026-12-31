-- 서브 쿼리 (Subquery)
-- 하나의 쿼리(select, from, where등)를 괄호로 감싼 후 where절의 조건이나
-- from절에 테이블, select절 등에 활용할 수 있다.
use employees;

-- 실행 순서 : 괄호 안의 서브쿼리가 먼저 실행되고, 그 결과를 바깥 쿼리(메인 쿼리)가 사용한다.
-- 서브쿼리 결과의 모양에 따라 쓰는 연산자가 다르다. (중요)
-- ---------------------------------------------------------------------------
-- 단일행 서브쿼리 : 결과가 1행 1개     → =, >, <, >=, <=, <>
-- 다중행 서브쿼리 : 결과가 여러 행     → IN, NOT IN, EXISTS, ANY, ALL
-- ---------------------------------------------------------------------------

-- 1. where절에 서브쿼리가 사용된경우
-- 직원들의 평균 급여보다 급여가 높은 직원들만 출력
select avg(salary)
  from salaries;

select *
  from salaries
 where salary > (select avg(salary) from salaries)
 ;

-- 10001번 사원보다 급여가 높은 사원 출력
-- 먼저 max 없이 작성해 보면
-- select *
--   from salaries
--  where salary > (select salary from salaries where emp_no = '10001');
-- Error Code: 1242. Subquery returns more than 1 row
-- 급여를 비교하기 위해서 서브쿼리 결과가 1건이 나와야 하는데 10001번 사원의 급여는 여러개(히스토리)이므로 오류발생
-- => 해결 1) max() 로 1건으로 만든다 (10001번 사원이 받았던 가장 높은 급여보다 높은 기록)
select *
  from salaries
 where salary > (select max(salary) from salaries where emp_no = '10001');
-- => 해결 2) 현재 급여 1건만 고른다 (10001번 사원의 현재 급여보다 높은 현재 급여)
select *
  from salaries
 where to_date = '9999-01-01'
   and salary > (select salary from salaries where emp_no = 10001 and to_date = '9999-01-01');


-- 1-2) 다중행 서브쿼리 : IN
-- 현재 부서장(매니저)인 사원의 정보
select *
  from employees
 where emp_no in (select emp_no
					from dept_manager
				   where to_date = '9999-01-01');
-- => 서브쿼리 결과가 여러 행(매니저 9명)이므로 = 대신 IN 을 쓴다.

-- NOT IN : 매니저였던 적이 없는 사원
select count(*)
  from employees
 where emp_no not in (select emp_no from dept_manager);
-- 주의! NOT IN 의 서브쿼리 결과에 NULL 이 하나라도 있으면 결과가 0건이 된다.
--       (employees DB 에는 NULL 이 없지만, 실무에서는 NOT EXISTS 나 LEFT JOIN + IS NULL 을 더 많이 쓴다)

-- 1-3) EXISTS : 서브쿼리 결과가 "있는지 없는지"만 본다
-- 부서장이었던 적이 있는 사원
select e.emp_no
	 , e.first_name
  from employees e
 where exists (select 1
				 from dept_manager m
				where m.emp_no = e.emp_no);
-- => 서브쿼리 안에서 바깥 쿼리의 e.emp_no 를 사용했다. → 상관 서브쿼리 (사원 한 명마다 서브쿼리가 실행됨)
-- => select 1 : 값은 상관없고 "행이 있는지"만 보므로 아무 값이나 쓴다.


-- 2. from절에 서브쿼리가 사용된 경우 (inline view)
-- 직원별 최신 급여 출력
select *
  from employees;

select *
  from salaries;

-- 직원별 최신 급여부터 만든 후 employees 테이블과 join
select emp_no, max(salary)
  from salaries
 group by emp_no
;

select *
  from employees e
  join (select emp_no, max(salary) as max_salary
		  from salaries
		 group by emp_no) s
    on e.emp_no = s.emp_no
;
-- => from 절의 서브쿼리는 "임시 테이블"처럼 쓰인다. 반드시 별칭(s)을 붙여야 한다.
--    별칭이 없으면 Error Code: 1248. Every derived table must have its own alias
-- => 서브쿼리 안의 계산 컬럼에도 별칭(max_salary)을 붙여야 바깥에서 s.max_salary 로 부를 수 있다.
-- 주의! max(salary) 는 "가장 높았던 급여"다. "현재 급여"는 to_date = '9999-01-01' 로 고른다. (05_join.sql)

-- 인라인 뷰 + 조인 예시 : 부서별 현재 인원을 먼저 구하고 부서명을 붙이기
select d.dept_name
	 , c.cnt
  from departments d
  join (select dept_no, count(*) as cnt
		  from dept_emp
		 where to_date = '9999-01-01'
		 group by dept_no) c
    on d.dept_no = c.dept_no
 order by c.cnt desc;


-- 3. select절에 서브쿼리가 사용된 경우 (스칼라 서브쿼리)
-- 행마다 값 "하나"를 가져와서 컬럼처럼 쓴다.
-- 현재 부서장 목록 + 부서 이름
select m.emp_no
	 , m.dept_no
     , (select dept_name
		  from departments d
		 where d.dept_no = m.dept_no) as dept_name
  from dept_manager m
 where m.to_date = '9999-01-01';
-- => 결과가 반드시 1행 1개여야 한다. (여러 행이면 Error 1242)
-- => 행이 많은 테이블에 쓰면 행마다 서브쿼리가 실행되어 느려질 수 있다. 보통은 join 이 더 낫다.

-- 서브쿼리 vs 조인 언제 쓰나?
-- - 다른 테이블의 컬럼을 "함께 보여줘야" 하면 → join
-- - 다른 테이블은 "조건 판단"에만 쓰이면 → 서브쿼리 (in, exists)
-- - 집계한 결과를 다시 조인해야 하면 → 인라인 뷰


-- ======================================================================
-- < 연습문제 >
-- 1. 가장 최근에 입사한 사원(입사일이 가장 늦은 날)의 사원번호, 이름, 입사일을 출력하시오.
select emp_no
	 , first_name
     , hire_date
  from employees
 where hire_date = (select max(hire_date) from employees);

-- 2. 가장 나이가 많은 사원(생일이 가장 빠른 날)과 같은 날 태어난 사원 수를 구하시오.
select count(*)
  from employees
 where birth_date = (select min(birth_date) from employees);

-- 3. 현재 직급(titles.to_date = '9999-01-01')이 'Manager' 인 사원의 사원번호, 이름, 성을 IN 서브쿼리로 출력하시오.
select emp_no
	 , first_name
     , last_name
  from employees
 where emp_no in (select emp_no
					from titles
				   where title = 'Manager'
					 and to_date = '9999-01-01');

-- 4. 현재 급여가 "현재 급여 전체 평균" 보다 높은 사원은 몇 명인지 구하시오.
select count(*)
  from salaries
 where to_date = '9999-01-01'
   and salary > (select avg(salary)
				   from salaries
				  where to_date = '9999-01-01');

-- 5. 인라인 뷰를 사용하여 사원별 급여 기록 횟수를 구한 뒤, 기록 횟수가 18회인 사원의 이름과 입사일을 출력하시오.
--    (힌트 : 인라인 뷰에서 group by emp_no + count(*), 바깥에서 employees 와 join)
select e.emp_no
	 , e.first_name
     , e.hire_date
     , c.cnt
  from employees e
  join (select emp_no, count(*) as cnt
		  from salaries
		 group by emp_no) c
    on e.emp_no = c.emp_no
 where c.cnt = 18;
-- => 급여는 보통 1년에 한 번 바뀌어서, 기록이 18회면 1985~1986년쯤 입사한 오래된 사원들이다.
