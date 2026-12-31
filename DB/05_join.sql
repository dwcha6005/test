-- join
use employees;
show tables;

-- employees DB 테이블 구조 (조인하기 전에 먼저 이해할 것)
-- ---------------------------------------------------------------------------------
-- employees     (emp_no PK, birth_date, first_name, last_name, gender, hire_date)   사원 기본 정보
-- departments   (dept_no PK, dept_name)                                             부서 9개
-- dept_emp      (emp_no, dept_no, from_date, to_date)                               사원의 부서 "이력"
-- dept_manager  (emp_no, dept_no, from_date, to_date)                               부서장 "이력"
-- titles        (emp_no, title, from_date, to_date)                                 직급 "이력"
-- salaries      (emp_no, salary, from_date, to_date)                                급여 "이력"
-- ---------------------------------------------------------------------------------
-- => employees 와 departments 를 뺀 나머지는 모두 "이력" 테이블이다. (한 사원이 여러 행)
-- => to_date = '9999-01-01' 이면 "현재" 기록 (아직 끝나지 않음)
-- => 모든 테이블을 이어 주는 열쇠(공통 컬럼)는 emp_no, 부서는 dept_no
--
--          departments
--              │ dept_no
--   ┌──────────┴──────────┐
--   dept_emp           dept_manager
--   │ emp_no              │ emp_no
--   └──────────┬──────────┘
--          employees ──── titles     (emp_no)
--              └───────── salaries   (emp_no)

select *
  from dept_manager;
select *
  from titles;

select *
  from departments;
select *
  from dept_emp;
select *
  from employees;

-- on절을 활용한 join
-- on절에 join 조건을 작성
-- employees 테이블에 사원의 부서정보가 없다 하지만 dept_emp 테이블에 부서정보와 사원번호가 있다.
-- 사원번호를 연결(join)하여 부서정보를 함께 출력
select *
  from employees e
  join dept_emp d
    on e.emp_no	= d.emp_no;
-- 이때, 테이블에 alias를 설정하지 않으면 employees, dept_emp 테이블 모두 emp_no라는 컬럼이 존재하므로 식별할 수 없기때문에
-- 반드시 alias를 작성!
-- 또한, emp_no 컬럼이 employees 테이블과 dept_emp 테이블 둘다 존재하기 때문에 * 없이 select 절에 컬럼명을 명시할때에도
-- e.emp_no 또는 d.emp_no 방식으로 정확히 지정해주어야함
-- 지정하지 않으면 Error Code: 1052. Column 'emp_no' in field list is ambiguous (어느 테이블 것인지 모호함)

-- join 의 동작 원리
-- e.emp_no = d.emp_no 처럼 "조건이 맞는 행끼리" 옆으로 붙인다.
--   employees              dept_emp
--   10001 Georgi    ──▶   10001 d005
--   10010 Duangkaew ──▶   10010 d004
--                   ──▶   10010 d006   ← 부서를 옮긴 사원은 결과가 2행이 된다 (이력 테이블이기 때문)
-- => 그래서 "현재 부서"만 보고 싶으면 d.to_date = '9999-01-01' 조건을 추가한다.
select e.emp_no
	 , e.first_name
     , d.dept_no
     , d.from_date
     , d.to_date
  from employees e
  join dept_emp d
    on e.emp_no = d.emp_no
 where e.emp_no = 10010;

-- join 과 where 를 같이 쓰기 : 현재 부서만
select e.emp_no
	 , e.first_name
     , d.dept_no
  from employees e
  join dept_emp d
    on e.emp_no = d.emp_no
 where d.to_date = '9999-01-01';
-- => on 에는 "테이블을 잇는 조건", where 에는 "결과를 거르는 조건"을 쓰는 습관
-- => 퇴사한 사원은 현재 부서(9999-01-01) 기록이 없어서 결과에서 빠진다.


-- 연습문제) 위 작성된 query에서 departments 까지 join 하여 사원번호(emp_no), 이름(first_name), 부서번호(dept_no), 부서명(dept_name)을 출력하시오
select e.emp_no
	 , e.first_name
     , d.dept_no
     , dp.dept_name
  from employees e
  join dept_emp d
    on e.emp_no = d.emp_no
  join departments dp
    on d.dept_no = dp.dept_no
 where d.to_date = '9999-01-01';
-- => 3개 이상도 join 을 이어서 쓰면 된다. (A join B on ... join C on ...)

-- salaries 테이블과 join 하여 급여 가져오기
select *
  from salaries;

select *
  from employees e
  join salaries s
    on e.emp_no = s.emp_no;
-- salaries 테이블에는 사원번호별 급여가 여러개 저장되어있다 (히스토리 관리를 위해)
-- 최신 급여 즉, max(salary) 또는 from_date가 가장 높은 행 하나만 select 한 결과를 join 해야한다.

-- 방법 1) 현재 급여 행만 고르기 : to_date = '9999-01-01'  (employees DB 에서 가장 정확한 방법)
select e.emp_no
	 , e.first_name
     , s.salary
  from employees e
  join salaries s
    on e.emp_no = s.emp_no
 where s.to_date = '9999-01-01';
