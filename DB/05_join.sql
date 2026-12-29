-- join
use employees;
show tables;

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


-- 연습문제) 위 작성된 query에서 departments 까지 join 하여 사원번호(emp_no), 이름(first_name), 부서번호(dept_no), 부서명(dept_name)을 출력하시오

-- salaries 테이블과 join 하여 급여 가져오기
select *
  from salaries;
  
select *
  from employees e
  join salaries s
    on e.emp_no = s.emp_no;
-- salaries 테이블에는 사원번호별 급여가 여러개 저장되어있다 (히스토리 관리를 위해)
-- 최신 급여 즉, max(salary) 또는 from_date가 가장 높은 행 하나만 select 한 결과를 join 해야한다.




  