select s.first_name,s.last_name,c.room_name  from students s
JOIN classroom_students cs ON cs.student_id = s.id
JOIN classrooms c ON c.id = cs.classroom_id
where s.gender_id = 1 
AND s.birth_date >  DATE_SUB(CURDATE(), INTERVAL 13 YEAR)
AND s.birth_date <= DATE_SUB(CURDATE(), INTERVAL 10 YEAR);