-- 방법 2) max(salary) 로 묶은 결과를 join → 06_subquery.sql (인라인 뷰)
-- 주의! max(salary) 는 "가장 높았던 급여"이지 "가장 최근 급여"가 아닐 수 있다. (급여가 깎인 적이 있으면 다르다)
--       퇴사한 사원은 9999-01-01 행이 없다. 퇴사자까지 마지막 급여를 보려면 from_date 가 가장 큰 행을 골라야 한다.


-- ================================================================================
-- USING : 두 테이블의 컬럼 이름이 같을 때 짧게 쓰기
select emp_no		-- USING 으로 이은 컬럼은 alias 없이 써도 된다
	 , first_name
     , dept_no
  from employees
  join dept_emp
 using (emp_no)
 where to_date = '9999-01-01';


-- ================================================================================
-- INNER JOIN 과 OUTER JOIN
-- 지금까지 쓴 join 은 INNER JOIN (inner 를 생략한 것)
-- => 양쪽 테이블에 "짝이 있는 행만" 나온다.

-- LEFT (OUTER) JOIN : 왼쪽 테이블은 짝이 없어도 전부 나오고, 짝이 없는 오른쪽 컬럼은 NULL
-- 예) 전체 사원 중 부서장(매니저)이었던 적이 있는 사람은 매니저 정보가, 없는 사람은 NULL 이 나온다.
select e.emp_no
	 , e.first_name
     , m.dept_no
     , m.from_date
  from employees e
  left join dept_manager m
    on e.emp_no = m.emp_no;

-- LEFT JOIN + IS NULL : "짝이 없는 행만" 찾기 (자주 쓰는 패턴)
-- 부서장이었던 적이 한 번도 없는 사원 수
select count(*)
  from employees e
  left join dept_manager m
    on e.emp_no = m.emp_no
 where m.emp_no is null;
-- => NULL 비교는 = 이 아니라 IS NULL / IS NOT NULL  ( = NULL 은 항상 거짓 )

-- RIGHT JOIN : LEFT JOIN 의 반대 (오른쪽 테이블 기준). 테이블 순서를 바꾸면 LEFT JOIN 과 같아서 잘 안 씀

-- 주의! on 조건을 빠뜨리면 모든 행 × 모든 행 (CROSS JOIN) 이 된다.
select *
  from departments d1
  join departments d2;
-- => 9 × 9 = 81행. employees × salaries 로 하면 30만 × 284만 행이라 컴퓨터가 멈춘다. 절대 실행하지 말 것


-- ======================================================================
-- < 연습문제 >
-- 1. 현재 부서장(dept_manager 의 to_date = '9999-01-01')의 사원번호, 이름(first_name, last_name), 부서명을 출력하시오.
select m.emp_no
	 , e.first_name
     , e.last_name
     , d.dept_name
  from dept_manager m
  join employees e
    on m.emp_no = e.emp_no
  join departments d
    on m.dept_no = d.dept_no
 where m.to_date = '9999-01-01';

-- 2. 현재 직급이 'Senior Engineer' 인 사원의 사원번호, 이름, 입사일을 입사일이 빠른 순으로 10명만 출력하시오.
select e.emp_no
	 , e.first_name
     , e.hire_date
  from employees e
  join titles t
    on e.emp_no = t.emp_no
 where t.title = 'Senior Engineer'
   and t.to_date = '9999-01-01'
 order by e.hire_date
 limit 10;

-- 3. 부서별 현재 평균 급여를 부서명과 함께 출력하시오. (소수점 반올림, 평균 급여가 높은 순)
--    현재 부서(dept_emp.to_date = '9999-01-01'), 현재 급여(salaries.to_date = '9999-01-01')만 사용
select dp.dept_name
	 , round(avg(s.salary)) as avg_salary
  from dept_emp de
  join salaries s
    on de.emp_no = s.emp_no
  join departments dp
    on de.dept_no = dp.dept_no
 where de.to_date = '9999-01-01'
   and s.to_date = '9999-01-01'
 group by dp.dept_name
 order by avg_salary desc;

-- 4. 사원번호 10001번 사원의 이름과 급여 이력(급여, 시작일, 종료일)을 시작일 순으로 출력하시오.
select e.emp_no
	 , e.first_name
     , s.salary
     , s.from_date
     , s.to_date
  from employees e
  join salaries s
    on e.emp_no = s.emp_no
 where e.emp_no = 10001
 order by s.from_date;

-- 5. 현재 부서가 없는(= 퇴사한) 사원의 수를 구하시오.
--    (dept_emp 에 to_date = '9999-01-01' 인 행이 없는 사원)
select count(*)
  from employees e
  left join dept_emp d
    on e.emp_no = d.emp_no
   and d.to_date = '9999-01-01'
 where d.emp_no is null;
-- => to_date 조건을 where 가 아니라 on 에 넣은 이유
--    where 에 넣으면 LEFT JOIN 으로 살린 NULL 행이 다시 걸러져서 INNER JOIN 과 같아진다.
--    "어떤 짝을 붙일지" 는 on, "결과를 거를지" 는 where
